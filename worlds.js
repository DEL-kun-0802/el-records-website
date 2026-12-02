import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneSkeleton } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/utils/SkeletonUtils.js";

const descriptions = {
  succubus:["INTOXICATION","The Emerald Temptation","A dangerous beauty waits on an elevated gothic throne, framed by hypnotic emerald club lights. Her inviting, confident pose is a warning disguised as a welcome."],
  blueflame:["LICHT N SCHATTEN · ALT WORLD","The Blue Passage","A hooded wanderer disappears into the blue fire of an endless cathedral corridor."],
  redflame:["LICHT N SCHATTEN · VOCAL REALMS","The Red Vigil","A lone figure stands motionless in a chamber of red fire. The flames do not seem to burn the stone."],
  darkflame:["IN DARKNESS","Consumed","The darkness has become fire. A figure remains at its centre."],
  collapse:["CLOSED DREAMS","The Collapse","A broken digital city folds in on itself, its towers suspended over a widening fracture."],
  lover:["LOST LOVERS","Blinding Light","One figure reaches for the light while another is swallowed by it."],
  memory:["FRACTURED MEMORY","The Fracture","A solitary cross remains visible as the world around it breaks into pieces."],
  thunder:["MOTH TO A FLAME","The Storm","Lightning tears open the sky above a hooded figure crowned in supernatural fire."],
  club:["SOUL CITY","The Green Room","A subterranean club pulses with emerald light, heat and dangerous energy."],
  synth:["NIGHT WAVES","The Last Drive","An empty highway runs toward an enormous sun. A car waits at the edge of the light."],
  skulls:["INTOXICATION · SINGLE","The Almost-Kiss","Two skulls face one another in a fractured world: one emerald, one crimson."],
  mirror:["IMPERSONATION","The Other Face","A broken mirror waits in a room that has no visible exit."],
  road:["THE FINAL MESSAGE","The Cut","A deserted roadside is split open as if reality itself has been sliced apart."],
  eye:["THE SEVENTH EYE","The Watcher","A colossal red eye opens in the dark. It has already noticed you."],
  grave:["LOST GRAVE","The Departure","In a graveyard of leaning stones, the demons are walking away."],
  abyss:["ERA","The Fall","The Abyss opens beneath you. Far above, a crucifix still shines."],
  hope:["RAY OF HOPE","The Light","A single ray breaks through the darkness and reveals a waiting figure."],
  tower:["TOWER OF POWER","Above the City","A cathedral rises into a violent sky. A lone figure stands above the storm."]
};
const themes = {
  succubus:{fog:0x06170f,ground:0x080d0a,light:0x31d58a,accent:0x0b6b43},
  blueflame:{fog:0x06101d,ground:0x080e18,light:0x459bff,accent:0x153f79},
  redflame:{fog:0x1b050b,ground:0x10070a,light:0xff304f,accent:0x78172c},
  darkflame:{fog:0x100a1c,ground:0x09070f,light:0x9b69d9,accent:0x42205e},
  collapse:{fog:0x101827,ground:0x090d15,light:0x91b9ff,accent:0x42577d},
  lover:{fog:0x171522,ground:0x0b0a12,light:0xffe6a6,accent:0x9a6f85},
  memory:{fog:0x0b0d19,ground:0x080a10,light:0xf5e8d1,accent:0x53647d},
  thunder:{fog:0x090b17,ground:0x080910,light:0xb6c8ff,accent:0x4d5a89},
  club:{fog:0x07130f,ground:0x080d0b,light:0x28e6a2,accent:0x0b7050},
  synth:{fog:0x1d1024,ground:0x100c19,light:0xffa55c,accent:0x743b85},
  skulls:{fog:0x130a12,ground:0x09070c,light:0x55e6a0,accent:0xb32242},
  mirror:{fog:0x100c13,ground:0x09080c,light:0xd7d5e5,accent:0x6a536d},
  road:{fog:0x10131d,ground:0x090b12,light:0x8eb7ff,accent:0x394d70},
  eye:{fog:0x170408,ground:0x090407,light:0xff173b,accent:0x6f0922},
  grave:{fog:0x11131b,ground:0x08090e,light:0x9aa6c5,accent:0x48516a},
  abyss:{fog:0x090b15,ground:0x05060a,light:0xffe5bd,accent:0x71624c},
  hope:{fog:0x11101b,ground:0x080910,light:0xffedc4,accent:0x8f8068},
  tower:{fog:0x10131c,ground:0x08090e,light:0xa9bfff,accent:0x303c5e}
};
const modal=document.getElementById("worldExperience"),canvas=document.getElementById("worldCanvas"),loaderEl=document.getElementById("worldLoader");
let renderer,scene,camera,clock,raf,activeKey=null,worldSession=0,dragging=false,lastX=0,lastY=0,yaw=0,pitch=0,zoom=0;
const characterMixers=[];
let cameraHomeZ=15,cameraHomeY=3.4,cameraTargetY=2,activeCharacter=null,activeCard=null,exploreStartedAt=null,activeVehicle=null;
const animatedObjects=[];
const assetCache=new Map();
function loadSceneAsset(url,onLoad,onError){
  const session=worldSession;
  let task=assetCache.get(url);
  if(!task){task=new Promise((resolve,reject)=>loader.load(url,gltf=>resolve(gltf),undefined,reject));assetCache.set(url,task)}
  task.then(gltf=>{if(session!==worldSession)return;onLoad(cloneSkeleton(gltf.scene),gltf.animations||[])}).catch(error=>{assetCache.delete(url);if(session===worldSession&&onError)onError(error)});
}
function loadRiggedCharacter(url,parent,{position=[0,0,0],scale=1,clips={idle:/^Sit idle/i,beckon:/^Wave$/i}}={},onReady){
  loadSceneAsset(url,(model,animations)=>{
    if(activeKey!=="succubus"||!parent||parent!==scene)return;
    model.position.set(...position);model.scale.setScalar(scale);model.traverse(node=>{if(node.isMesh){node.castShadow=true;node.receiveShadow=true}});parent.add(model);
    const mixer=new THREE.AnimationMixer(model),actions={};
    for(const [name,pattern] of Object.entries(clips)){const clip=animations.find(item=>pattern.test(item.name));if(clip)actions[name]=mixer.clipAction(clip)}
    const idle=actions.idle||null;
    if(idle)idle.reset().fadeIn(.25).play();
    const entry={mixer,actions,idle,active:"idle"};
    mixer.addEventListener("finished",event=>{if(event.action===actions.beckon&&idle){actions.beckon.fadeOut(.18);idle.reset().fadeIn(.18).play();entry.active="idle";canvas.dataset.characterActiveClip=idle.getClip().name}});
    characterMixers.push(entry);canvas.dataset.characterActiveClip=idle?.getClip().name||"";if(onReady)onReady(model,animations,actions);
  },()=>{});
}
function setCharacterAnimation(name){for(const entry of characterMixers){const next=entry.actions[name];if(!next||entry.active===name)continue;const previous=entry.actions[entry.active]||entry.idle;if(previous&&previous!==next)previous.fadeOut(.2);if(name==="beckon"){next.setLoop(THREE.LoopOnce,1);next.clampWhenFinished=true}next.reset().fadeIn(.2).play();entry.active=name;canvas.dataset.characterActiveClip=next.getClip().name}}

