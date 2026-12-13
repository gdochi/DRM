$ErrorActionPreference='Stop'
$jobs=Get-Content -LiteralPath build/icon-verified.json -Raw -Encoding utf8|ConvertFrom-Json
$stage=Join-Path $pwd 'build/task/mod-icons-20261213/stage'
function Get-Digest($f){(Get-FileHash -LiteralPath $f -Algorithm SHA256).Hash}
if($jobs.Count -ne 48){throw 'Unexpected job count'}
$changes=@()
foreach($j in $jobs){
 $src=Join-Path $stage $j.name
 if((Get-Digest $src) -ne $j.after -or (Get-Digest $j.png) -ne $j.pngHash){throw $j.name}
 $root=[IO.Path]::GetDirectoryName([IO.Path]::GetDirectoryName($j.target))
 if([IO.Path]::GetDirectoryName($root) -ne [IO.Path]::GetFullPath("$pwd/..") -or [IO.Path]::GetFileName($j.target) -ne $j.name){throw $root}
 foreach($f in @($j.target)+$j.local){
 if(!$f.StartsWith($root+'\') -or $f -notmatch '\\(jar(-26.3)?|build\\libs)\\[^\\]+\.jar$' -or [IO.Path]::GetFullPath($f) -ne $f){throw $f}
 $hash=Get-Digest $f
 if($hash -eq $j.after){continue}
 if($hash -ne $j.before){throw "Changed since staging $f"}
 $backup=Join-Path $root ('build\backups\mod-icons-20261213\'+$j.name+'.original')
 $changes+= [pscustomobject]@{file=$f;src=$src;backup=$backup;before=$j.before;after=$j.after}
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
