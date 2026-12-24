#!/usr/bin/env python3
"""wd.py: talks to safaridriver on this machine: start | ext PATH [type] | unload ID | go URL | js CODE | size W H | shot FILE | tabs | use N | url | quit"""
import base64, json, os, sys, time, urllib.request, urllib.error

PORT = 4477
MEMO = os.path.join(os.environ.get('RUNNER_TEMP', '/tmp'), 'wd-session')


def call(method, path, body=None, wait=60):
    data = None if body is None else json.dumps(body).encode()
    r = urllib.request.Request(f'http://127.0.0.1:{PORT}{path}', data=data, method=method, headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r, timeout=wait) as a:
            return json.loads(a.read() or b'{}').get('value')
    except urllib.error.HTTPError as e:
        print('driver says', e.code, e.read().decode()[:600])
        sys.exit(1)


def sid():
    return open(MEMO).read().strip()


a = sys.argv[1:]
cmd = a[0]
if cmd == 'start':
    v = call('POST', '/session', {'capabilities': {'alwaysMatch': {'browserName': 'safari'}}}, 90)
    open(MEMO, 'w').write(v['sessionId'])
    print(json.dumps({k: v['capabilities'].get(k) for k in ('browserName', 'browserVersion', 'platformName')}))
elif cmd == 'ext':
    print(call('POST', f'/session/{sid()}/webextension', {'type': a[2] if len(a) > 2 else 'path', 'path': a[1]}))
elif cmd == 'unload':
    print(call('DELETE', f'/session/{sid()}/webextension/{a[1]}'))
elif cmd == 'go':
    call('POST', f'/session/{sid()}/url', {'url': a[1]})
    print('at', call('GET', f'/session/{sid()}/url'))
elif cmd == 'url':
    print(call('GET', f'/session/{sid()}/url'))
elif cmd == 'js':
    print(json.dumps(call('POST', f'/session/{sid()}/execute/sync', {'script': a[1], 'args': []}), ensure_ascii=False)[:6000])
elif cmd == 'size':
    print(call('POST', f'/session/{sid()}/window/rect', {'x': 60, 'y': 40, 'width': int(a[1]), 'height': int(a[2])}))
elif cmd == 'shot':
    open(a[1], 'wb').write(base64.b64decode(call('GET', f'/session/{sid()}/screenshot')))
elif cmd == 'tabs':
    for h in call('GET', f'/session/{sid()}/window/handles'):
        print(h)
elif cmd == 'use':
    h = call('GET', f'/session/{sid()}/window/handles')
    call('POST', f'/session/{sid()}/window', {'handle': h[int(a[1])]})
    print('at', call('GET', f'/session/{sid()}/url'))
elif cmd == 'quit':
    print(call('DELETE', f'/session/{sid()}'))
