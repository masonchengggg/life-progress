const $=s=>document.querySelector(s),key='lifeline.settings.v1'
const put=(id,v)=>{const el=$('#'+id);if(el.textContent!==String(v))el.textContent=v}
const pad=v=>String(v).padStart(2,'0'),iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
let saved
try{saved=JSON.parse(localStorage.getItem(key))}catch{}
const config=saved||{birth:'2000-01-01',goal:80}
const serial=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
function life(now){
 const [year,m,d]=config.birth.split('-').map(Number)
 const anniversary=y=>new Date(y,m-1,Math.min(d,new Date(y,m,0).getDate()))
 let y=now.getFullYear()
 if(now<anniversary(y))y--
 const start=anniversary(year),next=anniversary(y+1),prev=anniversary(y)
 return {age:y-year+(now-prev)/(next-prev),days:serial(now)-serial(start),until:serial(next)-serial(now),p:(now-start)/(anniversary(year+config.goal)-start)}
}
function tick(){
 const now=new Date(),y=now.getFullYear(),m=now.getMonth(),d=now.getDate()
 const {age,days,until,p}=life(now)
 const start=[null,new Date(y,0),new Date(y,m),new Date(y,m,d)][form]
 const end=[null,new Date(y+1,0),new Date(y,m+1),new Date(y,m,d+1)][form]
 const ratio=form?(now-start)/(end-start):p
 const value=form?ratio*100:age
 const big=Math.floor(value)
 put('whole',big);$('#whole').style.fontSize=big>=100?'.73em':''
 put('fraction','.'+String(Math.floor((value-big)*1e8)).padStart(8,'0'))
 put('unit',form?'%':'岁')
 put('title',['实时年龄','今年已过','本月已过','今天已过'][form])
 put('label',['人生进度',y+' 年',m+1+' 月',iso(now).replaceAll('-','.')][form])
 put('percent',form?now.toTimeString().slice(0,8):(ratio*100).toFixed(2)+'%')
 $('#ruler').style.setProperty('--progress',Math.min(100,ratio*100)+'%')
 put('start',!form?'0 岁':form===3?'00:00':iso(start).slice(5).replace('-',' / '))
 put('end',!form?config.goal+' 岁':form===3?'24:00':iso(new Date(end-1)).slice(5).replace('-',' / '))
 put('past',form?'已经过去':'已度过')
 put('future',['距离下次生日','距离明年','距离下月','距离明天'][form])
 const metric=(id,v,u)=>{const str=v.toLocaleString('en-US')+'<em>'+u+'</em>';if($('#'+id).innerHTML!==str)$('#'+id).innerHTML=str}
 metric('count',!form?days:form===3?Math.floor((now-start)/60000):serial(now)-serial(start),form===3?'分钟':'天')
 metric('left',!form?until:form===3?Math.ceil((end-now)/60000):serial(end)-serial(now),form===3?'分钟':'天')
 put('date',iso(now).replaceAll('-','.'));$('time').textContent=now.toTimeString().slice(0,8)
 put('edit',saved?config.birth.replaceAll('-','.')+' ↗':'示例 · 设置生日 ↗')
}
const tabs=[...document.querySelectorAll('nav button')]
function select(i){
 form=i;kick=stopped?0:1;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 put('fig','FIG. 0'+(i+1)+'　/　'+['LIFE','YEAR','MONTH','DAY'][i])
 tick();draw()
 if(!stopped)$('.data').animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})
}
tabs.forEach((b,i)=>b.onclick=()=>select(i));select(0)
setInterval(()=>{if(!document.hidden)tick()},100)
const settings=$('#settings'),guide=$('#guide')
$('#edit').onclick=$('#prefs').onclick=()=>{
 $('#birth').max=iso(new Date());$('#birth').value=config.birth;$('#goal').value=config.goal;settings.showModal()
}
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('form').onsubmit=e=>{
 e.preventDefault();config.birth=$('#birth').value;config.goal=Number($('#goal').value)
 try{localStorage.setItem(key,JSON.stringify(config))}catch{alert('无法写入本地存储，设置仅在当前页面生效。')}
 saved=true;settings.close();select(0);if(guide.open)preview()
}
let widgetCode
fetch('./widget.js?v=5').then(async r=>{
 if(!r.ok)throw Error()
 const source=await r.text()
 if(!source.includes('/*TICKS*/'))throw Error()
 widgetCode=source.replace('/*TICKS*/',()=>lifeTicks.toString())
}).catch(()=>{widgetCode=null})
const sizes=[...document.querySelectorAll('#sizes button')]
sizes.forEach((button,i)=>button.onclick=()=>{
 sizes.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#preview').classList.toggle('medium',i===1)
 preview()
})
function preview(){
 const {age,p}=life(new Date())
 $('#preview b').textContent=(p*100).toFixed(2)+'%'
 $('#preview > span').textContent=age.toFixed(3)+' 岁　/　'+config.goal+' 岁'
 const marks=lifeTicks(p,$('#preview').classList.contains('medium'))
 const groups=[]
 const perGroup=marks.length===48?8:6
 marks.forEach(({color,height,width},i)=>{
  if(i%perGroup===0)groups.push(document.createElement('section'))
  const mark=document.createElement('span')
  Object.assign(mark.style,{background:color,height:height+'px',width:width+'px'})
  groups.at(-1).append(mark)
 })
 $('#preview div').replaceChildren(...groups)
 $('textarea').hidden=true;put('copy',saved?'复制 V5 小组件脚本':'先设置生日')
}
$('#install').onclick=()=>{preview();guide.showModal()}
$('#copy').onclick=async()=>{
 if(!saved)return $('#edit').click()
 const script=widgetCode
 if(script===undefined)return put('copy','加载中，请稍后再点')
 if(!script)return put('copy','脚本未加载，请联网刷新')
 const code=script.replace('/*CONFIG*/null',JSON.stringify(config))
 try{await navigator.clipboard.writeText(code);put('copy','已复制，去 Scriptable 粘贴')}
 catch{const box=$('textarea');box.hidden=false;box.value=code;box.select();put('copy','请长按下方代码全选复制')}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
