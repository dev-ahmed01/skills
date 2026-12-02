#!/usr/bin/env python3
"""Prepare authorized local screen recordings for manual evidence review."""
import argparse
import csv
import hashlib
import json
import math
from pathlib import Path
import shutil
import subprocess

def run(*args):
    subprocess.run(args, check=True)

def probe(path):
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_format", "-show_streams",
        "-of", "json", str(path)
    ]))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--output", type=Path, default=Path("recording-work"))
    parser.add_argument("--seconds", type=int, default=120)
    parser.add_argument("--frame-interval", type=float, default=2.0)
    args = parser.parse_args()
    if not args.input.is_file():
        parser.error("Input does not exist")
    if not 1 <= args.seconds <= 300 or not 0.1 <= args.frame_interval <= 60:
        parser.error("Invalid segment duration or frame interval")
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            parser.error(f"{tool} must be installed and on PATH")
    source = probe(args.input)
    duration = float(source["format"]["duration"])
    if not math.isfinite(duration) or duration <= 0:
        parser.error("Invalid input duration")
    has_audio = any(s["codec_type"] == "audio" for s in source["streams"])
    if not any(s["codec_type"] == "video" for s in source["streams"]):
        parser.error("Input has no video stream")
    args.output.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256()
    with args.input.open("rb") as f:
        for chunk in iter(lambda: f.read(8 * 1024 * 1024), b""):
            digest.update(chunk)
    metadata = {
        "source_id": "AY-REC-001",
        "sha256": digest.hexdigest(),
        "duration_seconds": duration,
        "has_audio": has_audio,
        "segment_seconds": args.seconds,
        "frame_interval_seconds": args.frame_interval,
    }
    meta = args.output / "metadata.json"
    if meta.exists() and json.loads(meta.read_text()) != metadata:
        parser.error("Output belongs to another input or settings; choose a new output folder")
    meta.write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    rows = []
    limit = 200 * 1024 * 1024
    def prepare(start, length, label):
        folder = args.output / label
        folder.mkdir(exist_ok=True)
        done = folder / "prepared.json"
        if done.exists():
            record = json.loads(done.read_text())
            if record.get("status") == "split":
                half = length / 2
                prepare(start, half, label + "a")
                prepare(start + half, length - half, label + "b")
                return
            clip = folder / "clip.mp4"
            frames = folder / "frames"
            if (clip.is_file() and clip.stat().st_size == record.get("bytes")
                    and len(list(frames.glob("frame_*.png"))) == record.get("sample_count")
                    and (not has_audio or (folder / "audio.wav").is_file())):
                rows.append(record)
                return
        clip = folder / "clip.mp4"
        run("ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss",
            f"{start:.6f}", "-i", str(args.input), "-t", f"{length:.6f}",
            "-map", "0:v:0", "-map", "0:a:0?", "-c:v", "libx264", "-preset",
            "fast", "-crf", "19", "-maxrate", "4M", "-bufsize", "8M",
            "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
            "-movflags", "+faststart", str(clip))
        size = clip.stat().st_size
        if size > limit:
            clip.unlink()
            if length <= 2:
                raise RuntimeError("Unable to meet clip size limit")
            done.write_text(json.dumps({"status": "split"}))
            half = length / 2
            prepare(start, half, label + "a")
            prepare(start + half, length - half, label + "b")
            return
        frames = folder / "frames"
        frames.mkdir(exist_ok=True)
        for old in frames.glob("frame_*.png"):
            old.unlink()
        run("ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(clip),
            "-vf", f"fps=1/{args.frame_interval}:start_time=0",
            "-start_number", "0", str(frames / "frame_%06d.png"))
        if has_audio:
            run("ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(clip),
                "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(folder / "audio.wav"))
        record = {
            "segment": label,
            "original_start_seconds": round(start, 6),
            "original_end_seconds": round(start + length, 6),
            "bytes": size,
            "sample_count": len(list(frames.glob("frame_*.png"))),
            "status": "prepared_not_reviewed",
        }
        done.write_text(json.dumps(record, indent=2), encoding="utf-8")
        rows.append(record)
    for index in range(math.ceil(duration / args.seconds)):
        start = index * args.seconds
        prepare(start, min(args.seconds, duration - start), f"{index+1:04d}")
    with (args.output / "manifest.csv").open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    print(f"Prepared {len(rows)} segments. Sample timestamps are approximate: original start + frame index * interval.")
    print("Review original clips and dense motion frames; no audio transcription or analysis has occurred.")

if __name__ == "__main__":
    main()
