import sys,asyncio,os
sys.path.insert(0,'/home/claude/tools'); import simtest
R='/home/claude/arcade-quest/resources/'; O='/home/claude/arcade-quest/assets/images/sim/'
jobs={
 'M01':('basic-missions/M01.ts',['wait500','shot']),
 'M02':('basic-missions/M02.ts',['holdArrowRight:500','holdArrowUp:300','shot']),
 'M03':('basic-missions/M03.ts',['holdArrowRight:500','shot']),
 'M04':('basic-missions/M04.ts',['wait300','shot']),
 'M05':('basic-missions/M05.ts',['holdArrowDown:900','shot']),
 'M06':('basic-missions/M06.ts',['wait300','shot']),
 'M07':('basic-missions/M07.ts',['holdArrowRight:600','holdArrowUp:600','shot']),
 'M08':('basic-missions/M08.ts',['holdArrowRight:500','shot']),
 'M09':('basic-missions/M09.ts',['holdArrowRight:400','shot']),
 'M10':('basic-missions/M10.ts',['wait1500','shot']),
 'M11':('basic-missions/M11.ts',['Space','wait250','shot']),
 'M12':('basic-missions/M12.ts',['Space','wait300','shot']),
 'SNACK':('basic-missions/MonsterSnackHunt_final.ts',['wait500','shot0','holdSpace:250','wait300','holdArrowRight:400','shot']),
 'DE03':('dungeon-escape/steps/DE_step03_tilemap.ts',['wait300','shot']),
 'DE05':('dungeon-escape/steps/DE_step05_start_camera.ts',['holdArrowDown:500','shot']),
 'DE06':('dungeon-escape/steps/DE_step06_keys.ts',['holdArrowRight:600','shot']),
 'DE09':('dungeon-escape/DungeonEscape_FINAL.ts',['holdArrowRight:600','shot']),
 'DEADV':('dungeon-escape/DungeonEscape_ADVANCED.ts',['holdArrowDown:400','shot']),
 'GD01':('galaxy-defender/steps/GD_step01_space_bg.ts',['wait1500','shot']),
 'GD02':('galaxy-defender/steps/GD_step02_ship.ts',['wait800','shot']),
 'GD05':('galaxy-defender/steps/GD_step05_fire.ts',['Space','wait150','Space','wait150','shot']),
 'GD07':('galaxy-defender/steps/GD_step07_random_move.ts',['wait2500','shot']),
 'GD11':('galaxy-defender/GalaxyDefender_FINAL.ts',['wait2000','Space','wait200','Space','wait300','shot']),
 'GDADV':('galaxy-defender/GalaxyDefender_ADVANCED.ts',['wait3000','holdSpace:600','shot']),
 'T01':('game-templates/T01_PlatformAdventure.ts',['holdArrowRight:700','shot']),
 'T02':('game-templates/T02_MonsterRPG.ts',['holdArrowDown:500','shot']),
 'T03':('game-templates/T03_GalaxyShooter.ts',['wait1500','Space','wait200','shot']),
 'T04':('game-templates/T04_PixelRacer.ts',['wait2500','shot']),
 'T05':('game-templates/T05_PuzzleDungeon.ts',['holdArrowRight:400','shot']),
 'T06':('game-templates/T06_PixelArena.ts',['wait2600','shot']),
}

import glob,os
for f in sorted(glob.glob(R+'dungeon-escape/steps/*.ts')):
    n=os.path.basename(f)[7:9]; k='DE'+n
    if k not in jobs: jobs[k]=(f[len(R):],['holdArrowDown:300','holdArrowRight:400','Space','wait200','shot'])
for f in sorted(glob.glob(R+'galaxy-defender/steps/*.ts')):
    n=os.path.basename(f)[7:9]; k='GD'+n
    if k not in jobs: jobs[k]=(f[len(R):],['wait1800','holdArrowRight:300','Space','wait150','Space','wait200','shot'])
only=sys.argv[1:]
for k,(f,steps) in jobs.items():
    if only and k not in only: continue
    st=[s if s!='shot' else 'shot'+k for s in steps]; st=[s if s!='shot0' else 'shot'+k+'_0' for s in st]
    s,e=simtest.test(open(R+f).read(),st,O)
    print(k,'ERR' if e else 'ok',e[:2])
