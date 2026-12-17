// 时迹 · 在网页中复制的版本将包含个人设置
const record=/*CONFIG*/null
const w=new ListWidget()
w.backgroundColor=new Color('#183FFF')
w.url='https://masonchengggg.github.io/life-progress/'
w.setPadding(16,16,16,16)
function line(str,font){
 const text=w.addText(str)
 text.font=font
 text.textColor=Color.white()
 text.lineLimit=1
 text.minimumScaleFactor=.65
}
if(record){
 const now=new Date(),[year,m,d]=record.birth.split('-').map(Number)
 const anniversary=y=>new Date(y,m-1,Math.min(d,new Date(y,m,0).getDate()))
 let y=now.getFullYear()
 if(now<anniversary(y))y--
 const prev=anniversary(y),next=anniversary(y+1),start=anniversary(year)
 const age=y-year+(now-prev)/(next-prev)
 const p=(now-start)/(anniversary(year+record.goal)-start)
 line('///   人生进度',Font.boldSystemFont(12))
 w.addSpacer()
 line((100*p).toFixed(2)+'%',Font.boldSystemFont(34))
 w.addSpacer(8)
 const bar=new DrawContext()
 bar.size=new Size(400,42)
 for(let i=0;i<40;i++){
  bar.setFillColor(new Color('#ffffff',i+.5<=40*p?1:.32))
  bar.fillRect(new Rect(i*10,0,6,42))
 }
 const image=w.addImage(bar.getImage())
 image.imageSize=new Size(122,13)
 image.leftAlignImage()
 w.addSpacer(10)
 line(age.toFixed(3)+' 岁  /  '+record.goal+' 岁',Font.mediumSystemFont(12))
 w.refreshAfterDate=new Date(Date.now()+3600000)
}else line('请在时迹网页内设置生日并复制脚本',Font.systemFont(12))
Script.setWidget(w)
if(!config.runsInWidget)await w.presentSmall()
Script.complete()
