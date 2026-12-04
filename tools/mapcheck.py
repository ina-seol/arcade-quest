import sys
from collections import deque
def check(M,start='S',targets='KEMCPQ',wall='#'):
    H=len(M);W=len(M[0]); assert all(len(r)==W for r in M),[len(r) for r in M]
    s=[(x,y) for y in range(H) for x in range(W) if M[y][x]==start][0]
    seen={s};q=deque([s])
    while q:
        x,y=q.popleft()
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            n=(x+dx,y+dy)
            if 0<=n[0]<W and 0<=n[1]<H and M[n[1]][n[0]] not in wall and n not in seen: seen.add(n);q.append(n)
    ok=True
    for y in range(H):
        row=''
        for x in range(W):
            c=M[y][x]
            if c not in wall and (x,y) not in seen: row+='!'; ok=False if c in targets else ok
            else: row+=c
        print(row)
    floor=sum(1 for y in range(H) for x in range(W) if M[y][x] not in wall)
    print('reachable',len(seen),'/',floor,'targets ok' if ok else 'TARGET UNREACHABLE')
    return ok,len(seen)==floor
if __name__=='__main__':
    check(open(sys.argv[1]).read().strip('\n').split('\n'))
