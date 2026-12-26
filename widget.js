// 时迹 V5 · 从网页复制的脚本包含个人设置，请勿分享。
const record=/*CONFIG*/null
/*TICKS*/
const w=new ListWidget()
w.backgroundColor=new Color('#FFFFFF')
w.url='https://masonchengggg.github.io/life-progress/'
w.setPadding(12,12,12,12)
function line(parent,str,font,color){
 const text=parent.addText(str)
 text.font=font
 text.textColor=new Color(color)
 text.lineLimit=1
 text.minimumScaleFactor=.65
}
let medium=config.widgetFamily==='medium'||config.widgetFamily==='large'
if(!config.runsInWidget){
 const choice=new Alert()
 choice.title='时迹 V5 · 预览'
 choice.addAction('小号 · 24 格')
 choice.addAction('中号 · 48 格')
 medium=(await choice.presentAlert())===1
}
if(record){
 const now=new Date(),[year,m,d]=record.birth.split('-').map(Number)
 const anniversary=y=>new Date(y,m-1,Math.min(d,new Date(y,m,0).getDate()))
 let y=now.getFullYear()
 if(now<anniversary(y))y--
 const prev=anniversary(y),next=anniversary(y+1),start=anniversary(year)
 const age=y-year+(now-prev)/(next-prev)
 const p=(now-start)/(anniversary(year+record.goal)-start)
 // Each row shares the surplus width equally between its two ends.
 function centered(build){
  const row=w.addStack()
  row.layoutHorizontally()
  row.spacing=0
  row.addSpacer()
  build(row)
  row.addSpacer()
 }
 centered(title=>{
 title.centerAlignContent()
 line(title,'///',Font.boldSystemFont(16),'#183FFF')
 title.addSpacer(6)
 line(title,'人生进度',Font.boldSystemFont(12),'#101117')
 })
 w.addSpacer(4)
 centered(row=>line(row,(100*p).toFixed(2)+'%',Font.boldSystemFont(medium?34:28),'#183FFF'))
 w.addSpacer(8)
 // Only the gaps between groups expand. A spacer per tick overflows on iOS.
 const ruler=w.addStack()
 ruler.layoutHorizontally()
 ruler.bottomAlignContent()
 ruler.spacing=0
 const perGroup=medium?8:6
 let group
 lifeTicks(p,medium).forEach(({color,width,height},i)=>{
  if(i%perGroup===0){
   if(i) ruler.addSpacer()
   group=ruler.addStack()
   group.layoutHorizontally()
   group.bottomAlignContent()
   group.spacing=medium?2:1
  }
  const mark=group.addStack()
  mark.setPadding(0,0,0,0)
  mark.size=new Size(width,height)
  mark.backgroundColor=new Color(color)
  mark.addSpacer(1)
 })
 w.addSpacer(9)
 centered(row=>line(row,age.toFixed(3)+' 岁  /  '+record.goal+' 岁',Font.mediumSystemFont(12),'#606774'))
 w.refreshAfterDate=new Date(Date.now()+3600000)
}else line(w,'请在时迹网页内设置生日并复制脚本',Font.systemFont(12),'#101117')
Script.setWidget(w)
if(!config.runsInWidget){
 if(medium)await w.presentMedium()
 else await w.presentSmall()
}
Script.complete()
