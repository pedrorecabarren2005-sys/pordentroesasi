// Motor 3D con acabado de dibujo: luz en escalones, sombras de color con borde duro y contorno de tinta.
// Uso: const E=Tres(THREE); E.add(malla) ; E.mat('#e8372c') ; E.frame(cam) -> canvas 1080x1920
window.Tres=(T,{W=1080,H=1920,SS=1.4,sombra='#3b3f8f',tinta='#1d1826',hq=1}={})=>{
 const w=Math.round(W*SS),h=Math.round(H*SS),cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const R=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;R.localClippingEnabled=true;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,200);
 const amb=new T.AmbientLight(sombra,2.6),sol=new T.DirectionalLight('#fff3dc',2.7);amb.color.lerp(new T.Color('#fff'),.42);
 sol.position.set(-6,12,8);sol.castShadow=true;sol.shadow.mapSize.set(3072,3072);const k=sol.shadow.camera;k.left=k.bottom=-9;k.right=k.top=9;k.near=.5;k.far=50;sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;S.add(amb,sol,sol.target);
 const ramp=new T.DataTexture(new Uint8Array([0,150,255,255]),4,1,T.RedFormat);ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
 let id=1;const M=[];
 const mat=(color,o={})=>{const m=new T.MeshToonMaterial({color,gradientMap:ramp,...o});return m};
 // cada objeto lleva un id para que la tinta marque sus bordes; userData.sinTinta lo deja fuera
 const idm=new T.ShaderMaterial({clipping:true,side:T.DoubleSide,uniforms:{uid:{value:0}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec3 n;void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
n=normalMatrix*objectNormal;vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
uniform float uid;varying vec3 n;void main(){
#include <clipping_planes_fragment>
vec3 q=normalize(n);if(!gl_FrontFacing)q=-q;gl_FragColor=vec4(q*.5+.5,uid);}`});
 const f=T.HalfFloatType,rc=new T.WebGLRenderTarget(w,h,{type:f}),ri=new T.WebGLRenderTarget(w,h,{type:f,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(w,h)});
 const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',zf='float z(vec2 p){float q=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-q*(far-near));}';
 const px={value:new T.Vector2(1/w,1/h)},near={value:.1},far={value:200},tc={value:rc.texture},ti={value:ri.texture},td={value:ri.depthTexture},foco={value:14},campo={value:hq?1:0},HQ={value:hq?1:0};
 const w2=W>>1,h2=H>>1,w4=W>>2,h4=H>>2,rt=(a,b)=>new T.WebGLRenderTarget(a,b,{type:f,depthBuffer:false}),ra=rt(w2,h2),b1=rt(w4,h4),b2=rt(w4,h4);
 // oclusión: qué tan metido está cada punto entre lo que lo rodea
 const ao=new T.ShaderMaterial({uniforms:{i:ti,d:td,near,far,asp:{value:H/W},fo:{value:1}},vertexShader:vs,depthTest:false,depthWrite:false,fragmentShader:`varying vec2 u;uniform sampler2D i,d;uniform float near,far,asp,fo;${zf}
vec3 P(vec2 p){float q=z(p);return vec3((p.x*2.-1.)*fo/asp,(p.y*2.-1.)*fo,-1.)*q;}
void main(){vec4 a=texture2D(i,u);if(a.w<.5){gl_FragColor=vec4(1.);return;}vec3 p=P(u),n=normalize(a.xyz*2.-1.);float r=.62,s=r/(fo*-p.z)*.5,e=0.;vec2 fr=mod(floor(gl_FragCoord.xy),4.);float j=mod(fr.x*7.+fr.y*11.+fr.x*fr.y*3.,16.)/16.;
 for(int k=0;k<14;k++){float t=(float(k)+j)/14.,g=(float(k)+j)*2.39996;vec2 q=u+vec2(cos(g)*asp,sin(g))*s*sqrt(t);vec3 v=P(q)-p;float l=length(v);if(texture2D(i,q).w>.5)e+=max(0.,dot(v/l,n)-.12)*smoothstep(r*1.5,r*.2,l);}
 gl_FragColor=vec4(1.-clamp(e/14.*2.5,0.,1.));}`});
 const lum=new T.ShaderMaterial({uniforms:{c:tc},vertexShader:vs,depthTest:false,depthWrite:false,fragmentShader:'varying vec2 u;uniform sampler2D c;void main(){vec3 q=texture2D(c,u).rgb;float l=max(q.r,max(q.g,q.b));gl_FragColor=vec4(q*smoothstep(1.35,1.9,l),1.);}'});
 const bl=new T.ShaderMaterial({uniforms:{c:{value:null},o:{value:new T.Vector2()}},vertexShader:vs,depthTest:false,depthWrite:false,fragmentShader:'varying vec2 u;uniform sampler2D c;uniform vec2 o;void main(){vec3 q=vec3(0.);float s=0.;for(int k=-6;k<=6;k++){float w=exp(-float(k*k)/14.);q+=texture2D(c,u+o*float(k)).rgb*w;s+=w;}gl_FragColor=vec4(q/s,1.);}'});
 const post=new T.ShaderMaterial({uniforms:{c:tc,i:ti,d:td,px,g:{value:SS*1.55},ink:{value:new T.Color(tinta)},near,far,oc:{value:ra.texture},bm:{value:b1.texture},p2:{value:new T.Vector2(1/w2,1/h2)},foco,campo,HQ,luz:{value:new T.Vector3()},som:{value:new T.Color(sombra)},res:{value:.55}},vertexShader:vs,fragmentShader:`varying vec2 u;uniform sampler2D c,i,d,oc,bm;uniform vec2 px,p2;uniform float g,near,far,foco,campo,HQ,res;uniform vec3 ink,luz,som;
${zf}
float borde(vec2 p,float gg){vec4 a=texture2D(i,p);float za=z(p),e=0.;
 for(int k=0;k<8;k++){float t=float(k)*.7854;vec2 o=vec2(cos(t),sin(t))*px*gg;vec4 b=texture2D(i,p+o);float zb=z(p+o);
  if(abs(floor(a.w)-floor(b.w))>.5)e+=1.;else if(a.w>.5){float q=dot(a.xyz*2.-1.,b.xyz*2.-1.);e+=smoothstep(.72,.35,q)*.8;e+=step(.05*za,abs(za-zb))*.8;}}
 return clamp(e/2.6,0.,1.);}
void main(){vec2 h=px*.5;float zc=z(u),le=campo*smoothstep(foco*1.25,foco*2.6,zc);
 vec3 col=(texture2D(c,u+h*vec2(-1,-1)).rgb+texture2D(c,u+h*vec2(1,-1)).rgb+texture2D(c,u+h*vec2(-1,1)).rgb+texture2D(c,u+h*vec2(1,1)).rgb)*.25;
 float gg=g*mix(1.,.62,le)*clamp(foco*.95/zc,.85,1.55);float e=(borde(u+h*vec2(-1,-1),gg)+borde(u+h*vec2(1,1),gg)+borde(u+h*vec2(1,-1),gg)+borde(u+h*vec2(-1,1),gg))*.25;
 if(HQ>.5){
  if(le>.02){vec3 q=col;float s=1.;for(int k=0;k<18;k++){float a=float(k)*2.39996;vec2 o=u+vec2(cos(a),sin(a))*px*sqrt((float(k)+.5)/18.)*13.*le;if(z(o)>foco*1.3){q+=texture2D(c,o).rgb;s+=1.;}}col=q/s;e*=1.-.72*le;}
  float o=0.;for(int x=0;x<4;x++)for(int y=0;y<4;y++)o+=texture2D(oc,u+(vec2(x,y)-1.5)*p2).r;o/=16.;
  vec4 a=texture2D(i,u);if(a.w>.5){col*=mix(som*.9+.12,vec3(1.),mix(o,1.,le*.6));vec3 n=normalize(a.xyz*2.-1.);float r=smoothstep(.62,.74,1.-n.z)*smoothstep(.05,.4,dot(n,luz));col+=(1.-col*.5)*vec3(1.,.93,.78)*r*.42*(1.-le);
   if(fract(a.w)>.15){vec3 hv=normalize(luz+vec3(0.,0.,1.));float s=dot(n,hv);col=mix(col,vec3(1.),smoothstep(.965,.975,s)*.8);col+=.14*smoothstep(.86,.88,s);}}
 }
 col=mix(col,ink,e);
 if(HQ>.5){col+=texture2D(bm,u).rgb*res;float l=dot(col,vec3(.3,.59,.11));col=mix(vec3(l),col,1.16);float so=1.-smoothstep(.0,.42,l),lu=smoothstep(.35,1.,l);col+=so*vec3(-.004,-.006,.028);col*=mix(vec3(1.),vec3(1.035,1.005,.955),lu);col=mix(col,vec3(.62,.80,.95),.16*smoothstep(foco*2.2,foco*7.,zc)*step(.5,texture2D(i,u).w)*step(.35,l));vec2 v=u-.5;col*=1.-dot(v,v)*.26;}
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,depthTest:false,depthWrite:false});
 const qs=new T.Scene(),qc=new T.Camera();const qm=new T.Mesh(new T.PlaneGeometry(2,2),post);qs.add(qm);const pase=(m,o)=>{qm.material=m;R.setRenderTarget(o);R.render(qs,qc)};
 const frame=()=>{post.uniforms.near.value=cam.near;post.uniforms.far.value=cam.far;R.setRenderTarget(rc);R.render(S,cam);
  const L=[];S.traverse(o=>{if(o.isMesh){if(!o.userData.id)o.userData.id=id++;L.push([o,o.material,o.visible]);if(o.userData.sinTinta||o.material.transparent&&!o.userData.tinta)o.visible=o.userData.cont?true:false;const q=(o.userData.im||=idm.clone());q.uniforms.uid.value=o.userData.id+(o.userData.brillo||(L[L.length-1][1].userData.brillo)?.3:0);q.clippingPlanes=o.userData.clipTinta||o.material.clippingPlanes||null;o.material=q}});
  const bg=S.background;S.background=null;R.shadowMap.enabled=false;R.setClearColor(0,0);R.setRenderTarget(ri);R.clear();R.render(S,cam);R.shadowMap.enabled=true;S.background=bg;L.forEach(([o,m,v])=>{o.material=m;o.visible=v});if(hq){ao.uniforms.fo.value=Math.tan(cam.fov*Math.PI/360);pase(ao,ra);pase(lum,b1);for(const e of[1,2.4]){bl.uniforms.c.value=b1.texture;bl.uniforms.o.value.set(e/w4,0);pase(bl,b2);bl.uniforms.c.value=b2.texture;bl.uniforms.o.value.set(0,e/h4);pase(bl,b1)}post.uniforms.luz.value.copy(sol.position).sub(sol.target.position).normalize().transformDirection(cam.matrixWorldInverse)}pase(post,null);return cv};
 // ayudas de modelado
 const m=(geo,color,o={})=>{const q=new T.Mesh(geo,color.isMaterial?color:mat(color,o));q.castShadow=q.receiveShadow=true;return q};
 const caja=(x,y,z,col,r=.06)=>{const s=new T.Shape(),a=x/2-r,b=y/2-r;s.moveTo(-a,-b-r);s.lineTo(a,-b-r);s.quadraticCurveTo(a+r,-b-r,a+r,-b);s.lineTo(a+r,b);s.quadraticCurveTo(a+r,b+r,a,b+r);s.lineTo(-a,b+r);s.quadraticCurveTo(-a-r,b+r,-a-r,b);s.lineTo(-a-r,-b);s.quadraticCurveTo(-a-r,-b-r,-a,-b-r);const g=new T.ExtrudeGeometry(s,{depth:z-r,bevelEnabled:true,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:2,curveSegments:6});g.translate(0,0,-(z-r)/2);return m(g,col)};
 const cil=(r,l,col,seg=56,o)=>m(new T.CylinderGeometry(r,r,l,seg),col,o);
 const torno=(pts,col,seg=72,o)=>m(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),seg),col,o);
 const tubo=(pts,r,col)=>m(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),80,r,14),col);
 const textura=(tw,th,f)=>{const k=document.createElement('canvas');k.width=tw;k.height=th;f(k.getContext('2d'),tw,th);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 return{T,R,S,cam,sol,amb,mat,m,caja,cil,torno,tubo,textura,frame,cv,foco,post}};
