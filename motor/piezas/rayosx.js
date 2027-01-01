// RAYOS X: un barrido de luz recorre la carcasa y la deja de vidrio para ver lo de adentro. Sirve para cualquier máquina o auto.
// const RX=RayosX(E,grupo,{color:'#7fe0ff',eje:'y',fondo:.07}); RX.pon(k) con k 0 (normal) a 1 (toda transparente). Armar el grupo ANTES de crear RX, y moverlo ANTES de cada pon.
// eje 'y' baja desde arriba, '-y' sube, 'x' '-x' 'z' '-z' de lado. El grupo no debe incluir lo de adentro.
window.RayosX=(E,g,{color='#7fe0ff',eje='y',fondo=.07,grosor=.011}={})=>{const{T,S}=E,U={rxp:{value:new T.Vector4(0,1,0,-1e5)},rxc:{value:new T.Color(color)},rxf:{value:fondo}},plT=new T.Plane(),plA=new T.Plane(),n=new T.Vector3(eje.endsWith('x')?1:0,eje.endsWith('y')?1:0,eje.endsWith('z')?1:0).multiplyScalar(eje[0]==='-'?-1:1);
 const L=[],ya=new Map(),ar=new T.MeshBasicMaterial({color,transparent:true,opacity:.85,depthWrite:false,clippingPlanes:[plA]}),geo=new T.CylinderGeometry(1,1,1,5,1,true),A=[];
 const O=[];// letreros y vidrios: no se vuelven rayos X, se apagan cuando pasa el barrido
 g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;(o.userData.sinTinta||o.material.transparent||o.material.isMeshBasicMaterial?O:L).push(o)});
 for(const o of L){if(!ya.has(o.material)){const k=o.material.clone();k.userData={...o.material.userData};k.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 rxw;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nrxw=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='varying vec3 rxw;uniform vec4 rxp;uniform vec3 rxc;uniform float rxf;\n'+s.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
{float q=dot(rxp.xyz,rxw)+rxp.w;float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);if(q>0.)gl_FragColor=vec4(mix(rxc,vec3(1.),fr*.5),rxf+.5*fr);float ln=smoothstep(.07,0.,abs(q));gl_FragColor=mix(gl_FragColor,vec4(rxc*1.2+1.1,1.),ln);}`)};k.customProgramCacheKey=()=>'rayosx';ya.set(o.material,k)}
  o.material=ya.get(o.material);
  // aristas finas de luz: dibujan la forma cuando la cara ya no se ve
  const e=new T.EdgesGeometry(o.geometry,34).attributes.position,N=e.count/2;if(N&&N<2600){const I=new T.InstancedMesh(geo,ar,N),a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),M=new T.Matrix4(),s=new T.Vector3();for(let i=0;i<N;i++){a.fromBufferAttribute(e,i*2);b.fromBufferAttribute(e,i*2+1);d.subVectors(b,a);const l=d.length();q.setFromUnitVectors(up,d.divideScalar(l||1));M.compose(a.add(b).multiplyScalar(.5),q,s.set(grosor,l,grosor));I.setMatrixAt(i,M)}I.userData.sinTinta=1;I.frustumCulled=false;I.renderOrder=21;I.visible=false;o.add(I);A.push(I)}}
 const bx=new T.Box3(),c=new T.Vector3(),R={k:0};
 R.pon=k=>{R.k=k;const on=k>0;g.updateWorldMatrix(true,true);bx.makeEmpty();for(const o of L){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}
  let mn=1e9,mx=-1e9;for(let i=0;i<8;i++){c.set(i&1?bx.max.x:bx.min.x,i&2?bx.max.y:bx.min.y,i&4?bx.max.z:bx.min.z);const v=c.dot(n);mn=Math.min(mn,v);mx=Math.max(mx,v)}
  const h=k<=0?1e4:k>=1?-1e4:mx+.1-(mx-mn+.2)*k;U.rxp.value.set(n.x,n.y,n.z,-h);plT.normal.copy(n).negate();plT.constant=h;plA.normal.copy(n);plA.constant=-h;
  for(const o of L){o.material.transparent=on;o.renderOrder=on?20:0;o.castShadow=k<.45;o.userData.tinta=on?1:0;o.userData.clipTinta=on?[plT,...(o.material.clippingPlanes||[])]:null}for(const i of A)i.visible=on;for(const o of O)o.visible=!on||o.getWorldPosition(c).dot(n)<h};
 R.pon(0);return R};
