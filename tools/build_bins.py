import sys,json,subprocess,os
sys.path.insert(0,'/home/claude/tools'); import simtest
R='/home/claude/arcade-quest/resources/'; O='/home/claude/arcade-quest/games/bin/'
G={'SNACK':'basic-missions/MonsterSnackHunt_final.ts','DUNGEON':'dungeon-escape/DungeonEscape_FINAL.ts','DUNGEON_ADV':'dungeon-escape/DungeonEscape_ADVANCED.ts',
   'GALAXY':'galaxy-defender/GalaxyDefender_FINAL.ts','GALAXY_ADV':'galaxy-defender/GalaxyDefender_ADVANCED.ts',
   'T01':'game-templates/T01_PlatformAdventure.ts','T02':'game-templates/T02_MonsterRPG.ts','T03':'game-templates/T03_GalaxyShooter.ts',
   'T04':'game-templates/T04_PixelRacer.ts','T05':'game-templates/T05_PuzzleDungeon.ts','T06':'game-templates/T06_PixelArena.ts'}
for k,f in G.items():
    code=simtest.build(open(R+f).read())
    open(O+k+'.js','w').write('window.AQ_BIN='+json.dumps(code)+';\n')
    print(k,len(code))
