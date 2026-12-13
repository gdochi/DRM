const fs=require('fs'),p=require('path'),d=p.resolve('..'),ls=f=>fs.readdirSync(f),read=f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';
const rows=[];
for(let r of ls(d).filter(a=>/^CO_|^26.3|Dochi Real Armor|COMMON.*Warfare|GLOBAL_MWENT/.test(a))){
let root=p.join(d,r)
for(let l of ls(root).filter(a=>/^(fabric|forge|neoforge|\[(?:FABRIC|FORGE|NEOFORGE)|legacy$|26\.3$|\[1\.21\.1\])/i.test(a))){
let b=p.join(root,l)
for(let sub of ['','dw','dwe','dochi_warfare_vehicle','fabric','forge','neoforge']){
let dir=p.join(b,sub),res=p.join(dir,'src/main/resources')
for(let f of ['fabric.mod.json','META-INF/mods.toml','META-INF/neoforge.mods.toml']){
let file=p.join(res,f),s=read(file);if(!s)continue;
rows.push({r,l,sub,dir,res,file,s,f,root})
}}}}

const assert=require('assert'), edits=new Map(), ids=["dochi_battleworks","dochi_mapicon_integration","dochi_minigames","dochi_npc","dochi_real_armor","dochi_warfare","dochi_warfare_vehicle","drm_spawn_control","dochi_cobblemon_editor","dochi_rpg_maker","dochi_rpg_maker_fabric","mwent"]
function change(file,next){assert(next);edits.set(file,Buffer.from(next))}
const dw=ls(d).find(a=>a.startsWith('[COMMON]')&&a.endsWith('Warfare'))
const dir=p.join(d,dw,ls(p.join(d,dw)).find(a=>a.startsWith('[FABRIC]')))
rows.push({r:dw,l:'Fabric',res:p.join(dir,'src/main/resources'),file:p.join(dir,'dnpc-skin-pool.gradle'),special:true})
let count=0
for(let {r,l,res,file,s=read(file),special,f} of rows){
if(l==='[1.21.1]'||r==='CO_DNPC'&&l==='[FABRIC] Dochi NPC')continue
let i=['BattleWorkes','MAPicon','MiniGames','DNPC','Real Armor','Warfare','DWE','SpawnControl','Cobblemon_editor','DRM','xxx','MWENT'].findIndex(x=>r.includes(x))
assert(i>=0,r)
let fab=f==='fabric.mod.json',id=ids[i],icon='assets/'+id+'/mod_icon.png',png=p.join(res,icon),bytes=fs.readFileSync('_modIcon/'+(i===6?'dochi_warfare_expanded':ids[i===9&&!l.startsWith('[FORGE]')?10:i])+'.png')
assert(fs.readFileSync(png).equals(bytes)||fs.readFileSync(png).equals(fs.readFileSync('build/before-core/'+ids[i===9&&fab?10:i]+'.png')),png)
change(png,bytes)
let nl=s.includes('\r\n')?'\r\n':'\n',t=s
if(special){
if(!s.includes('metadata.icon ='))t=s.replace("    doLast {","    inputs.file(file('src/main/resources/"+icon+"'))"+nl+"    doLast {").replace('        metadata.version =', "        metadata.icon = '"+icon+"'"+nl+"        entries[metadata.icon] = file('src/main/resources/' + metadata.icon).bytes"+nl+'        metadata.version =')
assert(t.includes("metadata.icon = '"+icon+"'")&&t.includes('entries[metadata.icon]'))
}else if(fab){
let obj=JSON.parse(s);assert.equal(obj.id,id)
if(!obj.icon)t=s.replace(/^(\s*)"id"\s*:\s*"[^"]+",/m,(a,b)=>a+nl+b.trimEnd().replace(/./g,'')+'  "icon": "'+icon+'",')
assert.deepStrictEqual(JSON.parse(t),{...obj,icon})
}else{
if(!/^\s*logoFile\s*=/m.test(s))t=s.replace(/^(\[\[mods\]\][^\r\n]*)/m,'$1'+nl+'logoFile="'+icon+'"')
assert(t.includes('logoFile="'+icon+'"'),file)
}
assert.equal(s,t);count++
}
assert.equal(count,48)
let n=0
for(let [file,data] of edits){
if(fs.existsSync(file)&&fs.readFileSync(file).equals(data))continue
n++
if(process.argv.includes('--apply')){
fs.mkdirSync(p.dirname(file),{recursive:true})
fs.writeFileSync(file,data)
assert(fs.readFileSync(file).equals(data))
}}
console.log({count,n})


