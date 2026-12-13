$ErrorActionPreference='Stop'
$jobs=Get-Content -LiteralPath build/left-verified.json -Raw -Encoding utf8|ConvertFrom-Json
$stage=Join-Path $pwd 'build/task/mod-icons-20261213/left'
function Get-Digest($f){(Get-FileHash -LiteralPath $f -Algorithm SHA256).Hash}
if($jobs.Count -ne 14){throw 'Unexpected job count'}
$changes=@()
foreach($j in $jobs){
 $src=Join-Path $stage $j.key
 if((Get-Digest $src) -ne $j.after -or (Get-Digest $j.png) -ne $j.pngHash){throw $j.name}
 $root=[IO.Path]::GetDirectoryName([IO.Path]::GetDirectoryName($j.target))
 if($j.kind -eq 'prism'){
 if([IO.Path]::GetFullPath($j.target) -ne "$env:APPDATA\PrismLauncher\instances\26.3\minecraft\mods\$($j.name)" -or $j.name -notmatch '^(dochi_|mwent-)[\w.-]+-neoforge-26\.3\.jar$'){throw $j.target}
 }elseif([IO.Path]::GetDirectoryName($root) -ne [IO.Path]::GetFullPath("$pwd/..") -or [IO.Path]::GetFileName($j.target) -ne $j.name){throw $root}
 foreach($f in @($j.target)+$j.local){
 if(!$f.StartsWith($root+'\') -or $f -notmatch '\\(mods|jar(-26.3)?|build\\libs)\\[^\\]+\.jar$' -or [IO.Path]::GetFullPath($f) -ne $f){throw $f}
 $hash=Get-Digest $f
 if($hash -eq $j.after){continue}
 if($hash -ne $j.before){throw "Changed since staging $f"}
 $backup=Join-Path $root ('backups\mod-list-icons-20261213\'+$j.name+'.original')
 $changes+= [pscustomobject]@{file=$f;src=$src;backup=$backup;before=$j.before;after=$j.after}
 }
}
foreach($j in $jobs|Where-Object kind -eq release){
 $file=[IO.Path]::GetFullPath($j.source)
 if(!$file.EndsWith('\src\main\resources\META-INF\neoforge.mods.toml') -or !$file.StartsWith([IO.Path]::GetDirectoryName([IO.Path]::GetDirectoryName($j.target))+'\')){throw $file}
 $s=[IO.File]::ReadAllText($file)
 $logo='logoFile="'+$j.icon+'"'
 $icon='iconFile="'+$j.icon+'"'
 if(!$s.Contains($logo)){throw $file}
 if(!$s.Contains($icon)){
 $nl=if($s.Contains([char]13)){"`r`n"}else{[string][char]10}
 [IO.File]::WriteAllText($file,$s.Replace($logo,$logo+$nl+$icon),[Text.UTF8Encoding]::new($false))
 }
}
foreach($c in $changes){
 [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($c.backup))|Out-Null
 if(![IO.File]::Exists($c.backup)){[IO.File]::Copy($c.file,$c.backup,$false)}
 if((Get-Digest $c.backup) -ne $c.before){throw $c.backup}
}
foreach($c in $changes){
 if((Get-Digest $c.file) -ne $c.before){throw $c.file}
 $temp=$c.backup+'.'+[guid]::NewGuid().ToString('N')+'.tmp'
 [IO.File]::Copy($c.src,$temp,$false)
 if((Get-Digest $temp) -ne $c.after){throw $temp}
 [IO.File]::Replace($temp,$c.file,[NullString]::Value)
 if((Get-Digest $c.file) -ne $c.after){throw $c.file}
}
"Updated $($changes.Count) files"