// Hybrid asset policy: imported GLBs only where the real environment fits the release.
const environmentAssets={
  succubus:{url:"https://cdn.3dassets.dev/assets/23058/v1/model.glb",z:28,y:2.3},
  grave:{url:"https://cdn.3dassets.dev/assets/23059/v1/model.glb",z:25,y:3.3},
  club:{url:"https://cdn.3dassets.dev/assets/34142/v1/model.glb",z:23,y:2.1},
  collapse:{url:"https://cdn.3dassets.dev/assets/29075/v1/model.glb",z:36,y:3.5},
  road:{url:"https://cdn.3dassets.dev/assets/32487/v1/model.glb",z:19,y:1.5},
  synth:{url:"https://cdn.3dassets.dev/assets/32487/v1/model.glb",z:19,y:1.5}
};
const loader=new GLTFLoader();
const quality=(()=>{const mobile=matchMedia("(max-width: 720px)").matches;return {mobile,pixelRatio:mobile?1.05:1.5,particles:mobile?28:64,keyLight:mobile?2.55:3.2,glow:mobile?25:32,fill:mobile?14:18,emerald:mobile?48:65,rim:mobile?25:35,spotlights:mobile?4:6,spotScale:mobile?.78:1,mist:mobile?2:4,exposure:mobile?1.08:1.15}})();
const mat=(color,roughness=.85,metalness=.05)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function addBox(parent,x,y,z,sx,sy,sz,material){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);parent.add(m);return m}
function addColumn(parent,x,z,h,material){const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.34,.48,h,12),material);shaft.position.set(x,h/2,z);parent.add(shaft);for(const y of [.18,h-.18]){const cap=new THREE.Mesh(new THREE.CylinderGeometry(.53,.53,.22,12),material);cap.position.set(x,y,z);parent.add(cap)}}
function addArch(parent,x,z,rise,material){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(x-.9,3.3,z),new THREE.Vector3(x-.78,4.15,z),new THREE.Vector3(x,4.8+rise,z),new THREE.Vector3(x+.78,4.15,z),new THREE.Vector3(x+.9,3.3,z)]);const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.12,8,false),material);parent.add(mesh)}
function addFlame(parent,x,z,color,scale=1){const group=new THREE.Group();group.position.set(x,.15,z);const core=new THREE.Mesh(new THREE.ConeGeometry(.25*scale,1.15*scale,7),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.72}));core.position.y=.55*scale;group.add(core);const inner=new THREE.Mesh(new THREE.ConeGeometry(.12*scale,.68*scale,7),new THREE.MeshBasicMaterial({color:0xffe4ad,transparent:true,opacity:.72}));inner.position.y=.42*scale;group.add(inner);group.userData={flamePulse:true,flamePhase:Math.random()*6};const flameLight=new THREE.PointLight(color,2.5*scale,5*scale);flameLight.position.y=.7*scale;group.add(flameLight);parent.add(group);return group}

