// Orthographic projection. Longitudes increase eastward, latitude northward.
// Night texture from three-globe/example/img (see three-globe-LICENSE.txt).
import texture from './night.jpg'

export const cities = [
  [121.55,29.87,'Ningbo','宁波'],[-1.15,52.95,'Nottingham','诺丁汉'],
  [-75.17,39.95,'Philadelphia','费城'],[116.41,39.9,'Beijing','北京']
]
const rad=Math.PI/180
const {sin,cos,sqrt,PI,asin,atan2}=Math
const fragment=`
precision highp float;
uniform sampler2D night;
uniform vec2 angle;
uniform float zoom;
uniform float pan;
varying vec2 xy;
void main(){
  vec2 p=xy*1.07;
  float r=length(p);
  if(r>1.){gl_FragColor=vec4(.23,.62,1.,.56*exp(-85.*(r-1.)));return;}
  float rim=sqrt(max(0.,1.-r*r));
  p/=zoom;
  p.y+=pan;
  float z=sqrt(max(0.,1.-dot(p,p)));
  float y=p.y*cos(angle.y)+z*sin(angle.y);
  float lon=atan(p.x,z*cos(angle.y)-p.y*sin(angle.y))+angle.x;
  vec2 uv=vec2(fract(.5+lon/6.2831853),.5-asin(clamp(y,-1.,1.))/3.14159265);
  vec3 t=texture2D(night,uv).rgb;
  float light=max(0.,t.r-.075);
  vec3 color=vec3(.012,.033,.076)+t*vec3(.54,.93,1.19)+vec3(1.75,.81,.21)*light;
  float sun=.65+.35*dot(vec3(p,z),vec3(-.65,.69,.3));
  color*=sun*(1.+.07*min(5.,zoom-1.));
  color+=vec3(.11,.4,.78)*pow(1.-rim,3.)*sun+vec3(.59,.81,1.)*pow(1.-rim,10.);
  gl_FragColor=vec4(color,1.);
}`
function renderer(c,img){
  const gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false})
  if(!gl)return software(c,img)
  const program=gl.createProgram()
  for(const [type,code] of [[gl.VERTEX_SHADER,'attribute vec2 a; varying vec2 xy; void main(){xy=a;gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,code);gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader);gl.deleteShader(shader)
  }
  gl.linkProgram(program);gl.useProgram(program)
  const buffer=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const a=gl.getAttribLocation(program,'a')
  gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
  const tex=gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  const angle=gl.getUniformLocation(program,'angle')
  const center=gl.getUniformLocation(program,'pan')
  const scale=gl.getUniformLocation(program,'zoom')
  return {draw(lon,lat,zoom,pan){gl.uniform1f(center,pan);gl.uniform1f(scale,zoom);gl.viewport(0,0,c.width,c.height);gl.uniform2f(angle,lon,lat);gl.drawArrays(gl.TRIANGLES,0,3)},
    dispose(){gl.deleteTexture(tex);gl.deleteBuffer(buffer);gl.deleteProgram(program)}}
}
// Software fallback for browsers with hardware acceleration disabled.
function software(c,img){
  const off=document.createElement('canvas')
  off.width=2048;off.height=1024
  const g=off.getContext('2d');g.drawImage(img,0,0,2048,1024)
  const pixels=g.getImageData(0,0,2048,1024).data
  const ctx=c.getContext('2d'), n=480
  c.width=c.height=n
  const frame=ctx.createImageData(n,n),d=frame.data
  return {slow:true,draw(lon,lat,zoom,pan){
    const s=sin(lat),b=cos(lat)
    for(let j=0;j<n;j++){
      const y=(1-2*j/n)*1.07/zoom+pan
      for(let i=0;i<n;i++){
        const x=(2*i/n-1)*1.07/zoom,z=sqrt(1-x*x-y*y),r2=(x*x+(y-pan)**2)*zoom*zoom
        if(r2>1)continue
        const u=(1024+(atan2(x,z*b-y*s)+lon)*1024/PI+4096)&2047
        const v=Math.min(1023,Math.floor(512-asin(y*b+z*s)*1024/PI))
        const k=4*(v*2048+u),m=4*(j*n+i),l=Math.max(0,pixels[k]-19),rim=(1-sqrt(1-r2))**4
        d[m]=3+pixels[k]*.55+1.75*l+rim*61
        d[m+1]=7+pixels[k+1]*.87+.81*l+rim*142
        d[m+2]=18+pixels[k+2]*1.12+.21*l+rim*202
        d[m+3]=255
      }
    }
    ctx.putImageData(frame,0,0)
  }}
}
export function earth(canvas,lines,ready){
  let engine,old='',disposed=false
  const img=new Image()
  img.onload=()=>{if(!disposed){engine=renderer(canvas,img);old='';ready()}}
  img.src=texture
  const size=1200,R=size/2/1.07
  let paths
  import('./regions.js').then(({default:regions})=>{
    if(disposed)return
    paths=regions.map(layers=>layers.map(path=>new Path2D(path)))
    old='';ready()
  }).catch(()=>{ /* Keep the night texture if the regional data is offline. */ })
  lines.width=lines.height=size
  canvas.width=canvas.height=Math.min(size,Math.max(640,Math.round(window.innerWidth*.72)))
  const ctx=lines.getContext('2d')
  const restore=()=>{engine=renderer(canvas,img);old='';ready()}
  const lost=e=>e.preventDefault()
  canvas.addEventListener('webglcontextlost',lost)
  canvas.addEventListener('webglcontextrestored',restore)
  function draw(longitude,latitude,city,zoom=1,pan=0){
    const lon=longitude*rad,lat=latitude*rad
    const key=[lon.toFixed(5),lat.toFixed(5),city,zoom.toFixed(4),pan.toFixed(5)].join()
    if(key===old)return
    old=key;engine?.draw(lon,lat,zoom,pan)
    ctx.clearRect(0,0,size,size)
    ctx.save();ctx.beginPath();ctx.arc(600,600,R,0,2*PI);ctx.clip()
    const points=cities.map(([a,b])=>[cos(b*rad)*sin(a*rad),sin(b*rad),cos(b*rad)*cos(a*rad)])
    function project([x,y,z]){
      const depth=z*cos(lon)+x*sin(lon)
      return [600+R*zoom*(x*cos(lon)-z*sin(lon)),600-R*zoom*(y*cos(lat)-depth*sin(lat)-pan),y*sin(lat)+depth*cos(lat)]
    }
    if(paths&&city>=0&&zoom>14){
      // Crisp regional detail, drawn from Natural Earth vectors. Keep the
      // gold journey path above local roads and water at all scales.
      const [urban,roads,rivers,coast]=paths[city]
      ctx.save()
      ctx.globalAlpha=Math.min(1,(zoom-14)/11)
      ctx.fillStyle='#08172bf0';ctx.fillRect(0,0,size,size)
      ctx.translate(600,600)
      ctx.scale(zoom/26,zoom/26*Math.cos((cities[city][1]-latitude)*rad))
      ctx.translate(-600,-600)
      ctx.fillStyle='#335875';ctx.fill(urban,'evenodd')
      ctx.lineJoin='round';ctx.lineCap='round'
      for(const [path,color,width] of [[roads,'#83a5bdad',1.85],[rivers,'#56b6e4',3.5],[coast,'#8fd8fb',4]]){
        ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(path)
      }
      ctx.restore()
    }
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      ctx.beginPath()
      let pen=false
      for(let step=0;step<=300;step++){
        const f=step/300,p=a.map((v,j)=>v*(1-f)+b[j]*f),len=Math.hypot(...p)
        const [x,y,z]=project(p.map(v=>v/len))
        if(z>0){if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
        pen=z>0
      }
      ctx.strokeStyle=i<=city?'#ffd287cc':'#ffd28772';ctx.lineWidth=zoom>1?4:2;ctx.stroke()
    }
    points.forEach((p,i)=>{
      const [x,y,z]=project(p)
      if(z<0)return
      const active=i===city
      ctx.beginPath();ctx.arc(x,y,active?32:12,0,PI*2);ctx.strokeStyle='#ffce79';ctx.lineWidth=zoom>1?4:2;ctx.stroke()
      ctx.beginPath();ctx.arc(x,y,active?14:5,0,PI*2);ctx.fillStyle='#ffdc91'
      ctx.shadowColor='#ffab31';ctx.shadowBlur=18;ctx.fill();ctx.shadowBlur=0
    })
    ctx.restore()
  }
  return {draw,get slow(){return engine?.slow},dispose(){disposed=true;engine?.dispose?.();canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restore)}}
}
