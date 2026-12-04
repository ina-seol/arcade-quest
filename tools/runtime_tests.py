"""Runtime assertions in the real pxt-arcade simulator. Prints PASS/FAIL per check and writes JSON."""
import sys,json,re
sys.path.insert(0,'/home/claude/tools'); import simtest
R='/home/claude/arcade-quest/resources/'; T='/home/claude/tools/tests/'
cases=[
 ('M09 Snack: 간식 먹으면 점수 +1', 'basic-missions/M09.ts','/tmp/tc.ts',['wait2000'],[r'after1 score=[1-9]',r'after2 score=[2-9]']),
 ('DUNGEON FINAL: 열쇠·탈출·몬스터', 'dungeon-escape/DungeonEscape_FINAL.ts','tests/dungeon_final.ts',['wait4500'],[r'keys_on_map=3',r'monsters=1 life=3',r'at_exit_without_keys keyCount=0',r'collected keyCount=3 score=300',r'after_monster life=2',r'reached_exit']),
 ('DUNGEON ADVANCED: 스테이지2·상자·포털', 'dungeon-escape/DungeonEscape_ADVANCED.ts','tests/dadv.ts',['wait1500','holdSpace:200','wait5000'],[r'T stage=1 keys=3',r'T stage=2 keys=3 monsters=1 score=300',r'chest score=800',r'portal onRed=true',r'stage2 keys=3']),
 ('GALAXY FINAL: 자동삭제·격추·충돌', 'galaxy-defender/GalaxyDefender_FINAL.ts','tests/galaxy_final.ts',['wait5600','Space','wait300','Space','wait3000','wait1500','Space','wait200','Space','wait1500'],[r'enemies_alive_after5s=[0-4] ',r'after_fire score=[12]',r'after_crash lost=1 crashedEnemyGone=yes']),
 ('GALAXY ADVANCED: 보스', 'galaxy-defender/GalaxyDefender_ADVANCED.ts','tests/gadv.ts',['wait3700','holdSpace:200','wait4500'],[r'bossMode=true']),
 ('T01 PLATFORM: 자동 플레이 완주', 'game-templates/T01_PlatformAdventure.ts','tests/t1.ts',['wait300','holdArrowRight:9000'],[r't=6 col=(2[89]|3\d) life=3']),
 ('T01 PLATFORM: 용암 2칸 동시 = 생명 -1', 'game-templates/T01_PlatformAdventure.ts','tests/t1c.ts',['wait2500'],[r'after life=2']),
 ('T03 SHOOTER: 보스 격파', 'game-templates/T03_GalaxyShooter.ts','tests/t3.ts',['wait4500'],[r'bossOn=true score=10',r'bossHP=0']),
 ('T04 RACER: 생존 점수·가속', 'game-templates/T04_PixelRacer.ts','tests/t4.ts',['wait6500'],[r'score=[56] trafficSpeed=(70|60)']),
 ('T05 PUZZLE: 순서 퍼즐', 'game-templates/T05_PuzzleDungeon.ts','tests/t5b.ts',['holdArrowRight:1200','wait700','holdArrowRight:1200'],[r'door_without_key opened=false',r'pressed=true keys=1',r'hasKey=true',r'door_with_key opened=true']),
]
out=[]; ok_all=True
for name,f,t,steps,exp in cases:
    s,e=simtest.test(open(R+f).read(),steps,'/tmp/rt_',open('/home/claude/tools/'+t if t.startswith('tests') else t).read())
    miss=[x for x in exp if not re.search(x,s)]
    ok=not miss and not e
    ok_all&=ok
    out.append({'test':name,'file':f,'result':'PASS' if ok else 'FAIL','missing':miss,'log':[l[2:] for l in s.splitlines() if l.startswith('l>')]})
    print(('PASS ' if ok else 'FAIL ')+name, miss, e[:1])
json.dump(out,open('/home/claude/tools/runtime_results.json','w'),ensure_ascii=False,indent=1)
print('ALL PASS' if ok_all else 'SOME FAIL')
