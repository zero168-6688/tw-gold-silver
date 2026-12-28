"""Append validated daily Currency API snapshots. Never interpolate or replace a saved day."""
import datetime as dt
import json
import math
from pathlib import Path
import sys
from urllib.request import urlopen

def positive(n):
    return type(n) in (float, int) and math.isfinite(n) and n > 0

def validate(q):
    return isinstance(q,dict) and set(q)=={'gold','silver','fx'} and all(positive(v) for v in q.values())

def quote(d):
    for base in ('usd','twd'):
        for prefix in ('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@'+d,'https://'+d+'.currency-api.pages.dev'):
            try:
                with urlopen(prefix+'/v1/currencies/'+base+'.min.json',timeout=3) as response:
                    data=json.load(response)
                if data['date']!=d:
                    continue
                row=data[base]
                usd=1 if base=='usd' else row['usd']
                if not all(map(positive,[usd,row['xau'],row['xag']])):
                    continue
                q=dict(gold=usd/row['xau'],silver=usd/row['xag'],fx=row['twd'] if base=='usd' else 1/usd)
                if validate(q):
                    return q
            except (OSError,ValueError,KeyError,TypeError,ArithmeticError):
                continue

def update(path,today):
    data=json.loads(path.read_text()) if path.exists() else {}
    if not isinstance(data,dict) or not all(dt.date.fromisoformat(k).isoformat()==k and validate(v) for k,v in data.items()):
        raise ValueError('Invalid existing archive')
    missing=[]
    for i in range(1,31):
        d=(today-dt.timedelta(days=i)).isoformat()
        if d not in data:
            item=quote(d)
            if item:
                data[d]=item
            else:
                missing.append(d)
    if missing:
        print('::warning::Missing dates '+', '.join(missing))
    if len(missing)==30:
        raise RuntimeError('No recent quotes available')
    path.write_text(json.dumps(data,indent=2,sort_keys=True,allow_nan=False)+'\n')
    print('Stored',len(data),'days')

if __name__=='__main__':
    update(Path(sys.argv[1]),dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).date())
