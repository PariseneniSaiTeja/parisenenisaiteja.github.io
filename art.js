const modal=document.querySelector('dialog')
document.querySelectorAll('.zoom').forEach(link=>link.addEventListener('click',e=>{
 if(!modal.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 modal.querySelector('strong').textContent=modal.querySelector('img').alt=link.querySelector('img').alt
 modal.querySelector('a').href=modal.querySelector('img').src=link.href
 modal.querySelector('#overview').hidden=!link.href.endsWith('/overflow-map.png')
 modal.showModal()
}))
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(2,devicePixelRatio)
 canvas.width=w*r;canvas.height=h*r;g.scale(w*r/760,h*r/580)
 const {sin,cos,exp,pow}=Math
 for(let j=0;j<102;j++){
 let z=j/101
 for(let i=0;i<145;i++){
 let u=i/144, x=760*u+80*(z-.5)
 let y=205+245*z+70*sin(u*8-z*4)-129*exp(-pow((u-.54-.17*z)/.20,2))+34*cos(12*u+z*7)+25*sin(z*5+u*4)
 let a=Math.min(1,Math.max(0,(x-32)/145),Math.max(0,(762-x)/110),.22+z*1.4)
 if(a<=0)continue
 g.fillStyle='rgba('+Math.round(37+z*32)+','+Math.round(64+40*(1-z))+',238,'+a+')'
 g.beginPath();g.arc(x,y,(1.08+.85*z)*Math.sqrt(a),0,7);g.fill()
 }}
}
new ResizeObserver(draw).observe(canvas)
