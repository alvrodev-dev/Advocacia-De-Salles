$ErrorActionPreference='Stop'
$office=New-Object -ComObject PowerPoint.Application
foreach($file in Get-ChildItem apresentacao/*.pptx){
 $deck=$office.Presentations.Open($file.FullName, -1, 0, 0)
 try{
  $deck.SaveAs([IO.Path]::ChangeExtension($file.FullName,'pdf'),32)
  $deck.Export((Join-Path (Get-Location) ('documentacao/'+$file.BaseName)), 'PNG', 1280,720)
  foreach($s in $deck.Slides){
   foreach($shape in $s.Shapes){
    if($shape.HasTextFrame -and $shape.TextFrame.HasText){
     $r=$shape.TextFrame.TextRange
     if($r.BoundLeft+$r.BoundWidth -gt 960 -or $r.BoundTop+$r.BoundHeight -gt 540 -or $r.BoundHeight -gt ($shape.Height+4)){Write-Output "Rever slide $($s.SlideIndex) $($r.Text)"}
    }
   }
  }
 }finally{$deck.Close()}
}
[void][Runtime.InteropServices.Marshal]::ReleaseComObject($office)
