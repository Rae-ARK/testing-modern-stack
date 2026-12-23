import {Vector3,OrthographicCamera,Shape,ExtrudeGeometry} from 'three'
const camera=new OrthographicCamera(-300,300,250,-250,1,900)
camera.position.z=500;camera.updateMatrixWorld()
const shape=new Shape()
for(let i=0;i<24;i++){
 const a=i*Math.PI/12+.09,r=[199,208,193,214,199,207][i%6]
 for(const [angle,d] of [[a-.125,56],[a-.043,r],[a+.054,r-3]]){
 const x=d*Math.cos(angle),y=d*Math.sin(angle)
 if(!i&&d===56)shape.moveTo(x,y);else shape.lineTo(x,y)
 }}
shape.closePath()
const mesh=new ExtrudeGeometry(shape,{depth:9,bevelEnabled:false}).rotateX(.14).rotateY(-.16)
export function draw(dark){
const c=document.querySelector('canvas'),ctx=c.getContext('2d'),off=document.createElement('canvas')
off.width=1200;off.height=1000
const g=off.getContext('2d'),p=mesh.attributes.position
ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,600,500)
ctx.fillStyle=dark?'#56564e':'#d6d4cc'
for(let x=12;x<600;x+=12)for(let y=10;y<500;y+=12)ctx.fillRect(x,y,1.5,1.5)
for(let x of [12,588])for(let y of [10,490]){ctx.fillStyle='#878780';ctx.fillRect(x-6,y,13,1);ctx.fillRect(x,y-6,1,13)}
g.fillStyle='#ed6036';g.strokeStyle=g.fillStyle;g.lineWidth=2
for(let i=0;i<p.count;i+=3){g.beginPath();for(let j=i;j<i+3;j++){let v=new Vector3().fromBufferAttribute(p,j).project(camera);g.lineTo(600+600*v.x,500-500*v.y)}g.closePath();g.fill();g.stroke()}
let seed=4;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let img=g.getImageData(0,0,1200,1000),d=img.data
for(let i=0;i<d.length;i+=4)if(d[i+3]){let f=(rand()-.5)*65+(rand()<.06?85:0);for(let j=0;j<3;j++)d[i+j]+=f}
g.putImageData(img,0,0)
for(let y=0;y<500;y++){let dx=(y>184&&y<211?-26:y>265&&y<313?26:0)+(rand()<.12?(rand()-.5)*48:0);ctx.drawImage(off,0,y*2,1200,2,dx,y,600,1)}
ctx.fillStyle=dark?'#f7f4ee':'#181816'
for(let [x,y,w,h] of [[58,174,353,34],[172,226,374,53],[99,300,290,25]]){
ctx.fillRect(x,y,w,h);for(let i=0;i<135;i++)ctx.fillRect(x-45+rand()*(w+60),y+rand()*h,rand()*40,rand()*2)
for(let i=0;i<16;i++)ctx.fillRect(x+rand()*w,y-6+rand()*(h+12),rand()*62,1)}
}