function limbBetween(parent,a,b,radius,material){
  const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius*.82,radius,delta.length(),12),material);
  mesh.position.copy(start).add(end).multiplyScalar(.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
  parent.add(mesh);
  const joint=new THREE.Mesh(new THREE.SphereGeometry(radius,12,10),material);joint.position.copy(start);parent.add(joint);
  const endJoint=new THREE.Mesh(new THREE.SphereGeometry(radius*.88,12,10),material);endJoint.position.copy(end);parent.add(endJoint);
  return mesh;
}
function buildSuccubus(parent){
  const root=new THREE.Group();root.name="emerald-throne-character";root.position.set(0,0,-10);parent.add(root);
  const skin=new THREE.MeshStandardMaterial({color:0xc98d78,roughness:.68});
  const skinLight=new THREE.MeshStandardMaterial({color:0xe0aa91,roughness:.58});
  const hair=new THREE.MeshStandardMaterial({color:0x090b10,roughness:.3,metalness:.12});
  const hairSheen=new THREE.MeshStandardMaterial({color:0x17231f,roughness:.24,metalness:.25});
  const dress=new THREE.MeshStandardMaterial({color:0x090d0c,roughness:.34,metalness:.28});
  const jade=new THREE.MeshStandardMaterial({color:0x087b50,roughness:.28,metalness:.58,emissive:0x06351f,emissiveIntensity:.45});
  const gold=new THREE.MeshStandardMaterial({color:0xb18a4b,roughness:.3,metalness:.82});
  const eyeMat=new THREE.MeshStandardMaterial({color:0x45ffc0,emissive:0x13d985,emissiveIntensity:2.4,roughness:.16});
  const torso=new THREE.Group();torso.position.set(0,2.15,0);root.add(torso);torso.userData.succubusBreath=true;
  const bodice=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.9,8,16),dress);bodice.scale.set(1.08,1.05,.8);bodice.position.y=.35;torso.add(bodice);
  const neckline=new THREE.Mesh(new THREE.TorusGeometry(.38,.045,8,32),gold);neckline.position.set(0,.82,.05);neckline.rotation.x=Math.PI/2;torso.add(neckline);
  const collarGem=new THREE.Mesh(new THREE.OctahedronGeometry(.13,1),jade);collarGem.position.set(0,.72,.39);torso.add(collarGem);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.16,.19,.38,16),skin);neck.position.set(0,1.02,0);torso.add(neck);
  const headPivot=new THREE.Group();headPivot.position.set(0,1.28,0);torso.add(headPivot);headPivot.userData.succubusHead=true;
  const face=new THREE.Mesh(new THREE.SphereGeometry(.48,28,22),skinLight);face.scale.set(.82,1.13,.82);face.position.z=.04;headPivot.add(face);
  const jaw=new THREE.Mesh(new THREE.SphereGeometry(.34,20,16),skin);jaw.scale.set(.9,.55,.78);jaw.position.set(0,-.28,.08);headPivot.add(jaw);
  for(const side of [-1,1]){
    const eyeSocket=new THREE.Mesh(new THREE.SphereGeometry(.105,16,12),hair);eyeSocket.scale.set(1.28,.72,.48);eyeSocket.position.set(side*.19,.075,.425);headPivot.add(eyeSocket);
    const iris=new THREE.Mesh(new THREE.SphereGeometry(.064,16,12),eyeMat);iris.position.set(side*.19,.075,.47);headPivot.add(iris);iris.userData.succubusBlink=true;iris.userData.blinkPhase=side*.03;
    const brow=new THREE.Mesh(new THREE.CapsuleGeometry(.025,.16,4,8),hair);brow.position.set(side*.19,.205,.42);brow.rotation.z=side*-.12;headPivot.add(brow);
  }
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.065,12,10),skin);nose.scale.set(.65,1,.65);nose.position.set(0,-.055,.48);headPivot.add(nose);
  const lipMat=new THREE.MeshStandardMaterial({color:0x6f263b,roughness:.42});const lips=new THREE.Mesh(new THREE.TorusGeometry(.105,.022,6,24,Math.PI),lipMat);lips.position.set(0,-.19,.445);lips.rotation.z=Math.PI;headPivot.add(lips);const smileCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(-.14,-.185,.456),new THREE.Vector3(0,-.235,.478),new THREE.Vector3(.14,-.185,.456)]);const smile=new THREE.Mesh(new THREE.TubeGeometry(smileCurve,16,.018,7,false),new THREE.MeshStandardMaterial({color:0x87384a,roughness:.4}));smile.userData.succubusSmile=true;smile.position.z=.006;headPivot.add(smile);headPivot.rotation.y=-.32;
  const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.51,24,18,0,Math.PI*2,0,Math.PI*.62),hair);hairCap.scale.set(1.02,1.08,.98);hairCap.position.set(0,.19,-.035);headPivot.add(hairCap);
  const fringe=new THREE.Mesh(new THREE.SphereGeometry(.34,20,14),hair);fringe.scale.set(1.2,.38,.8);fringe.position.set(0,.31,.34);headPivot.add(fringe);
  const hairCurtains=[];
  for(const side of [-1,1]){
    const curtain=new THREE.Group();curtain.position.set(side*.37,.12,-.015);headPivot.add(curtain);curtain.userData.succubusHair=true;curtain.userData.hairSide=side;hairCurtains.push(curtain);
    const lock=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.95,6,10),hair);lock.scale.set(.72,1.3,.68);lock.position.set(side*.04,-.68,-.015);curtain.add(lock);
    const sheen=new THREE.Mesh(new THREE.CapsuleGeometry(.035,.8,4,8),hairSheen);sheen.position.set(-side*.07,-.68,.105);curtain.add(sheen);
  }
  const rearHair=new THREE.Mesh(new THREE.CapsuleGeometry(.38,1.15,8,12),hair);rearHair.scale.set(1.05,1.12,.72);rearHair.position.set(0,-.58,-.28);headPivot.add(rearHair);
  // Seated hips and a sculpted, split-front gown; legs remain covered only by elegant thigh-high boots.
  const hips=new THREE.Mesh(new THREE.SphereGeometry(.62,24,16),dress);hips.scale.set(1.05,.56,.88);hips.position.set(0,1.48,-.03);root.add(hips);
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(.76,.92,.72,32,1,true),dress);skirt.position.set(0,1.22,-.02);root.add(skirt);
  const waistBelt=new THREE.Mesh(new THREE.TorusGeometry(.52,.045,8,32),gold);waistBelt.position.set(0,1.78,0);waistBelt.rotation.x=Math.PI/2;root.add(waistBelt);
  const thighMat=dress,bootMat=new THREE.MeshStandardMaterial({color:0x101817,roughness:.3,metalness:.35});
  const legs=new THREE.Group();legs.userData.succubusLegReveal=true;legs.scale.x=.68;root.add(legs);
  for(const side of [-1,1]){
    const hipX=side*.38;
    limbBetween(legs,[hipX,1.5,.02],[side*.92,1.05,.78],.29,thighMat);
    limbBetween(legs,[side*.92,1.05,.78],[side*1.15,.48,1.45],.17,bootMat);
    const bootTop=new THREE.Mesh(new THREE.TorusGeometry(.19,.045,8,20),jade);bootTop.position.set(side*1.04,.72,1.13);bootTop.rotation.x=Math.PI/2;legs.add(bootTop);
    const shoe=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.42,5,10),bootMat);shoe.scale.set(.8,.55,1.25);shoe.position.set(side*1.18,.24,1.7);shoe.rotation.x=-.2;legs.add(shoe);
    const heel=new THREE.Mesh(new THREE.CylinderGeometry(.035,.055,.22,8),gold);heel.position.set(side*1.18,.12,1.56);legs.add(heel);
    // Arms rest along the throne arms, with relaxed hands.
    limbBetween(torso,[side*.43,.72,0],[side*.72,.2,.3],.14,skin);
    limbBetween(torso,[side*.72,.2,.3],[side*.95,-.28,.55],.105,skin);
    const handParent=side===1?new THREE.Group():torso;
    if(side===1){handParent.position.set(.95,-.28,.55);handParent.userData.succubusGesture=true;torso.add(handParent)}
    const glove=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.2,4,8),bootMat);
    glove.position.set(side===1?0:side*.96,side===1?-.1:-.38,side===1?.02:.57);glove.rotation.z=side*-.3;handParent.add(glove);
    for(let finger=0;finger<3;finger++){const f=new THREE.Mesh(new THREE.CapsuleGeometry(.025,.13,3,6),skin);f.position.set(side===1?side*(.91+finger*.045)-.95:side*(.91+finger*.045),side===1?-.24:-.52,side===1?.09+finger*.025:.64+finger*.025);f.rotation.z=side*.15;handParent.add(f)}
    const shoulder=new THREE.Mesh(new THREE.SphereGeometry(.19,14,12),dress);shoulder.position.set(side*.43,.7,0);torso.add(shoulder);
    const pauldron=new THREE.Mesh(new THREE.SphereGeometry(.2,14,12),jade);pauldron.scale.set(1,.48,.8);pauldron.position.set(side*.43,.83,.015);torso.add(pauldron);
  }
  const crown=new THREE.Group();crown.position.set(0,.56,-.03);headPivot.add(crown);
  for(let i=0;i<5;i++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.055,.28,8),gold);spike.position.set((i-2)*.17,.04,0);spike.rotation.z=(i-2)*-.13;crown.add(spike)}
  const crownGem=new THREE.Mesh(new THREE.OctahedronGeometry(.09,1),jade);crownGem.position.set(0,.12,.03);crown.add(crownGem);
  root.userData.succubusCharacter=true;
  return root;
}
function buildHall(key,t){const group=new THREE.Group(),stone=mat(0x171b1a),trim=mat(t.accent,.65,.28),floor=mat(t.ground,.5,.2);addBox(group,0,-.16,0,22,.3,34,floor);for(let z=-14;z<=14;z+=7){for(const x of [-8.4,8.4]){addColumn(group,x,z,6.8,stone);addArch(group,x,z,0,trim)}}addBox(group,0,6.9,-2,17,.25,28,stone);for(let z=-12;z<12;z+=4){addBox(group,0,5.6,z,13,.15,.18,trim)}for(const x of [-5.4,5.4])for(let z=-11;z<12;z+=5)addFlame(group,x,z,t.light,.85);
if(key==="succubus"){addBox(group,0,.24,-10,6,.48,4,trim);const throne=mat(0x101714,.42,.48),emerald=mat(0x1e8c5c,.32,.55);addBox(group,0,1.05,-10.55,2.8,.34,2.1,throne);addBox(group,0,2.75,-11.35,2.7,3.6,.42,throne);for(const x of [-1.18,1.18]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,3.9,12),emerald);post.position.set(x,2.55,-11.25);group.add(post);const finial=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),emerald);finial.position.set(x,4.55,-11.25);group.add(finial);addBox(group,x,.9,-9.65,.34,1.6,.34,throne)}const crest=new THREE.Mesh(new THREE.TorusGeometry(.72,.09,10,32),emerald);crest.position.set(0,4.25,-11.05);group.add(crest);const throneGlow=new THREE.PointLight(t.light,24,12);throneGlow.position.set(0,3.4,-10);group.add(throneGlow);const back=new THREE.PointLight(t.light,45,18);back.position.set(0,4,-11);group.add(back);for(let x of [-2.6,2.6]){const brazier=new THREE.Mesh(new THREE.CylinderGeometry(.34,.5,.8,10),trim);brazier.position.set(x,.45,-8);group.add(brazier);addFlame(group,x,-8,t.light,1.25)}}return group}
function buildGrave(key,t){const g=new THREE.Group(),stone=mat(0x343642),dark=mat(0x171923);addBox(g,0,-.2,0,32,.4,32,mat(t.ground));for(let i=0;i<28;i++){const x=(Math.random()-.5)*24,z=(Math.random()-.5)*24,h=1+Math.random()*1.5;const grave=new THREE.Mesh(new THREE.BoxGeometry(.85,h,.22),i%3?stone:dark);grave.position.set(x,h/2,z);grave.rotation.z=(Math.random()-.5)*.18;g.add(grave);const top=new THREE.Mesh(new THREE.SphereGeometry(.42,8,6),stone);top.scale.set(1,.65,.5);top.position.set(x,h,z);g.add(top)}for(let i=0;i<7;i++){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.35,5,7),dark);trunk.position.set((Math.random()-.5)*26,2.5,(Math.random()-.5)*24);g.add(trunk)}return g}
function buildRoad(key,t){const g=new THREE.Group();addBox(g,0,-.2,0,15,.4,42,mat(0x16151e));addBox(g,0,.02,0,5,.06,44,mat(0x171820));for(let z=-18;z<20;z+=4)addBox(g,0,.07,z,.12,.04,1.7,mat(0xf3b77e));const car=new THREE.Group();addBox(car,0,.65,0,2.3,.7,4,mat(0x151b2b,.35,.7));addBox(car,0,1.08,-.2,1.7,.55,2,mat(0x253246,.2,.6));for(const x of [-1,1])for(const z of [-1.25,1.25]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.22,12),mat(0x08090d));w.rotation.z=Math.PI/2;w.position.set(x,.35,z);car.add(w)}car.position.set(0,0,5);car.name="portal-vehicle";g.add(car);if(key==="synth"){const sun=new THREE.Mesh(new THREE.SphereGeometry(5,32,24),new THREE.MeshBasicMaterial({color:t.light}));sun.position.set(0,7,-24);g.add(sun)}return g}
function buildEye(t){const g=new THREE.Group(),sclera=new THREE.Mesh(new THREE.SphereGeometry(3.2,48,32),new THREE.MeshStandardMaterial({color:0xe6c6c8,roughness:.35}));sclera.scale.set(1.7,.65,.45);sclera.position.set(0,4,-8);g.add(sclera);const iris=new THREE.Mesh(new THREE.SphereGeometry(1.35,40,24),new THREE.MeshStandardMaterial({color:0xc10d31,emissive:0x4d0014,emissiveIntensity:1.2}));iris.scale.set(1,1,.2);iris.position.set(0,4,-7.45);g.add(iris);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.48,32,20),mat(0x080205));pupil.scale.z=.3;pupil.position.set(0,4,-7.2);g.add(pupil);return g}
function buildMirror(t){const g=new THREE.Group(),gold=mat(0x65513e,.35,.65),glass=new THREE.MeshStandardMaterial({color:0x151d28,metalness:.9,roughness:.12});addBox(g,0,2.6,-7,3.2,5.4,.3,gold);addBox(g,0,2.6,-6.78,2.65,4.8,.08,glass);for(let i=0;i<9;i++){const shard=new THREE.Mesh(new THREE.BoxGeometry(.04,Math.random()*2,.05),mat(0x9ca7b8,.1,.8));shard.position.set((Math.random()-.5)*2.3,1+Math.random()*3.4,-6.65);shard.rotation.z=(Math.random()-.5)*.8;g.add(shard)}return g}
function buildCross(t){const g=new THREE.Group(),gold=new THREE.MeshStandardMaterial({color:0xffe8bc,emissive:0xffc96d,emissiveIntensity:2});addBox(g,0,4,-9,.65,6,.55,gold);addBox(g,0,4.9,-9,3.4,.65,.55,gold);const light=new THREE.PointLight(0xffdfaa,50,25);light.position.set(0,4,-8);g.add(light);return g}
function buildTower(t){const g=new THREE.Group(),stone=mat(0x252a37);addBox(g,0,-.3,-8,12,.6,12,mat(0x141722));for(let x of [-3.5,0,3.5])for(let z of [-11,-7,-3]){const h=x===0&&z===-11?12:7;addBox(g,x,h/2-.1,z,2.2,h,2.2,stone);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.7,2.6,4),mat(0x10131d));roof.position.set(x,h+1,z);roof.rotation.y=Math.PI/4;g.add(roof)}return g}
function addSceneStory(parent,key,t){
 const glow=(color,intensity=18,range=22)=>new THREE.PointLight(color,intensity,range);
 if(key==="lover"){const silhouette=mat(0x17141e,.8,.1),halo=new THREE.Mesh(new THREE.SphereGeometry(2.4,24,20),new THREE.MeshBasicMaterial({color:0xfff0c7,transparent:true,opacity:.16}));halo.position.set(3.4,4,-12);halo.userData={float:true,baseY:4,speed:.3,phase:.5};parent.add(halo);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,1.65,6,12),silhouette);body.position.set(3.4,1.7,-12);parent.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.48,16,12),silhouette);head.position.set(3.4,3,-12);parent.add(head);const beam=new THREE.SpotLight(0xffedc2,125,48,Math.PI/5,.55,1);beam.position.set(-4,9,-5);beam.target.position.set(3,2,-12);parent.add(beam,beam.target);const flare=glow(0xffedc2,48,20);flare.position.set(3,4,-12);parent.add(flare)}
 if(key==="grave"){const figureMat=mat(0x090a10,.95,.02);for(let i=0;i<3;i++){const walker=new THREE.Group();walker.position.set((i-1)*2.1,0,-1-i*1.5);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.24,.95,5,8),figureMat);body.position.y=1.05;walker.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),figureMat);head.position.y=1.82;walker.add(head);walker.userData={walkAway:true,baseZ:walker.position.z,speed:.28+i*.08};parent.add(walker)}}
 if(key==="skulls"){for(let i=0;i<2;i++){const c=i?0x18d88d:0xd72a51,material=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.22,roughness:.45});const skull=new THREE.Mesh(new THREE.SphereGeometry(1.12,24,18),material);skull.scale.set(.9,1,.82);skull.position.set(i?1.05:-1.05,3.1,-9);skull.rotation.z=i?-.13:.13;skull.userData={float:true,baseY:3.1,speed:.42,phase:i*1.4,spin:i?-.035:.035};parent.add(skull);const jaw=new THREE.Mesh(new THREE.SphereGeometry(.72,16,12),material);jaw.scale.set(1,.38,.75);jaw.position.set(i?1.05:-1.05,2.35,-8.9);parent.add(jaw);for(let eye=0;eye<2;eye++){const socket=new THREE.Mesh(new THREE.SphereGeometry(.19,10,8),mat(0x050507));socket.position.set((i?1.05:-1.05)+(eye?.34:-.34),3.25,-8.22);parent.add(socket)}}const meeting=glow(0x42e5aa,34,15);meeting.position.set(0,3,-8);parent.add(meeting)}
 if(key==="memory"){const shardMat=new THREE.MeshStandardMaterial({color:0x7488a8,metalness:.65,roughness:.25,transparent:true,opacity:.78});for(let i=0;i<24;i++){const shard=new THREE.Mesh(new THREE.TetrahedronGeometry(.35+Math.random()*.75),shardMat),a=i/24*Math.PI*2;shard.position.set(Math.cos(a)*(4+Math.random()*3),1+Math.random()*7,-9+Math.sin(a)*4);shard.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);shard.userData={float:true,baseY:shard.position.y,speed:.25+Math.random()*.4,phase:Math.random()*6,spin:(Math.random()-.5)*.35};parent.add(shard)}}
 if(key==="club"){for(let i=0;i<8;i++){const beam=new THREE.Mesh(new THREE.CylinderGeometry(.035,.18,17,8,1,true),new THREE.MeshBasicMaterial({color:i%2?0x19e6a4:0xff2768,transparent:true,opacity:.2,side:THREE.DoubleSide}));beam.position.set((i-3.5)*1.6,6,-9);beam.rotation.z=(i-3.5)*.16;beam.userData={float:true,baseY:6,speed:.6,phase:i};parent.add(beam)}for(let i=0;i<5;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.2+i*.8,.025,6,48),new THREE.MeshBasicMaterial({color:i%2?0x1ce9a5:0xd9275b,transparent:true,opacity:.5}));ring.position.set(0,.12+i*.04,-9);ring.rotation.x=Math.PI/2;ring.userData.spin=.12+i*.035;parent.add(ring)}}
 if(key==="synth"){const sun=new THREE.Mesh(new THREE.SphereGeometry(6.5,36,24),new THREE.MeshBasicMaterial({color:0xff9854}));sun.position.set(0,9,-28);parent.add(sun);for(let i=0;i<7;i++){const stripe=new THREE.Mesh(new THREE.BoxGeometry(10,.11,.16),new THREE.MeshBasicMaterial({color:0x281328}));stripe.position.set(0,9-i*.72,-21);stripe.userData.pulse=true;stripe.userData.phase=i*.4;parent.add(stripe)}const roadGlow=glow(0xff8d50,45,50);roadGlow.position.set(0,3,-23);parent.add(roadGlow)}
 if(key==="road"){const cutMat=new THREE.MeshBasicMaterial({color:0x9bc8ff,transparent:true,opacity:.72});for(let i=0;i<7;i++){const slash=new THREE.Mesh(new THREE.BoxGeometry(.045,8,.08),cutMat);slash.position.set((i-3)*1.1,3,-10);slash.rotation.z=-.42;slash.userData.pulse=true;slash.userData.phase=i*.5;parent.add(slash)}const split=glow(0x6aaeff,30,25);split.position.set(0,3,-10);parent.add(split)}
 if(key==="abyss"){const ringMat=new THREE.MeshBasicMaterial({color:0x8c785d,wireframe:true,transparent:true,opacity:.55});for(let i=0;i<5;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(3+i*1.5,.06,8,64),ringMat);ring.position.set(0,-1-i*.7,-8);ring.rotation.x=Math.PI/2;ring.userData.spin=.08+i*.025;parent.add(ring)}const shaft=new THREE.SpotLight(0xffe7bc,110,70,Math.PI/8,.7,1);shaft.position.set(0,18,-8);shaft.target.position.set(0,2,-8);parent.add(shaft,shaft.target)}
 if(key==="hope"){const figureMat=mat(0x25202a,.9,.05),figure=new THREE.Mesh(new THREE.CapsuleGeometry(.42,1.5,6,12),figureMat);figure.position.set(1.8,1.5,-12);parent.add(figure);const head=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),figureMat);head.position.set(1.8,2.85,-12);parent.add(head);const ray=new THREE.SpotLight(0xffedc4,160,60,Math.PI/10,.45,1);ray.position.set(-2,22,-8);ray.target.position.set(1.8,1,-12);ray.userData={lightPulse:true,baseIntensity:160,phase:.7};parent.add(ray,ray.target)}
 if(key==="tower"){for(let i=0;i<3;i++){const arc=new THREE.Mesh(new THREE.TorusGeometry(5+i*2,.045,6,64),new THREE.MeshBasicMaterial({color:0x8ca9e8,transparent:true,opacity:.25}));arc.position.set(0,9+i*1.3,-8);arc.rotation.x=Math.PI/2;arc.userData.spin=.035+i*.018;parent.add(arc)}}
}
function buildGeneric(key,t){
 const g=new THREE.Group();
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(t.ground,.95,.02));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.22,-12);g.add(ground);
 const rock=(x,y,z,sx,sy,sz,c=0x303846)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1),mat(c,.9,.1));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(Math.random(),Math.random(),Math.random());g.add(m);return m};
 const tree=(x,z,h,c=0x111720)=>{const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.1,.22,h*.48,7),mat(0x17171b));trunk.position.set(x,h*.24,z);g.add(trunk);for(let n=0;n<3;n++){const crown=new THREE.Mesh(new THREE.ConeGeometry(1.15-n*.2,h*.32,7),mat(c));crown.position.set(x,h*.42+n*h*.18,z);g.add(crown)}};
 const glow=(x,y,z,r,c=t.light)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.72}));m.position.set(x,y,z);g.add(m);return m};
 if(key==="blueflame"){
  // Frozen alien wilderness: ice spires, glaciers and aurora ribbons.
  for(let i=0;i<15;i++){const x=(i-7)*2,z=-7-(i%4)*5,h=4+Math.random()*5,m=new THREE.Mesh(new THREE.ConeGeometry(.7+Math.random()*.6,h,5),mat(i%2?0x17425b:0x9bcbdc,.22,.5));m.position.set(x,h/2,z);m.rotation.z=(Math.random()-.5)*.2;g.add(m)}
  for(let i=0;i<6;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(7+i*1.2,.04,5,80),new THREE.MeshBasicMaterial({color:0x329fff,transparent:true,opacity:.4}));r.position.set(0,8+i*.4,-18);r.rotation.x=1.05;g.add(r)}for(const x of [-7,7])for(const z of [-5,-12,-19])addFlame(g,x,z,0x319dff,1.35);
 }else if(key==="redflame"){
  // Performance theatre: stage, velvet drapes, lighting truss and theatrical spots.
  const velvet=mat(0x65152c,.95,.02);addBox(g,0,.12,-9,18,.45,9,mat(0x241018,.5,.4));addBox(g,0,7,-14,22,.3,.35,mat(0x35313a));
  for(let x=-9;x<=9;x+=3)addBox(g,x,3.8,-13,1.1,7.5,.4,velvet);
  for(const x of [-6,0,6]){const l=new THREE.SpotLight(0xff3155,95,36,Math.PI/8,.5,1);l.position.set(x,10,-5);l.target.position.set(x*.3,0,-10);g.add(l,l.target)}
 }else if(key==="darkflame"){
  // Charred forest with ember ground and scattered flames.
  for(let i=0;i<30;i++){const x=(Math.random()-.5)*34,z=-3-Math.random()*29,h=4+Math.random()*5;tree(x,z,h,0x100b12);if(i%2===0)addFlame(g,x,z,0xc12b43,.7+Math.random())}
  for(let i=0;i<30;i++)glow((Math.random()-.5)*24,.1+Math.random(),-Math.random()*25,.035,0xff6035);
 }else if(key==="lover"){
  // Open-air rose garden with reflecting pool and sculptural garden arches.
  const water=new THREE.Mesh(new THREE.PlaneGeometry(18,28),new THREE.MeshPhysicalMaterial({color:0x1b3543,metalness:.7,roughness:.12,clearcoat:1}));water.rotation.x=-Math.PI/2;water.position.set(0,-.12,-12);g.add(water);
  for(const side of [-1,1])for(let i=0;i<9;i++){const x=side*5.4,z=-2-i*3,stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,1.5,6),mat(0x31533b));stem.position.set(x,.7,z);g.add(stem);const rose=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),mat(i%2?0xb51f51:0xd6a0ae));rose.position.set(x,1.5,z);g.add(rose)}
  for(let i=0;i<5;i++){const arch=new THREE.Mesh(new THREE.TorusGeometry(3.1,.1,8,48,Math.PI),mat(0x92776e,.55,.4));arch.position.set((i-2)*4,3,-12-i*2);arch.rotation.z=Math.PI;g.add(arch)}glow(0,10,-26,2.5,0xffe7c4);
 }else if(key==="memory"){
  // Abandoned memory archive: vitrines, plinths and floating glass artefacts.
  const wall=mat(0x202b3b,.5,.35);addBox(g,0,4,-23,34,9,.6,wall);addBox(g,-16,3,-12,.6,7,23,wall);addBox(g,16,3,-12,.6,7,23,wall);
  for(let i=0;i<9;i++){const x=(i-4)*3.4,z=-7-(i%3)*5;addBox(g,x,.65,z,1.4,1.3,1.4,mat(0x65798c,.3,.6));const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.55),new THREE.MeshPhysicalMaterial({color:0xb7d5e7,metalness:.65,roughness:.08,transparent:true,opacity:.7}));crystal.position.set(x,2,z);crystal.userData={float:true,baseY:2,speed:.35,phase:i};g.add(crystal)}
  for(let i=0;i<14;i++)rock((Math.random()-.5)*20,2+Math.random()*5,-5-Math.random()*20,.08,.7,.08,0x91a9c1);
 }else if(key==="thunder"){
  // Exposed mountain ridge under a violent storm; no buildings or arches.
  for(let i=0;i<13;i++){const x=(i-6)*3.6,h=6+Math.random()*10,m=new THREE.Mesh(new THREE.ConeGeometry(2.5,h,5),mat(i%2?0x182033:0x30394c));m.position.set(x,h*.38,-18-Math.random()*10);g.add(m)}
  const cloud=new THREE.Mesh(new THREE.SphereGeometry(11,24,14),new THREE.MeshBasicMaterial({color:0x111a2d,transparent:true,opacity:.55}));cloud.scale.set(1.8,.35,1);cloud.position.set(0,12,-20);g.add(cloud);for(let i=0;i<6;i++){const bolt=new THREE.Mesh(new THREE.CylinderGeometry(.035,.09,12,5),new THREE.MeshBasicMaterial({color:0xd5e4ff}));bolt.position.set((i-2.5)*5,10,-10-i%3*3);bolt.rotation.z=(Math.random()-.5)*.4;g.add(bolt)}const flash=new THREE.PointLight(0xd7e5ff,65,44);flash.position.set(0,15,-14);flash.userData={lightning:true,baseIntensity:65,phase:Math.random()*6};g.add(flash);
 }else if(key==="abyss"){
  // Vertical void with descending rings and drifting rock shelves.
  for(let i=0;i<20;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(3+i*.48,.035,5,64),new THREE.MeshBasicMaterial({color:i%3?0x625b51:0xf4dfb6,transparent:true,opacity:.38}));ring.position.set(0,7-i*.65,-10-i*.4);ring.rotation.x=Math.PI/2;ring.userData.spin=.012+i*.002;g.add(ring)}
  for(let i=0;i<20;i++){const a=i*2.4,r=5+Math.random()*7;rock(Math.cos(a)*r,Math.sin(a)*r*.55,-8-Math.random()*20,.6+Math.random(),.4+Math.random(),.7+Math.random(),0x292a35)}
 }else if(key==="hope"){
  // Dawn landscape with rolling hills, waterline and a warm horizon.
  for(let i=0;i<9;i++){const hill=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat(i%2?0x384238:0x514b42));hill.scale.set(7,1.8,4);hill.position.set((i-4)*5,-.6,-18-(i%3)*5);g.add(hill)}
  glow(0,12,-28,4,0xffe4a8);for(let i=0;i<45;i++){const p=glow((Math.random()-.5)*24,Math.random()*9,-Math.random()*27,.035,0xffe7b5);p.userData={float:true,baseY:p.position.y,speed:.2+Math.random()*.2,phase:i}}
 }else if(key==="tower"){
  // Modern skyline rooftop: illuminated high-rises, antenna and open roof deck.
  for(let i=0;i<17;i++){const x=(i-8)*2.3,w=1.2+Math.random()*1.4,h=5+Math.random()*13;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,2+Math.random()*3),mat(i%2?0x171e2a:0x222b3a,.7,.25));b.position.set(x,h/2,-21-Math.random()*7);g.add(b);for(let y=2;y<h-1;y+=2){const win=new THREE.Mesh(new THREE.BoxGeometry(w*.65,.06,.04),new THREE.MeshBasicMaterial({color:0x8aa6ca,transparent:true,opacity:.45}));win.position.set(x,y,-19);g.add(win)}}
  addBox(g,0,.05,-7,28,.25,22,mat(0x171a22,.65,.35));const antenna=new THREE.Mesh(new THREE.CylinderGeometry(.035,.12,11,8),mat(t.accent));antenna.position.set(0,5,-12);g.add(antenna);glow(0,10,-12,.22,0x8ab9ff);
 }else if(key==="skulls"){
  for(let i=0;i<2;i++){const skull=new THREE.Mesh(new THREE.SphereGeometry(1.35,24,18),mat(i?0x146c48:0x8b1730));skull.scale.set(1,.9,.85);skull.position.set(i?1.5:-1.5,3,-8);g.add(skull);const jaw=new THREE.Mesh(new THREE.BoxGeometry(1.25,.35,.75),mat(i?0x146c48:0x8b1730));jaw.position.set(i?1.5:-1.5,2.1,-8);g.add(jaw)}
 }else if(key==="collapse"){
  for(let i=0;i<42;i++){const shard=new THREE.Mesh(new THREE.BoxGeometry(.5+Math.random()*2,.4+Math.random()*2,.4),mat(i%2?0x253653:0x141e30));shard.position.set((Math.random()-.5)*18,Math.random()*8-2,-Math.random()*22);shard.rotation.set(Math.random(),Math.random(),Math.random());shard.userData={float:true,baseY:shard.position.y,speed:.18+Math.random()*.35,phase:Math.random()*6,spin:(Math.random()-.5)*.45};g.add(shard)}
 }else if(key==="grave"){g.add(buildGrave(key,t))}
 else if(key==="club"){
  // Nightclub fallback: mirrored dance floor, DJ booth, speaker stacks and overhead light truss.
  const black=mat(0x080d12,.28,.58),metal=mat(0x26333b,.3,.75);addBox(g,0,.08,-9,22,.25,22,black);addBox(g,0,1.15,-16,9,2.1,1.1,metal);addBox(g,0,2.35,-16,7.5,.12,.85,mat(0x0d6548,.2,.65));
  for(const x of [-9,9])for(const y of [1.3,3.3]){const speaker=new THREE.Mesh(new THREE.BoxGeometry(1.6,2.4,1.1),black);speaker.position.set(x,y,-12);g.add(speaker);const cone=new THREE.Mesh(new THREE.CircleGeometry(.42,24),mat(0x14bd82,.25,.35));cone.position.set(x,y,-11.42);g.add(cone)}
  addBox(g,0,8,-13,22,.22,.22,metal);for(let i=0;i<7;i++){const beam=new THREE.Mesh(new THREE.CylinderGeometry(.035,.18,17,8,1,true),new THREE.MeshBasicMaterial({color:i%2?0x19e6a4:0xff2768,transparent:true,opacity:.22,side:THREE.DoubleSide}));beam.position.set((i-3)*2.7,5,-8);beam.rotation.z=(i-3)*.14;g.add(beam)}
  for(let i=0;i<5;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.2+i*.75,.035,6,56),new THREE.MeshBasicMaterial({color:i%2?0x1ce9a5:0xd9275b,transparent:true,opacity:.42}));ring.position.set(0,.25+i*.035,-8);ring.rotation.x=Math.PI/2;ring.userData.spin=.1+i*.02;g.add(ring)}
 }else if(key==="succubus"){g.add(buildHall(key,t))}
 else if(key==="synth"||key==="road"){g.add(buildRoad(key,t))}
 else if(key==="mirror"){g.add(buildMirror(t))}
 else if(key==="eye"){g.add(buildEye(t))}
 else{for(let i=0;i<12;i++)rock((Math.random()-.5)*24,Math.random()*2-1,-4-Math.random()*25,1+Math.random()*2,.5+Math.random(),1+Math.random()*2,0x222633)}
 if(key==="memory"||key==="abyss")g.add(buildCross(t));
 if(key==="tower"){for(let i=0;i<3;i++){const arc=new THREE.Mesh(new THREE.TorusGeometry(5+i*2,.045,6,64),new THREE.MeshBasicMaterial({color:0x8ca9e8,transparent:true,opacity:.25}));arc.position.set(0,9+i*1.3,-8);arc.rotation.x=Math.PI/2;arc.userData.spin=.035+i*.018;g.add(arc)}}
 if(key==="eye"){const ring=new THREE.Mesh(new THREE.TorusGeometry(3.7,.12,8,64),mat(t.accent));ring.position.set(0,4,-8);g.add(ring)}
 return g;
}
function init(){try{renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:"high-performance"})}catch(error){console.warn("WebGL is unavailable for this release world.",error);renderer=null;return false}renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,quality.pixelRatio));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=false;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=quality.exposure;scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(54,innerWidth/innerHeight,.1,150);camera.position.set(0,3.4,15);clock=new THREE.Clock();scene.add(new THREE.HemisphereLight(0xb7c4d8,0x09070a,1.1));return true}
function animate(){raf=requestAnimationFrame(animate);const delta=clock.getDelta(),t=clock.elapsedTime;for(const entry of characterMixers)entry.mixer.update(delta);const exploreProgress=exploreStartedAt===null?0:Math.min(1,Math.max(0,(t-exploreStartedAt)/.48)),exploreEase=exploreProgress*exploreProgress*(3-2*exploreProgress);if(scene){for(const o of animatedObjects){if(o.userData.float)o.position.y=o.userData.baseY+Math.sin(t*o.userData.speed+o.userData.phase)*.14;if(o.userData.flamePulse){const pulse=1+Math.sin(t*7+o.userData.flamePhase)*.11;o.scale.set(pulse,1+Math.sin(t*9+o.userData.flamePhase)*.16,pulse)}if(o.userData.clubLight){o.position.x=o.userData.baseX+Math.sin(t*o.userData.clubSpeed+o.userData.clubPhase)*o.userData.clubRange;o.position.z=o.userData.baseZ+Math.cos(t*o.userData.clubSpeed+o.userData.clubPhase)*o.userData.clubRange*.55;o.intensity=o.userData.clubPower*(.86+.14*Math.sin(t*2.1+o.userData.clubPhase))}if(o.userData.lightning){o.intensity=o.userData.baseIntensity*(Math.sin(t*13+o.userData.phase)>.88?1:.08)}if(o.userData.walkAway){o.position.z=o.userData.baseZ-((t*o.userData.speed)%18)}if(o.userData.succubusBreath){o.position.y=2.15+Math.sin(t*1.6)*.018}if(o.userData.succubusGesture){const ease=exploreEase;o.rotation.z=-.08-ease*.18+Math.sin(t*.85)*.045;o.rotation.x=Math.sin(t*.7)*.035}if(o.userData.succubusMist){o.position.x=o.userData.baseX+Math.sin(t*.22+o.userData.mistPhase)*.65;o.material.opacity=.035+.025*(.5+.5*Math.sin(t*.65+o.userData.mistPhase))}if(o.userData.spin){o.rotation.y+=o.userData.spin*.016}if(o.userData.pulse){const p=.94+.06*Math.sin(t*1.7+o.userData.phase);o.scale.x=p;o.scale.y=p}if(o.userData.lightPulse){o.intensity=o.userData.baseIntensity*(.84+.16*Math.sin(t*1.25+o.userData.phase))}if(o.userData.succubusHead){const ease=exploreEase;o.rotation.y=-.32*(1-ease)+Math.sin(t*.42)*.035;o.rotation.x=-.035*ease+Math.sin(t*.7)*.012;o.rotation.z=Math.sin(t*.7)*.018}if(o.userData.succubusSmile){const ease=exploreEase;o.scale.set(1+ease*.2,1+ease*.12,1)}if(o.userData.succubusHair){o.rotation.z=o.userData.hairSide*(.025+Math.sin(t*1.15+o.userData.hairSide)*.035)}if(o.userData.succubusBlink){const blink=Math.pow(Math.max(0,Math.sin(t*.8+o.userData.blinkPhase)),32);o.scale.y=1-blink*.88}if(o.userData.succubusLegReveal)o.scale.x=.68+.32*exploreEase}const orbit=yaw*.004,cinematicPush=-(activeKey==="succubus"?3.2:activeKey==="eye"?5:2.4)*exploreEase,radius=cameraHomeZ+zoom+cinematicPush;camera.position.x+=(Math.sin(orbit)*radius*.12+Math.sin(t*.12)*.22-camera.position.x)*.14;camera.position.y+=(cameraHomeY+pitch*.045-camera.position.y)*.12;camera.position.z+=(radius-(1-Math.cos(orbit))*radius*.12-camera.position.z)*.16;if(activeVehicle)activeVehicle.position.z=4-((t*1.25)%28);camera.lookAt(0,cameraTargetY,activeKey==="succubus"?-9:-4);renderer.render(scene,camera)}}
function openWorld(key,card){delete canvas.dataset.characterAsset;delete canvas.dataset.characterIdleClip;delete canvas.dataset.characterGreetingClip;delete canvas.dataset.characterActiveClip;worldSession++;characterMixers.length=0;activeKey=key;activeCard=card;exploreStartedAt=null;activeCharacter=null;activeVehicle=null;const d=descriptions[key]||["ALT WORLD","Unknown World","A new world is waiting."];document.getElementById("worldEyebrow").textContent=d[0];document.getElementById("worldHeading").textContent=d[1];document.getElementById("worldDescription").textContent=d[2];const spotify=card?.querySelector('.card-links a[href*="open.spotify.com/"]');document.getElementById("worldListen").href=spotify?.href||"https://open.spotify.com/artist/5to7";document.getElementById("worldExplore").textContent="EXPLORE THE WORLD";modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";loaderEl.classList.remove("is-hidden");loaderEl.textContent="ENTERING THE WORLD…";if(!renderer&&!init()){loaderEl.textContent="3D preview is unavailable in this browser. Please try a browser with WebGL support.";loaderEl.classList.remove("is-hidden");return}if(raf)cancelAnimationFrame(raf);scene=new THREE.Scene();const th=themes[key]||themes.succubus;scene.background=new THREE.Color(0x030405);scene.fog=new THREE.FogExp2(th.fog,.026);scene.add(new THREE.HemisphereLight(0xbac6dc,th.ground,1.15));const keyLight=new THREE.DirectionalLight(th.light,quality.keyLight);keyLight.position.set(-7,12,6);keyLight.castShadow=true;scene.add(keyLight);const glow=new THREE.PointLight(th.light,quality.glow,38);glow.position.set(0,6,-9);scene.add(glow);const fill=new THREE.PointLight(th.accent,quality.fill,30);fill.position.set(8,3,-4);scene.add(fill);
 // Add authored story elements regardless of whether the external environment model loads.
 addSceneStory(scene,key,th);
 const env=environmentAssets[key];
 if(env){
  cameraHomeZ=key==="succubus"?15:env.z;cameraHomeY=key==="succubus"?3.4:Math.max(3,env.y+1.4);cameraTargetY=key==="succubus"?2:env.y;
  const fallbackScene=buildGeneric(key==="succubus"?"club":key,th);scene.add(fallbackScene);activeVehicle=fallbackScene.getObjectByName("portal-vehicle")||null;
  if(key!=="succubus")loadSceneAsset(env.url,environment=>{
   if(activeKey!==key)return;
   scene.remove(fallbackScene);
   if(key==="road"||key==="synth"){environment.position.set(0,0,4);environment.scale.setScalar(1.25);environment.name="portal-vehicle";scene.add(environment);activeVehicle=environment}
   else{environment.position.set(0,0,-4);scene.add(environment)}
  },()=>{});
  if(key==="succubus"){
   const emerald=new THREE.PointLight(0x26e88a,quality.emerald,32);emerald.position.set(0,5,-8);scene.add(emerald);
   const rim=new THREE.PointLight(0x0b6b43,quality.rim,24);rim.position.set(7,3,-2);scene.add(rim);
   const throne=new THREE.Group(),black=mat(0x101714,.42,.48),jade=mat(0x1e8c5c,.32,.55);
   addBox(throne,0,1.05,-10.55,2.8,.34,2.1,black);addBox(throne,0,2.75,-11.35,2.7,3.6,.42,black);
   for(const x of [-1.18,1.18]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,3.9,12),jade);post.position.set(x,2.55,-11.25);throne.add(post);const finial=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),jade);finial.position.set(x,4.55,-11.25);throne.add(finial);addBox(throne,x,.9,-9.65,.34,1.6,.34,black)}
   const crest=new THREE.Mesh(new THREE.TorusGeometry(.72,.09,10,32),jade);crest.position.set(0,4.25,-11.05);throne.add(crest);scene.add(throne);activeCharacter=buildSuccubus(scene);loadRiggedCharacter(new URL("assets/characters/succubus.glb",document.baseURI).href,scene,{position:[0,0.48,-10],scale:1,clips:{idle:/^Sit idle/i,beckon:/^Wave$/i}},(model,animations,actions)=>{if(!actions.idle||!actions.beckon){model.parent?.remove(model);return}canvas.dataset.characterAsset="succubus";canvas.dataset.characterIdleClip=actions.idle.getClip().name;canvas.dataset.characterGreetingClip=actions.beckon.getClip().name;if(activeCharacter?.parent)activeCharacter.parent.remove(activeCharacter);activeCharacter=model});
   const throneGlow=new THREE.PointLight(th.light,24,12);throneGlow.position.set(0,3.4,-10);scene.add(throneGlow);
   for(let i=0;i<quality.spotlights;i++){const color=i%3===0?0xff285f:(i%2?0x22e69b:0x087a55),head=new THREE.SpotLight(color,(i%3===0?95:125)*quality.spotScale,38,Math.PI/8,.7,1.1);head.position.set(i%2?-9:9,7+(i%3),-3-i*1.4);head.target.position.set(0,2.2,-11);head.userData={clubLight:true,baseX:head.position.x,baseZ:head.position.z,clubSpeed:.28+i*.035,clubPhase:i*1.047,clubRange:4.2,clubPower:(i%3===0?95:125)*quality.spotScale};scene.add(head,head.target)}
   const floorGlow=new THREE.PointLight(0x14b879,52,24);floorGlow.position.set(0,.5,-7);scene.add(floorGlow);
   for(let i=0;i<quality.mist;i++){const mist=new THREE.Mesh(new THREE.CircleGeometry(2.8+i*.8,quality.mobile?32:48),new THREE.MeshBasicMaterial({color:0x0b8b59,transparent:true,opacity:.05,depthWrite:false,side:THREE.DoubleSide}));mist.rotation.x=-Math.PI/2;mist.position.set((i-1.5)*1.5,.08+i*.015,-8-i*1.8);mist.scale.set(1.5,.45,1);mist.userData={succubusMist:true,baseX:mist.position.x,mistPhase:i};scene.add(mist)}
  }

 if(["blueflame","redflame","darkflame"].includes(key)){for(const x of [-7,7])for(const z of [-5,-12,-19])addFlame(scene,x,z,th.light,1.5)}
 if(["blueflame","redflame","darkflame","thunder","tower"].includes(key))loadSceneAsset("https://cdn.3dassets.dev/assets/22970/v1/model.glb",figure=>{if(activeKey!==key)return;figure.position.set(0,0,-8);figure.scale.setScalar(key==="tower"?2.2:1.45);scene.add(figure)});

 if(key==="memory"||key==="abyss")scene.add(buildCross(th));
 if(key==="mirror")scene.add(buildMirror(th));if(key==="eye")scene.add(buildEye(th));
 if(key==="thunder"){for(let i=0;i<5;i++){const bolt=new THREE.Mesh(new THREE.CylinderGeometry(.035,.08,12,6),new THREE.MeshBasicMaterial({color:0xd5e4ff}));bolt.position.set((i-2)*6,12,-12-Math.random()*5);bolt.rotation.z=(Math.random()-.5)*.35;scene.add(bolt)}const flash=new THREE.PointLight(0xd7e5ff,80,45);flash.position.set(0,15,-14);flash.userData={lightning:true,baseIntensity:80,phase:Math.random()*6};scene.add(flash)}
 if(key==="collapse"){for(let i=0;i<42;i++){const debris=new THREE.Mesh(new THREE.BoxGeometry(.35+Math.random()*1.8,.25+Math.random()*1.3,.25+Math.random()*.8),mat(i%2?0x27364c:0x111a29));debris.position.set((Math.random()-.5)*24,Math.random()*8-1,-Math.random()*24);debris.rotation.set(Math.random(),Math.random(),Math.random());scene.add(debris)}}
 if(key==="hope"){const beam=new THREE.SpotLight(0xffe7b6,90,65,Math.PI/7,.45,1.2);beam.position.set(0,23,-5);beam.target.position.set(0,0,-5);scene.add(beam,beam.target)}
 if(key==="road"||key==="synth"){addBox(scene,0,-.18,-3,13,.3,42,mat(0x15171d,.9,.1));for(let z=-20;z<18;z+=4)addBox(scene,0,.0,z,.12,.04,1.7,mat(key==="synth"?0xffb36d:0xb4b8c4));if(key==="synth"){const sun=new THREE.Mesh(new THREE.SphereGeometry(7,40,24),new THREE.MeshBasicMaterial({color:0xff8a4b}));sun.position.set(0,10,-25);scene.add(sun);scene.fog.color.set(0x271022)}}
 }else{cameraHomeZ=15;cameraHomeY=3.4;cameraTargetY=2;scene.add(buildGeneric(key,th));loaderEl.classList.add("is-hidden")}
 const particleCount=quality.particles;for(let i=0;i<particleCount;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.025+Math.random()*.035,5,5),new THREE.MeshBasicMaterial({color:th.light,transparent:true,opacity:.55}));p.position.set((Math.random()-.5)*24,Math.random()*9-1,-Math.random()*30);p.userData={float:true,baseY:p.position.y,speed:.3+Math.random(),phase:Math.random()*6};scene.add(p)}camera.position.set(0,cameraHomeY,cameraHomeZ);yaw=0;pitch=0;zoom=0;animatedObjects.length=0;scene.traverse(o=>{if(o.userData.float||o.userData.flamePulse||o.userData.clubLight||o.userData.lightning||o.userData.walkAway||o.userData.succubusBreath||o.userData.succubusGesture||o.userData.succubusMist||o.userData.spin||o.userData.pulse||o.userData.lightPulse||o.userData.succubusHead||o.userData.succubusSmile||o.userData.succubusHair||o.userData.succubusBlink||o.userData.succubusLegReveal)animatedObjects.push(o)});loaderEl.classList.add("is-hidden");clock.start();animate()}
