// Motor 3D con acabado de dibujo: luz en escalones, sombras de color con borde duro y contorno de tinta.
// Uso: const E=Tres(THREE); E.add(malla) ; E.mat('#e8372c') ; E.frame(cam) -> canvas 1080x1920
window.Tres=(T,{W=1080,H=1920,SS=1.4,sombra='#3b3f8f',tinta='#1d1826'}={})=>{
 const w=Math.round(W*SS),h=Math.round(H*SS),cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const R=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;R.localClippingEnabled=true;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,200);
 const amb=new T.AmbientLight(sombra,2.6),sol=new T.DirectionalLight('#fff3dc',2.7);amb.color.lerp(new T.Color('#fff'),.42);
 sol.position.set(-6,12,8);sol.castShadow=true;sol.shadow.mapSize.set(3072,3072);const k=sol.shadow.camera;k.left=k.bottom=-9;k.right=k.top=9;k.near=.5;k.far=50;sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;S.add(amb,sol,sol.target);
 const ramp=new T.DataTexture(new Uint8Array([0,150,255,255]),4,1,T.RedFormat);ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
 let id=1;const M=[];
 const mat=(color,o={})=>{const m=new T.MeshToonMaterial({color,gradientMap:ramp,...o});return m};
 // cada objeto lleva un id para que la tinta marque sus bordes; userData.sinTinta lo deja fuera
 const idm=new T.ShaderMaterial({clipping:true,side:T.DoubleSide,uniforms:{uid:{value:0}},vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n;void main(){n=normalMatrix*normal;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
uniform float uid;varying vec3 n;void main(){
#include <clipping_planes_fragment>
vec3 q=normalize(n);if(!gl_FrontFacing)q=-q;gl_FragColor=vec4(q*.5+.5,uid);}`});
 const f=T.HalfFloatType,rc=new T.WebGLRenderTarget(w,h,{type:f}),ri=new T.WebGLRenderTarget(w,h,{type:f,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(w,h)});
 const post=new T.ShaderMaterial({uniforms:{c:{value:rc.texture},i:{value:ri.texture},d:{value:ri.depthTexture},px:{value:new T.Vector2(1/w,1/h)},g:{value:SS*1.55},ink:{value:new T.Color(tinta)},near:{value:.1},far:{value:200}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D c,i,d;uniform vec2 px;uniform float g,near,far;uniform vec3 ink;
float z(vec2 p){float q=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-q*(far-near));}
float borde(vec2 p){vec4 a=texture2D(i,p);float za=z(p),e=0.;
 for(int k=0;k<8;k++){float t=float(k)*.7854;vec2 o=vec2(cos(t),sin(t))*px*g;vec4 b=texture2D(i,p+o);float zb=z(p+o);
  if(abs(a.w-b.w)>.5)e+=1.;else if(a.w>.5){float q=dot(a.xyz*2.-1.,b.xyz*2.-1.);e+=smoothstep(.72,.35,q)*.8;e+=step(.05*za,abs(za-zb))*.8;}}
 return clamp(e/2.6,0.,1.);}
void main(){vec2 h=px*.5;vec3 col=(texture2D(c,u+h*vec2(-1,-1)).rgb+texture2D(c,u+h*vec2(1,-1)).rgb+texture2D(c,u+h*vec2(-1,1)).rgb+texture2D(c,u+h*vec2(1,1)).rgb)*.25;
 float e=(borde(u+h*vec2(-1,-1))+borde(u+h*vec2(1,1))+borde(u+h*vec2(1,-1))+borde(u+h*vec2(-1,1)))*.25;
 col=mix(col,ink,e);gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,depthTest:false,depthWrite:false});
 const qs=new T.Scene(),qc=new T.Camera();qs.add(new T.Mesh(new T.PlaneGeometry(2,2),post));
 const frame=()=>{post.uniforms.near.value=cam.near;post.uniforms.far.value=cam.far;R.setRenderTarget(rc);R.render(S,cam);
  const L=[];S.traverse(o=>{if(o.isMesh){if(!o.userData.id)o.userData.id=id++;L.push([o,o.material,o.visible]);if(o.userData.sinTinta||o.material.transparent&&!o.userData.tinta)o.visible=o.userData.cont?true:false;const q=(o.userData.im||=idm.clone());q.uniforms.uid.value=o.userData.id;q.clippingPlanes=o.material.clippingPlanes||null;o.material=q}});
  const bg=S.background;S.background=null;R.shadowMap.enabled=false;R.setClearColor(0,0);R.setRenderTarget(ri);R.clear();R.render(S,cam);R.shadowMap.enabled=true;S.background=bg;L.forEach(([o,m,v])=>{o.material=m;o.visible=v});R.setRenderTarget(null);R.render(qs,qc);return cv};
 // ayudas de modelado
 const m=(geo,color,o={})=>{const q=new T.Mesh(geo,color.isMaterial?color:mat(color,o));q.castShadow=q.receiveShadow=true;return q};
 const caja=(x,y,z,col,r=.06)=>{const s=new T.Shape(),a=x/2-r,b=y/2-r;s.moveTo(-a,-b-r);s.lineTo(a,-b-r);s.quadraticCurveTo(a+r,-b-r,a+r,-b);s.lineTo(a+r,b);s.quadraticCurveTo(a+r,b+r,a,b+r);s.lineTo(-a,b+r);s.quadraticCurveTo(-a-r,b+r,-a-r,b);s.lineTo(-a-r,-b);s.quadraticCurveTo(-a-r,-b-r,-a,-b-r);const g=new T.ExtrudeGeometry(s,{depth:z-r,bevelEnabled:true,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:2,curveSegments:6});g.translate(0,0,-(z-r)/2);return m(g,col)};
 const cil=(r,l,col,seg=56,o)=>m(new T.CylinderGeometry(r,r,l,seg),col,o);
 const torno=(pts,col,seg=72,o)=>m(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),seg),col,o);
 const tubo=(pts,r,col)=>m(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),80,r,14),col);
 const textura=(tw,th,f)=>{const k=document.createElement('canvas');k.width=tw;k.height=th;f(k.getContext('2d'),tw,th);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 return{T,R,S,cam,sol,amb,mat,m,caja,cil,torno,tubo,textura,frame,cv}};
