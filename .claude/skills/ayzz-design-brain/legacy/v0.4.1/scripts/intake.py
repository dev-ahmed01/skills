"""Stage user-authorised source manifests for manual/AI analysis; never downloads media."""
import argparse,csv,json,pathlib,sys
root=pathlib.Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('manifest',type=pathlib.Path)
p.add_argument('--output',type=pathlib.Path,required=True,help='New JSON review queue; existing files are not overwritten.')
a=p.parse_args()
with (root/'knowledge/sources.csv').open(encoding='utf-8-sig',newline='') as f: known=list(csv.DictReader(f))
seen={(s['platform'],s['external_id'] or s['original_url']):s for s in known}
with a.manifest.open(encoding='utf-8-sig',newline='') as f:
 reader=csv.DictReader(f); required={'platform','external_id','original_url','title','local_transcript','local_visuals','notes'}
 if not required.issubset(reader.fieldnames or []): sys.exit('Missing required columns: use templates/intake.csv')
 queue=[]; incoming=set()
 for num,row in enumerate(reader,2):
  row={k:(row.get(k) or '').strip() for k in required}; key=(row['platform'],row['external_id'] or row['original_url'])
  if not row['platform'] or not row['title'] or not row['original_url'].startswith('https://'): sys.exit(f'Invalid row {num}: platform, title, HTTPS source URL required')
  if key in incoming: sys.exit(f'Duplicate manifest item at row {num}')
  incoming.add(key)
  for k in ['local_transcript','local_visuals']:
   if row[k]:
    v=pathlib.Path(row[k]); v=v if v.is_absolute() else a.manifest.parent/v
    if not v.exists(): sys.exit(f'Missing local evidence {k} at row {num}: {v}')
    row[k]=str(v.resolve())
  old=seen.get(key)
  queue.append({**row,'existing_source_id':old['id'] if old else None,'review_status':'pending','review_tasks':['inspect actual evidence','write source analysis','extract atomic rules','check duplicate/conflict','update register after review']})
with a.output.open('x',encoding='utf-8') as f: json.dump(queue,f,indent=2,ensure_ascii=False)
print(f'Staged {len(queue)} items; {sum(x["existing_source_id"] is not None for x in queue)} already registered. No content analysed or status promoted.')
