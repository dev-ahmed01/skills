#!/usr/bin/env node
// Dependency-free scoped evidence + engineering-knowledge retrieval. Node.js 18+.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const base=path.join(root,'knowledge');
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
const readRoot=p=>fs.readFileSync(path.join(root,p),'utf8');
function buildRecords(tsv,recording,sources){const rows=tsv.trim().split(/\r?\n/).slice(1).map(l=>l.split("\t"));const src=Object.fromEntries(sources.trim().split(/\r?\n/).slice(1).map(l=>{const c=l.split("\t");return [c[0],{title:c[2],status:c[1],url:c[4]||c[3]}]}));const records={};for(const [id,category,evidence_kind,rule,source_ids] of rows){records[id]={id,category,evidence_kind,rule,sources:source_ids.split(",").map(s=>({id:s,...src[s]}))};if(source_ids.split(",").some(s=>!src[s]))throw Error("Missing source "+id);}const evidencePaths={B1:"knowledge/recordings/AY-REC-001-batch-0001-0002.md",B2:"knowledge/recordings/AY-REC-001-batch-0003-0006.md",B3:"knowledge/recordings/AY-REC-001-batch-0007-0016.md",D1:"knowledge/recordings/AY-REC-001-dense-pass-01.md",D2:"knowledge/recordings/AY-REC-001-caption-pass-02.md",D3:"knowledge/recordings/AY-REC-001-targeted-pass-03.md",D4:"knowledge/recordings/AY-REC-001-drive-pass-04.md",D5:"knowledge/recordings/AY-REC-001-drive-pass-05.md"};for(const l of recording.split(/\r?\n/)){const m=l.match(/^\|\s*([TV]-\d{3})\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/);if(!m)continue;const [,id,category,rule,evidence]=m;records[id]={id,category,rule,evidence_kind:id.startsWith("V")?"visual_inference":Number(id.slice(2))>=13?"direct_on_screen_instruction":"text_or_visible_practice",evidence,evidence_files:[...new Set((evidence.match(/\b(?:B[123]|D[12345])\b/g)||[]).map(k=>evidencePaths[k]))]};}return records;}
const ALWAYS_ON_ENGINEERING='engineering/anti-patterns.md';
function select(records,packs,names,explicit,limit){const ids=[],notes=[],engineering=new Set([ALWAYS_ON_ENGINEERING]);for(const n of names){if(!packs[n])throw Error("Unknown pack: "+n);ids.push(...packs[n].ids);notes.push(packs[n].notes);for(const e of packs[n].engineering||[])engineering.add(e);}const selected=[...new Set([...explicit,...ids])];for(const id of selected){if(!records[id])throw Error("Unknown evidence ID: "+id);}return {selected:selected.slice(0,limit).map(id=>records[id]),omitted:selected.slice(limit),notes,engineering:[...engineering],include_palettes:names.some(n=>packs[n].palettes===true),warning:"Selected evidence is not exhaustive. Use current checkpoint and exact source notes; distinguish creator evidence, inference and independent engineering knowledge. No claimed live Claude execution."};}
const packs=JSON.parse(readRoot('retrieval/packs.json'));
const args=process.argv.slice(2);
const names=[],explicit=[];let limit=12;
for(let i=0;i<args.length;i++){const a=args[i];if(a==='--pack')names.push(args[++i]);else if(a==='--id')explicit.push(args[++i]);else if(a==='--limit')limit=Number(args[++i]);else if(a==='--list'){console.log(Object.keys(packs).join('\n'));process.exit(0);}else throw Error('Unknown argument '+a);}
if(!names.length&&!explicit.length){console.log('Use --list, --pack NAME and/or --id ID, optionally --limit N');process.exit(0);}
if(!Number.isInteger(limit)||limit<1||limit>40)throw Error('Limit must be an integer from 1 to 40');
const out=select(buildRecords(read('principles.tsv'),read('recording-index.md'),read('sources.tsv')),packs,names,explicit,limit);
if(out.include_palettes)out.palettes=JSON.parse(read('palettes.json'));
console.log(JSON.stringify(out,null,2));
