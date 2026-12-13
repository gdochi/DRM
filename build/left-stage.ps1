$ErrorActionPreference='Stop'
$jobs=Get-Content build/icon-jobs.json -Raw|ConvertFrom-Json
$neo=@($jobs|Where-Object {$_.loader -eq 'neoforge' -and $_.mc -eq '26.3'})
$mods="$env:APPDATA/PrismLauncher/instances/26.3/minecraft/mods"
Add-Type -AssemblyName System.IO.Compression.FileSystem
foreach($j in $neo){
 $j|Add-Member key ('release-'+$j.name)
 $j|Add-Member kind 'release'
 $j|Add-Member source ($j.png.Split('assets')[0]+$j.meta)
}
$all=@($neo)
foreach($file in (Get-ChildItem -LiteralPath $mods -Filter '*.jar'|Where-Object Name -match '^(dochi_|mwent-)')){
 $z=[IO.Compression.ZipFile]::OpenRead($file.FullName)
 $s=[IO.StreamReader]::new($z.GetEntry('META-INF/neoforge.mods.toml').Open()).ReadToEnd()
 $z.Dispose()
 if($s -notmatch '(?m)^modId\s*=\s*"([^"]+)"'){throw $file}
 $id=$Matches[1]
 $j=($neo|Where-Object id -eq $id).PSObject.Copy()
 $j.key='prism-'+$file.Name;$j.kind='prism';$j.local=@();$j.target=$file.FullName;$j.name=$file.Name
 $all+=$j
}
if($all.Count -ne 14){throw $all.Count}
$all|ConvertTo-Json -Depth 5|Set-Content -LiteralPath build/left-jobs.json -Encoding utf8
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$jobs=Get-Content -LiteralPath build/left-jobs.json -Raw | ConvertFrom-Json
$stage=Join-Path $pwd 'build/task/mod-icons-20261213/left'
[IO.Directory]::CreateDirectory($stage)|Out-Null
function Get-EntryBytes($entry){
 $s=$entry.Open();$mem=[IO.MemoryStream]::new()
 try{$s.CopyTo($mem);return ,$mem.ToArray()}finally{$mem.Dispose();$s.Dispose()}
}
function Set-EntryBytes($z,$name,$data){
 $e=$z.GetEntry($name)
 if($e){$e.Delete()}
 $s=$z.CreateEntry($name).Open()
 try{$s.Write($data,0,$data.Length)}finally{$s.Dispose()}
}
function Test-LoaderEntries($zip){
 foreach($e in $zip.Entries){
 if($e.FullName -match '^net/fabricmc/loader/|(^|/)fabric-loader[^/]*\.jar$'){throw "Bundled loader: $e"}
 if($e.FullName.EndsWith('.jar')){
 $s=$e.Open()
 try{$nested=[IO.Compression.ZipArchive]::new($s,[IO.Compression.ZipArchiveMode]::Read)
 try{Test-LoaderEntries $nested}finally{$nested.Dispose()}}finally{$s.Dispose()}
 }
 }
}
function Get-ResourceMap($zip,$j){
 $map=[Collections.Generic.Dictionary[string,string]]::new([StringComparer]::Ordinal)
 $sha=[Security.Cryptography.SHA256]::Create()
 try{foreach($e in $zip.Entries){
 if($e.FullName -match '^META-INF/[^/]+\.(SF|RSA|DSA|EC)$'){throw "Signed: $e"}
 if($e.FullName -cin @($j.meta,$j.icon)){continue}
 $s=$e.Open()
 try{$map.Add($e.FullName,[Convert]::ToHexString($sha.ComputeHash($s)))}finally{$s.Dispose()}
 }}finally{$sha.Dispose()}
 return $map
}
function Get-Digest($file){(Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash}
$utf=[Text.UTF8Encoding]::new($false,$true)
foreach($j in $jobs){
 if($j.name -eq 'dochi_battleworks-0.2.1-forge-1.20.1.jar'){$j.local=@([IO.Path]::GetFullPath("$pwd/../CO_D_BattleWorkes/[FORGE] dochi_battleworks/build/libs/dochi_battleworks-0.2.1.jar"))}
 $before=Get-Digest $j.target
 foreach($l in $j.local){if((Get-Digest $l) -ne $before){throw "Local mismatch $l"}}
 $out=Join-Path $stage $j.key
 [IO.File]::Copy($j.target,$out,$true)
 $z=[IO.Compression.ZipFile]::Open($out,[IO.Compression.ZipArchiveMode]::Update)
 try{
 $map=Get-ResourceMap $z $j
 $meta=$utf.GetString((Get-EntryBytes $z.GetEntry($j.meta)))
 $new=$meta
 if($j.loader -eq 'fabric'){
 $obj=$meta|ConvertFrom-Json
 if($obj.id -cne $j.id){throw "Wrong id $out"}
 if(!$obj.icon){$new=([regex]'\{').Replace($meta,("{"+[char]10+'  "icon": "'+$j.icon+'",'),1)}
 if(($new|ConvertFrom-Json).icon -cne $j.icon){throw "Wrong icon $out"}
 }else{
 if($meta -notmatch ('(?m)^\s*modId\s*=\s*"'+$j.id+'"')){throw "Wrong modId $out"}
 if($meta -notmatch '(?m)^\s*logoFile\s*='){$new=([regex]'(?m)^\[\[mods\]\]').Replace($meta,('[[mods]]'+[char]10+'logoFile="'+$j.icon+'"'),1)}
 if($new -notmatch '(?m)^iconFile='){$new=$new.Replace(('logoFile="'+$j.icon+'"'),('logoFile="'+$j.icon+'"'+[char]10+'iconFile="'+$j.icon+'"'))}
 if(!$new.Contains('iconFile="'+$j.icon+'"')){throw $out}
 if($new -notmatch ('(?m)^logoFile="'+[regex]::Escape($j.icon)+'"')){throw "Wrong logo $out"}
 }
 if($new -cne $meta){Set-EntryBytes $z $j.meta ($utf.GetBytes($new))}
 $bytes=[IO.File]::ReadAllBytes($j.png)
 if(!$z.GetEntry($j.icon) -or [Convert]::ToBase64String((Get-EntryBytes $z.GetEntry($j.icon))) -cne [Convert]::ToBase64String($bytes)){Set-EntryBytes $z $j.icon $bytes}
 }finally{$z.Dispose()}
 $z=[IO.Compression.ZipFile]::OpenRead($out)
 try{
 Test-LoaderEntries $z
 $after=Get-ResourceMap $z $j
 if($map.Count -ne $after.Count -or $z.Entries.Count -ne $map.Count+2){throw "Entry count $out"}
 foreach($k in $map.Keys){if($map[$k] -cne $after[$k]){throw "Changed $k"}}
 if($utf.GetString((Get-EntryBytes $z.GetEntry($j.meta))) -cne $new -or [Convert]::ToBase64String((Get-EntryBytes $z.GetEntry($j.icon))) -cne [Convert]::ToBase64String($bytes)){throw "Validation $out"}
 }finally{$z.Dispose()}
 $j|Add-Member before $before
 $j|Add-Member after (Get-Digest $out)
 $j|Add-Member pngHash (Get-Digest $j.png)
 $j|Add-Member kept $map.Count
}
$jobs|ConvertTo-Json -Depth 5|Set-Content -LiteralPath build/left-verified.json -Encoding utf8
$jobs|Group-Object loader|Select-Object Count,Name
($jobs|Where-Object before -NE $null|Where-Object {$_.before -ne $_.after}).Count
