// One character = one pixel. Coordinates in a 16 x 16 canvas.
const fs=require('fs'), z=require('zlib')
const ids=["dochi_battleworks","dochi_mapicon_integration","dochi_minigames","dochi_npc","dochi_real_armor","dochi_warfare","dochi_warfare_expanded","drm_spawn_control","dochi_cobblemon_editor","dochi_rpg_maker","dochi_rpg_maker_fabric","mwent"]
const ink={
 '#':'191421', k:'312333', m:'563443', b:'874937', c:'bb7046', t:'eaa567', f:'ffda97', w:'fff4d4', W:'ffffff',
 S:'36374c', s:'565971', i:'8890a3', l:'bfcbd0', I:'e4f1ea',
 R:'721d39',r:'bf2836',o:'f45026',a:'ff9328',y:'ffda46',Y:'fff795',
 G:'194549',g:'23735c',e:'4ea24b',h:'9dd642',H:'dcfa77',
 B:'213670',d:'2468ac',u:'21b4cb',v:'67f3ef',V:'cefff4',
 P:'452069',p:'7234b6',q:'aa5cf1',j:'ed9bff',J:'ffdbff',
 M:'89215e',n:'e5327f',N:'ff82ba',A:'4a4930',D:'828043',E:'bfc369'
}
function int(n){let b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(tag,data){const b=Buffer.concat([Buffer.from(tag),data]);return Buffer.concat([int(data.length),b,int(z.crc32(b))])}
function png(path,w,h,at){
 let b=Buffer.alloc(h*(w*4+1))
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let c=at(x,y)
 if(c)b.writeUInt32BE(parseInt(c+'ff',16),y*(4*w+1)+1+x*4)
 }
 fs.writeFileSync(path,Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([int(w),int(h),Buffer.from([8,6,0,0,0])])),chunk('IDAT',z.deflateSync(b)),chunk('IEND',Buffer.alloc(0))]))
}
const refs={"도치 디폴트":["","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","80503e","","80503e","","","","","","","","","","80503e","","694132","4c2f27","694132","694132","80503e","694132","","","","","","","","694132","4c2f27","80503e","4c2f27","80503e","4c2f27","80503e","694132","80503e","80503e","","","","","","694132","4c2f27","80503e","4c2f27","694132","4c2f27","694132","694132","4c2f27","4c2f27","694132","4c2f27","","","","3c2620","3c2620","4c2f27","3c2620","694132","3c2620","694132","3c2620","4c2f27","694132","80503e","4c2f27","694132","3c2620","","c99a78","eab391","eab391","3c2620","4c2f27","3c2620","4c2f27","3c2620","4c2f27","694132","4c2f27","4c2f27","694132","4c2f27","","","c99a78","301e1a","eab391","bb8e6c","bb8e6c","bb8e6c","3c2620","3c2620","4c2f27","4c2f27","694132","694132","4c2f27","3c2620","4c2f27","","c99a78","301e1a","c99a78","c99a78","c99a78","c99a78","c99a78","c99a78","3c2620","3c2620","3c2620","4c2f27","3c2620","4c2f27","","694132","c99a78","c99a78","c99a78","c99a78","bb8e6c","c99a78","c99a78","d8a37f","d8a37f","4c2f27","4c2f27","3c2620","4c2f27","3c2620","3c2620","","","","bb8e6c","bb8e6c","bb8e6c","d8a37f","d8a37f","d8a37f","c99a78","bb8e6c","bb8e6c","bb8e6c","3c2620","4c2f27","","","","","","4c2f27","3c2620","","694132","80503e","","694132","80503e","80503e","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""]}
// Original Dochi 16x16 sprites. One letter in each accessory is one pixel.
const tiles=[]
function sprite(id,name,x=0,y=0,rows='',colors={}){
 const pixels=refs[name].slice()
 const palette={...ink,...colors}
 if(rows)rows.trim().split('\n').forEach((r,j)=>[...r.trim()].forEach((c,i)=>{
 if(c==='.')return
 if(!palette[c]||i+x>=16||j+y>=16)throw Error([id,i,j,c])
 pixels[(j+y)*16+x+i]=palette[c]
 }))
 tiles[id]=pixels
 png('_modIcon/'+ids[id]+'.png',16,16,(x,y)=>pixels[y*16+x])
}
const base='도치 디폴트'
sprite(1,base,7,1,`
....b..b
..bbwbwfb
.bwfrwfrb
bwfHhrrtb
bfHhrftrb
bfuvufHtb
bfhHffbb
bffbbt
.bb
`,{H:'9caa63',h:'6f8a4d',u:'55879a',v:'87adb2',w:'efdfaf',f:'ddc68a',r:'a03a2d'})
sprite(4,base,4,1,`
.sss....sss
.sIIs..sIIs
sIWWs..sWWIs
sWllIssIllls
sIisIIIIsils
.ssIllllIss
..sliiills
..sIllllls
..siilllis
..siiiiiis
..ssssssss
`,{s:'394753',i:'8094a1',l:'b8ced2',I:'e4eeea',W:'ffffff'})
sprite(6,base,7,1,`
..ksssk
.ksSSSsK
ksSiisSSK
ksilIlsSK
kSilksisK
kSsiiisSK
.kSSssSK
..kkkkk
`,{k:'201f21',K:'282427',s:'47464b',S:'303035',i:'86837a',l:'ada99b',I:'d3cfc2'})
sprite(7,base,7,1,`
...BBgg
.BBguugg
BguBggBgB
BggugBggB
BgBgBgBgB
BgBqjpBgB
BggpJpggB
.BBgpgBB
...BBB
`,{B:'19212c',g:'315562',u:'568080',p:'66389f',q:'a379da',j:'ca99ef',J:'eccdfa'})

// Reference the production item art directly. Forge 1.20.1 uses a different DRM core.
const sources={
  "0": "../CO_D_BattleWorkes/common/src/main/resources/assets/dochi_battleworks/textures/item/battleworks_wand.png",
  "2": "../26.3_D_MiniGames/common/src/main/resources/assets/dochi_minigames/textures/item/minigames.png",
  "3": "../26.3_DNPC/[FABRIC 26.3] Dochi NPC/src/main/resources/assets/dochi_npc/textures/item/dochi_core.png",
  "5": "../[COMMON] Dochi`s Warfare/[FORGE] Dochi`s Warfare/src/main/resources/assets/dochi_warfare/textures/item/tacz_npc_core.png",
  "8": "../CO_D_Cobblemon_editor/core/src/main/resources/assets/dochi_cobblemon_editor/textures/item/dce_core.png",
  "9": "../CO_DRM/[FORGE] DRM/src/main/resources/assets/dochi_rpg_maker/textures/item/dialogue_editor.png",
  "10": "../26.3_DRM/[FABRIC 26.3] DRM/src/main/resources/assets/dochi_rpg_maker/textures/item/dialogue_editor.png",
  "11": "../GLOBAL_MWENT/legacy/common/src/main/resources/assets/mwent/textures/item/minigames.png"
}
for(const [index,file] of Object.entries(sources))fs.copyFileSync(file,'_modIcon/'+ids[index]+'.png')

