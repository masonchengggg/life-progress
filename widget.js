// 时迹 V6 · 从网页复制的脚本包含个人设置，请勿分享。
const record=/*CONFIG*/null
const w=new ListWidget()
function gradient(colors,locations,end){
 const g=new LinearGradient()
 g.colors=colors.map(c=>new Color(c))
 g.locations=locations
 g.startPoint=new Point(0,0)
 g.endPoint=end
 return g
}
w.backgroundGradient=gradient(['#DBE9FF','#FCFDFF','#F5F9FF','#DCEEFF'],[0,.38,.67,1],new Point(1,1))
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
 choice.title='时迹 V6 · 预览'
 choice.addAction('小号')
 choice.addAction('中号')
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
 line(title,'///',Font.boldSystemFont(16),'#146BFF')
 title.addSpacer(6)
 line(title,'人生进度',Font.boldSystemFont(12),'#101117')
 })
 w.addSpacer(4)
 centered(row=>line(row,(100*p).toFixed(2)+'%',Font.boldSystemFont(medium?34:28),'#146BFF'))
 w.addSpacer(8)
 const ratio=Math.max(0,Math.min(1,p))
 const blue=new Color('#146BFF'),track=new Color('#98ABC9',.28)
 const nativeBar=typeof w.addProgress==='function'
 const bar=nativeBar?w.addProgress(ratio*100,{
  style:'linear',thickness:9,progressColor:blue,trackColor:track
 }):w.addStack()
 bar.size=new Size(0,9)
 bar.cornerRadius=4.5
 bar.addSpacer()
 if(!nativeBar){
  if(ratio===0||ratio===1)bar.backgroundColor=ratio?blue:track
  else bar.backgroundGradient=gradient(['#234CFF','#32B9FF','#D9E3F3','#D9E3F3'],
    [0,ratio,ratio+Math.min(.001,(1-ratio)/2),1],new Point(1,0))
 }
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