function closeWorld(){worldSession++;characterMixers.length=0;activeCard=null;exploreStartedAt=null;document.getElementById("worldMediaPanel")?.classList.remove("is-visible");modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(raf)cancelAnimationFrame(raf);raf=null;activeKey=null}
document.getElementById("worldClose").addEventListener("click",closeWorld);
function revealWorldMedia(){
 if(exploreStartedAt===null&&clock)exploreStartedAt=clock.getElapsedTime();
 setCharacterAnimation("beckon");
 const panel=document.getElementById("worldMediaPanel"),list=document.getElementById("worldMediaTracklist"),playerWrap=document.getElementById("worldMediaPlayer");
 if(!panel||!list||!playerWrap)return;
 list.replaceChildren();playerWrap.replaceChildren();
 const sourceList=activeCard?.querySelector(".track-list");
 if(sourceList)list.innerHTML=sourceList.innerHTML;
 else{const li=document.createElement("li");li.textContent="Tracklist details are available on the release page.";list.appendChild(li)}
 const sourcePlayer=activeCard?.querySelector("iframe.spotify-embed");
 let embedUrl=sourcePlayer?.dataset.src||sourcePlayer?.src;
 if(!embedUrl){const link=activeCard?.querySelector('.card-links a[href*="open.spotify.com/"]');const match=link?.href.match(/open\.spotify\.com\/(album|track)\/([A-Za-z0-9]+)/);if(match)embedUrl="https://open.spotify.com/embed/"+match[1]+"/"+match[2]+"?utm_source=generator&theme=0"}
 if(embedUrl){const frame=document.createElement("iframe");frame.src=embedUrl;frame.title="Spotify player";frame.loading="lazy";frame.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";frame.setAttribute("allowfullscreen","");frame.style.cssText="width:100%;height:152px;border:0;border-radius:12px";playerWrap.appendChild(frame)}
 else playerWrap.textContent="A Spotify preview is not available for this release.";
 panel.classList.add("is-visible");document.getElementById("worldExplore").textContent="WORLD DETAILS OPEN";
}
document.getElementById("worldExplore").addEventListener("click",revealWorldMedia);
document.getElementById("worldMediaClose").addEventListener("click",()=>document.getElementById("worldMediaPanel").classList.remove("is-visible"));
canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener("pointermove",e=>{if(!dragging)return;yaw+=(e.clientX-lastX)*.18;pitch=Math.max(-20,Math.min(20,pitch+(e.clientY-lastY)*.15));lastX=e.clientX;lastY=e.clientY});canvas.addEventListener("pointerup",()=>dragging=false);canvas.addEventListener("pointercancel",()=>dragging=false);canvas.addEventListener("wheel",e=>{zoom=Math.max(-8,Math.min(5,zoom+e.deltaY*.012))},{passive:true});
window.addEventListener("resize",()=>{if(renderer&&camera){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&activeKey)closeWorld()});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=null}else if(activeKey&&renderer){clock.start();animate()}});
const keyByTitle=[["intoxication album","succubus"],["licht n schatten alt world","blueflame"],["vocal realms","redflame"],["in darkness","darkflame"],["closed dreams","collapse"],["lost lovers","lover"],["fractured memory","memory"],["moth to a flame","thunder"],["soul city","club"],["night waves","synth"],["intoxication single","skulls"],["final message","road"],["seventh eye","eye"],["lost grave","grave"],["era single","abyss"],["ray of hope","hope"],["tower of power","tower"],["impersonation","mirror"]];
document.querySelectorAll(".release-card").forEach(card=>{const search=(card.dataset.search||"").toLowerCase(),match=keyByTitle.find(([term])=>search.includes(term));if(!match)return;const cover=card.querySelector(".cover-wrap");if(!cover)return;const control=document.createElement("div");control.className="world-open";const button=document.createElement("button");button.type="button";button.textContent="ENTER THIS WORLD ↗";button.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();openWorld(match[1],card)});control.appendChild(button);cover.appendChild(control);cover.addEventListener("click",e=>{if(e.target.closest("a,button"))return;openWorld(match[1],card)})});
