# Resumable recording learning

Use source ID AY-REC-001. Keep the original and all derived clips, frames and full transcripts outside Git. The root .gitignore provides a safeguard, not permission to commit private data.

## Prepare
On a computer with the recording, Python 3 and FFmpeg/ffprobe, from the repo root run:
```
python .claude/skills/ayzz-design-brain/scripts/prepare_recording.py "PATH_TO_RECORDING.MP4"
```
The script produces local batches (default 120 seconds), a manifest of original offsets, original-resolution frame samples every two seconds, and audio WAV where present. It does not transcribe or analyse. For sources with relevant speech, use timestamped transcription where available. For AY-REC-001 the user confirms teaching is on-screen text and visuals, so skip audio; inspect caption regions at 5 samples/second or denser when words change quickly. Record all missing or unreadable captions and do not infer exact motion parameters from edited playback. Review the clips continuously where possible, and inspect dense frame sequences around motion or rapidly changing on-screen text. Sampled frames alone cannot establish complete coverage. Inspect audio/visual legibility.

## Learn and commit
1. Read checkpoint, manifest, relevant existing principles and source links. One segment or coherent post at a time; include a cross-boundary review for posts spanning segments.
2. Identify each distinct post/lesson and exact original timestamp range. Mark duplicates, navigation, unrelated footage, inaudible audio, unreadable text. Explicit creator teachings and visual inferences must be separately labelled. No guesses about unreadable numbers.
3. Create one original paraphrased observation record in knowledge/recordings/ per lesson. Use template fields: segment ID, original start/end seconds, visible post identity, speech summary, on-screen text summary, visual layout and interaction states, workflow steps, stated rationale, exceptions, gaps, confidence, candidate rule IDs, implementation adaptation, measurable acceptance test.
4. Compare candidates with existing rules; corroborate/amend existing IDs or assign the next free AY ID. Cite the recording lesson and time range; keep previous evidence. Source ID AY-REC-001 is private evidence and its public source URL remains blank. Register it only with a status that reflects the evidence actually reviewed.
5. Update checkpoint with original duration, union of reviewed relevant modality intervals (audio when present; text and visuals for AY-REC-001), fully inspected intersections, next unreviewed offset and specific gaps. Use time ranges, not number of files, for coverage. Do not mark prepared clips as reviewed.
6. Run validation; review the diff for private data, original screenshots, full transcripts or unrelated modifications. Commit only reviewed notes and related rules, tests, source register and checkpoint. Push to main after confirming the current branch and remote. Never force push.
7. On a new session pull and read checkpoint; resume the first missing range. No dependency on conversation memory.

## Token-efficient execution
Use the skill instructions and relevant category/IDs first, retrieve only supporting evidence and implementation recipes for the current task. Full source data is for research, not every design prompt. Do not claim token counts unless measured with the target tokenizer.
