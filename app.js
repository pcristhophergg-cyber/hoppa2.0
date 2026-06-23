const TYPES = ['A','B','D','C','B1','A1'];
const typeByDeptLine = {1:'A',2:'B',3:'D',4:'C',5:'B1',6:'A1'};
const days = ['LUN','MAR','MIÉ','JUE','VIE','SÁB'];
const slots = ['08:00 - 09:00','10:00 - 11:00','12:00 - 13:00','14:00 - 15:00','16:00 - 17:00'];

const state = {
  tab:'inicio',
  user:'Paul',
  selectedCell:null,
  profiles:{
    Paul:{role:'Jefe de Terreno', permissions:['Acceso total','Configura stock crítico','Visualiza alertas generales']},
    Cristóbal:{role:'Administrador de Obra', permissions:['Visualiza abastecimiento general','Prioriza compras','Recibe alertas críticas']},
    Gonzalo:{role:'Jefe de Terminaciones', permissions:['Visualiza solicitudes de terminaciones','Prioriza despachos','Recibe alertas críticas']},
    Luis:{role:'Jefe de Bodega', permissions:['Carga stock','Recepciona materiales','Recibe alertas críticas']},
    Luciano:{role:'Distribución', permissions:['Confirma despachos','Descuenta stock','Reagenda entregas']},
    Felipe:{role:'Oficina Técnica', permissions:['Revisa cubicaciones','Controla cantidades teóricas','Autoriza aumentos','Sube documentos y cubicaciones']},
    Constanza:{role:'Oficina Técnica', permissions:['Revisa cubicaciones','Controla cantidades teóricas','Autoriza aumentos','Sube planos y documentos']},
    José:{role:'Supervisor Tabiquería', permissions:['Programa llegada a departamentos','Solicita paquetes por viaje','Confirma recepción']},
    Nicol:{role:'Supervisora Terminaciones', permissions:['Programa llegada a departamentos','Solicita material por partida','Confirma recepción']},
    Paulina:{role:'Supervisora Terminaciones', permissions:['Programa llegada a departamentos','Solicita material por partida','Confirma recepción']}
  },
  requests:[],
  events:[
    {day:'MAR',slot:'16:00 - 17:00',type:'blocked',txt:'ASEO PROFUNDO'},
    {day:'JUE',slot:'16:00 - 17:00',type:'blocked',txt:'ASEO PROFUNDO'}
  ],
  alerts:[]
};

const materialData = {
  Paulina:[
    {partida:'Terminación gruesa / Rasgos', mat:'SIKA REP', unit:'UN', qty:{A:9,B:11,D:9,C:9,B1:11,A1:9}, min:60, stock:120},
    {partida:'Terminación gruesa / Rasgos', mat:'GROUTING 212', unit:'UN', qty:{A:1,B:2,D:1,C:2,B1:2,A1:1}, min:10, stock:25},
    {partida:'Terminación gruesa / Rasgos', mat:'INTRAPLAS', unit:'UN', qty:{A:3,B:4,D:3,C:2,B1:4,A1:3}, min:40, stock:80},
    {partida:'Terminación gruesa / Rasgos', mat:'MAQUILLAJE', unit:'UN', qty:{A:4,B:6,D:4,C:4,B1:6,A1:4}, min:40, stock:90}
  ],
  Nicol:[
    {partida:'Cerámico de muros', mat:'EVEREST MATE WHITE SOFT 30X60', unit:'M2', qty:{A:8,B:10,D:18,C:10,B1:10,A1:8}, min:120, stock:190},
    {partida:'Cerámico de muros', mat:'BREFRAGUE BLANCO', unit:'KG', qty:{A:5,B:6,D:9,C:6,B1:6,A1:5}, min:70, stock:100},
    {partida:'Cerámico de muros', mat:'BEKRON AC 25 KG', unit:'SAC', qty:{A:5,B:5,D:9,C:5,B1:5,A1:5}, min:40, stock:75},
    {partida:'Cerámico de muros', mat:'SEPARADORES CERAMICA 3MM', unit:'BOLSA', qty:{A:2,B:2,D:3,C:2,B1:2,A1:2}, min:40, stock:110},
    {partida:'Cerámico de muros', mat:'ESQUINERO PCV 10 MM', unit:'TIRA', qty:{A:1,B:1,D:0,C:0,B1:1,A1:1}, min:30, stock:38},
    {partida:'Cerámico de muros', mat:'EVEREST MATE WHITE SOFT 30X60', unit:'M2', qty:{A:3,B:4,D:6,C:3,B1:4,A1:3}, min:31, stock:190},
    {partida:'Cerámico de muros', mat:'ESQUINERO METALICO L', unit:'TIRA', qty:{A:2,B:2,D:4,C:2,B1:2,A1:2}, min:32, stock:55},
    {partida:'Cerámico de piso', mat:'YORK IVORY 15X60', unit:'M2', qty:{A:23,B:28,D:40,C:28,B1:28,A1:23}, min:180, stock:250},
    {partida:'Cerámico de piso', mat:'BREFAGUE GRIS', unit:'KG', qty:{A:9,B:15,D:22,C:15,B1:15,A1:9}, min:60, stock:110},
    {partida:'Cerámico de piso', mat:'BEKRON DA GRUESO', unit:'SAC', qty:{A:6,B:8,D:10,C:8,B1:8,A1:6}, min:120, stock:150},
    {partida:'Cerámico de piso', mat:'SEPARADORES CERAMICA 3MM', unit:'BOLSA', qty:{A:2,B:3,D:4,C:4,B1:4,A1:2}, min:40, stock:110},
    {partida:'Cerámico terraza', mat:'YORK IVORY 15X60', unit:'M2', qty:{A:2,B:3,D:2,C:2,B1:3,A1:2}, min:20, stock:250},
    {partida:'Cerámico terraza', mat:'BREFAGUE GRIS', unit:'KG', qty:{A:1,B:2,D:1,C:2,B1:2,A1:1}, min:5, stock:110},
    {partida:'Cerámico terraza', mat:'BEKRON DA GRUESO', unit:'SAC', qty:{A:1,B:2,D:1,C:1,B1:2,A1:1}, min:8, stock:150},
    {partida:'Cerámico terraza', mat:'SEPARADORES CERAMICA 3MM', unit:'BOLSA', qty:{A:1,B:2,D:1,C:1,B1:1,A1:1}, min:7, stock:110},
    {partida:'Cornisas', mat:'CORNISAS', unit:'TIRA', qty:{A:8,B:9,D:20,C:14,B1:9,A1:8}, min:140, stock:190},
    {partida:'Cornisas', mat:'THPMSIT MONTAJE', unit:'GAL', qty:{A:.17,B:.17,D:.17,C:.17,B1:.17,A1:.17}, min:3, stock:8}
  ],
  José:[
    {partida:'Tabiquería', mat:'PLANCHA YESO CARTON 10MM ST', unit:'PLN', qty:{A:2,B:3,D:4,C:2,B1:3,A1:2}, minMode:'volcopanel', stock:80},
    {partida:'Tabiquería', mat:'PLANCHA YESO CARTON 15MM RF', unit:'PLN', qty:{A:5,B:3,D:3,C:3,B1:2,A1:4}, minMode:'tabiqueria', stock:60},
    {partida:'Tabiquería', mat:'PLANCHA YESO CARTON 12.5MM RH', unit:'PLN', qty:{A:5,B:7,D:7,C:4,B1:7,A1:5}, minMode:'volcopanel', stock:120},
    {partida:'Tabiquería', mat:'PLANCHA YESO CARTON 15MM XR', unit:'PLN', qty:{A:9,B:36,D:48,C:25,B1:36,A1:9}, minMode:'tabiqueria', stock:500},
    {partida:'Tabiquería', mat:'PERFIL 90 CA085 2.4 MT', unit:'TIRA', qty:{A:2,B:0,D:4,C:2,B1:0,A1:2}, minMode:'tabiqueria', stock:50},
    {partida:'Tabiquería', mat:'PERFIL 40 CA085 2.4 MT', unit:'TIRA', qty:{A:8,B:12,D:3,C:3,B1:12,A1:8}, minMode:'tabiqueria', stock:120},
    {partida:'Tabiquería', mat:'PERFIL 42 CA085 2.4 MT', unit:'TIRA', qty:{A:5,B:8,D:0,C:0,B1:8,A1:5}, minMode:'tabiqueria', stock:80},
    {partida:'Tabiquería', mat:'PERFIL 92 CA085 2.4 MT', unit:'TIRA', qty:{A:1,B:0,D:7,C:4,B1:0,A1:1}, minMode:'tabiqueria', stock:40},
    {partida:'Tabiquería', mat:'PERFIL 62 CA085 2.4 MT', unit:'TIRA', qty:{A:10,B:37,D:48,C:25,B1:37,A1:10}, minMode:'tabiqueria', stock:420},
    {partida:'Tabiquería', mat:'PERFIL 60 CA085 2.4 MT', unit:'TIRA', qty:{A:16,B:58,D:0,C:0,B1:58,A1:16}, minMode:'tabiqueria', stock:240},
    {partida:'Tabiquería', mat:'AISLANGLASS 60MM', unit:'M2', qty:{A:14,B:54,D:73,C:38,B1:54,A1:14}, minMode:'tabiqueria', stock:600},
    {partida:'Tabiquería', mat:'AISLANGLASS 40MM', unit:'M2', qty:{A:52,B:52,D:11,C:6,B1:52,A1:52}, minMode:'tabiqueria', stock:500},
    {partida:'Tabiquería', mat:'AISLANGLASS 50MM', unit:'M2', qty:{A:6,B:2,D:4,C:4,B1:2,A1:6}, minMode:'tabiqueria', stock:80},
    {partida:'Tabiquería', mat:'TORNILLO VOLCANITA PBHSD 6X1 1/4', unit:'UNI', qty:{A:310,B:282,D:282,C:226,B1:282,A1:310}, minMode:'tabiqueria', stock:4000},
    {partida:'Tabiquería', mat:'TORNILLO VOLCANITA PBHSD 6X1 5/8', unit:'UNI', qty:{A:509,B:1070,D:1481,C:821,B1:1070,A1:509}, minMode:'tabiqueria', stock:12000},
    {partida:'Tabiquería', mat:'TORNILLO AUTOP 8 1/2 C/LENTEJA', unit:'UNI', qty:{A:283,B:614,D:787,C:438,B1:614,A1:283}, minMode:'tabiqueria', stock:6500},
    {partida:'Tabiquería', mat:'CLAVO IMPACTO 1 PULGADA', unit:'UNI', qty:{A:106,B:234,D:299,C:166,B1:234,A1:106}, minMode:'tabiqueria', stock:2500},
    {partida:'Tabiquería', mat:'FULMINANTE P/CLAVO AMARILLO', unit:'UNI', qty:{A:106,B:234,D:299,C:166,B1:234,A1:106}, minMode:'tabiqueria', stock:2500}
  ]
};




const DEFAULT_PASSWORD = 'Castellon227@';
const USER_KEYS = ['Paul','Cristóbal','Gonzalo','Luis','Luciano','Felipe','Constanza','José','Nicol','Paulina'];
const USERS = {
  Paul:{profile:'Paul'},
  Cristóbal:{profile:'Cristóbal'},
  Gonzalo:{profile:'Gonzalo'},
  Luis:{profile:'Luis'},
  Luciano:{profile:'Luciano'},
  Felipe:{profile:'Felipe'},
  Constanza:{profile:'Constanza'},
  José:{profile:'José'},
  Nicol:{profile:'Nicol'},
  Paulina:{profile:'Paulina'}
};
const defaultUserAdmin = Object.fromEntries(USER_KEYS.map(u=>[u,{blocked:false,passwordChanged:false,passwordHash:null,lastLogin:null}]));
state.userAdmin = JSON.parse(localStorage.getItem('hooppaa_users_v14')||'null') || defaultUserAdmin;
USER_KEYS.forEach(u=>{ if(!state.userAdmin[u]) state.userAdmin[u]={blocked:false,passwordChanged:false,passwordHash:null,lastLogin:null}; });
state.settings = JSON.parse(localStorage.getItem('hooppaa_settings_v14')||'null') || {forcePersonalPasswords:false, onlineMode:false};
state.movements = JSON.parse(localStorage.getItem('hooppaa_movements_v14')||'[]');
state.auth = JSON.parse(localStorage.getItem('hooppaa_auth')||'null');
if(state.auth && state.profiles[state.auth.profile]) state.user = state.auth.profile;

function escapeHtml(v){return String(v??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
async function sha256(text){
  if(window.crypto && crypto.subtle){
    const data=new TextEncoder().encode(text);
    const digest=await crypto.subtle.digest('SHA-256',data);
    return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  return 'plain:'+text;
}
async function userPasswordOk(username,password){
  const admin=state.userAdmin[username] || {};
  if(admin.passwordHash) return (await sha256(password))===admin.passwordHash;
  return password===DEFAULT_PASSWORD;
}
function saveUsers(){localStorage.setItem('hooppaa_users_v14', JSON.stringify(state.userAdmin)); syncLive('users', state.userAdmin);}
function saveSettings(){localStorage.setItem('hooppaa_settings_v14', JSON.stringify(state.settings)); syncLive('settings', state.settings);}
function addMovement(action, detail){
  state.movements.push({id:Date.now()+Math.random(), at:new Date().toISOString(), user:state.auth?.name||'Sistema', action, detail});
  state.movements=state.movements.slice(-250);
  localStorage.setItem('hooppaa_movements_v14', JSON.stringify(state.movements));
  syncLive('movements', state.movements);
}
function saveLocal(){
  localStorage.setItem('hooppaa_state_v14', JSON.stringify({requests:state.requests, events:state.events, alerts:state.alerts, materialData}));
  syncLive('state', {requests:state.requests, events:state.events, alerts:state.alerts, materialData});
}
function loadLocal(){
  try{
    const saved=JSON.parse(localStorage.getItem('hooppaa_state_v14')||localStorage.getItem('hooppaa_state_v10')||'null');
    if(saved){ state.requests=saved.requests||state.requests; state.events=saved.events||state.events; state.alerts=saved.alerts||state.alerts; }
  }catch(e){}
}
loadLocal();
async function login(){
  const u=document.getElementById('loginUser').value.trim();
  const p=document.getElementById('loginPass').value.trim();
  if(!USERS[u]){ document.getElementById('loginMsg').innerText='Usuario o clave incorrecta'; return; }
  if(state.userAdmin[u]?.blocked){ document.getElementById('loginMsg').innerText='Usuario bloqueado. Solicita desbloqueo a Paul.'; return; }
  if(!(await userPasswordOk(u,p))){ document.getElementById('loginMsg').innerText='Usuario o clave incorrecta'; return; }
  state.auth={name:u,profile:USERS[u].profile}; state.user=USERS[u].profile;
  state.userAdmin[u].lastLogin=new Date().toISOString(); saveUsers();
  localStorage.setItem('hooppaa_auth', JSON.stringify(state.auth));
  addMovement('Ingreso', `${u} inició sesión`);
  render();
  if(state.settings.forcePersonalPasswords && !state.userAdmin[u].passwordChanged) openChangePassword(true);
}
function logout(){ localStorage.removeItem('hooppaa_auth'); state.auth=null; render(); }
async function changeOwnPassword(force=false){
  const old=document.getElementById('oldPass')?.value || '';
  const np=document.getElementById('newPass')?.value || '';
  const rp=document.getElementById('repPass')?.value || '';
  const msg=document.getElementById('passMsg');
  const u=state.auth?.name;
  if(!u) return;
  if(!(await userPasswordOk(u,old))){ msg.innerText='La clave actual no es correcta.'; return; }
  if(np.length<6){ msg.innerText='La nueva clave debe tener mínimo 6 caracteres.'; return; }
  if(np!==rp){ msg.innerText='Las nuevas claves no coinciden.'; return; }
  state.userAdmin[u].passwordHash=await sha256(np);
  state.userAdmin[u].passwordChanged=true;
  saveUsers(); addMovement('Contraseña', `${u} cambió su contraseña personal`);
  closeModal(); alert('Contraseña personal guardada.'); render();
}
function openChangePassword(force=false){
  const modal=document.getElementById('modal'); if(!modal) return;
  modal.classList.remove('hide');
  document.getElementById('modalContent').innerHTML=`<h2>🔐 Cambiar contraseña</h2>${force?'<div class="notice"><b>Modo contraseña personal activo:</b> para continuar debes crear tu clave privada.</div>':''}<div class="form"><label class="full">Contraseña actual<input id="oldPass" type="password" placeholder="Clave actual"></label><label>Nueva contraseña<input id="newPass" type="password" placeholder="Nueva clave"></label><label>Repetir contraseña<input id="repPass" type="password" placeholder="Repetir nueva clave" onkeydown="if(event.key==='Enter')changeOwnPassword()"></label><button class="btn full" onclick="changeOwnPassword(${force})">Guardar contraseña</button><div id="passMsg" class="loginMsg full"></div></div>`;
}
function toggleForcePasswords(){
  if(state.auth?.name!=='Paul') return alert('Solo Paul puede modificar esta opción.');
  state.settings.forcePersonalPasswords=!state.settings.forcePersonalPasswords;
  saveSettings(); addMovement('Usuarios', `Paul ${state.settings.forcePersonalPasswords?'activó':'desactivó'} el modo contraseña personal`); render();
}
function resetUserPassword(u){
  if(state.auth?.name!=='Paul') return;
  state.userAdmin[u].passwordHash=null; state.userAdmin[u].passwordChanged=false; saveUsers();
  addMovement('Usuarios', `Paul restableció la clave inicial de ${u}`); alert(`${u} vuelve a usar la clave inicial: ${DEFAULT_PASSWORD}`); render();
}
function toggleBlockUser(u){
  if(state.auth?.name!=='Paul') return;
  if(u==='Paul') return alert('No puedes bloquear el usuario maestro Paul.');
  state.userAdmin[u].blocked=!state.userAdmin[u].blocked; saveUsers();
  addMovement('Usuarios', `Paul ${state.userAdmin[u].blocked?'bloqueó':'desbloqueó'} a ${u}`); render();
}

// Modo online: pega tu configuración real en firebase-config.js. Si está configurado, Firestore sincroniza en vivo.
let liveReady=false, liveLoading=false;
async function initLive(){
  try{
    if(!window.HOOPPAA_FIREBASE_CONFIG || !window.firebase || window.HOOPPAA_FIREBASE_CONFIG.apiKey.includes('REEMPLAZA')) return;
    if(!firebase.apps.length) firebase.initializeApp(window.HOOPPAA_FIREBASE_CONFIG);
    const db=firebase.firestore(); liveReady=true;
    const doc=db.collection('hooppaa').doc('castellon227');
    doc.onSnapshot(snap=>{
      if(!snap.exists) return;
      liveLoading=true;
      const d=snap.data();
      if(d.state){ state.requests=d.state.requests||state.requests; state.events=d.state.events||state.events; state.alerts=d.state.alerts||state.alerts; if(d.state.materialData) Object.assign(materialData,d.state.materialData); }
      if(d.users) state.userAdmin=d.users;
      if(d.settings) state.settings=d.settings;
      if(d.movements) state.movements=d.movements;
      liveLoading=false; render();
    });
  }catch(e){ console.warn('Firebase no configurado:', e); }
}
async function syncLive(key,value){
  if(liveLoading || !liveReady || !window.firebase) return;
  try{ await firebase.firestore().collection('hooppaa').doc('castellon227').set({[key]:value, updatedAt:new Date().toISOString()}, {merge:true}); }catch(e){ console.warn('No se pudo sincronizar', key, e); }
}
window.addEventListener('load', initLive);

const excelAliases = {
  'SIKA REP':['SIKAREP MORTERO REFORZADO'],
  'MAQUILLAJE':['MORTERO MAQUILLAJE','PRESEC 110 MAQUILLAJE'],
  'INTRAPLAS':['INTRAPLAST'],
  'EVEREST MATE WHITE SOFT 30X60':['CERAMICA EVEREST 30X60CM WHITE SOFT'],
  'YORK IVORY 15X60':['YORK IVORY 15X60'],
  'BEKRON AC 25 KG':['BEKRON AC POLVO'],
  'BEKRON DA GRUESO':['BEKRON DOBLE ACCION GRUESO'],
  'SEPARADORES CERAMICA 3MM':['SEPARADORES CERAMICOS 3 MM','SEPARADORES CERAMICA 3 MM'],
  'ESQUINERO PCV 10 MM':['ESQUINERO PVC ENCUENTRO C 10X10'],
  'ESQUINERO METALICO L':['PERFIL L 12X2500MM'],
  'THPMSIT MONTAJE':['ADHESIVO MONTAJE SIKABOND','THOMSIT'],
  'CORNISAS':['MOLDURA POLIESTIRENO','CORNISA'],
  'PLANCHA YESO CARTON 10MM ST':['PLANCHA YESO CARTON 1.2X2.4 E=10 MM ST','VOLCOPANEL PE ST'],
  'PLANCHA YESO CARTON 15MM RF':['PLANCHA YESO CARTON 1.2X2.4 E=15 MM RF','PLANCHA YESO CARTON 1.2X2.4 E=12.5 MM RF'],
  'PLANCHA YESO CARTON 12.5MM RH':['PLANCHA YESO CARTON 1.2X2.4 E=12.5 MM RH','VOLCOPANEL PE RH'],
  'PLANCHA YESO CARTON 15MM XR':['PLANCHA YESO CARTON 1.2X2.4 E=15 MM XR'],
  'PERFIL 90 CA085 2.4 MT':['PERFIL 90'],
  'PERFIL 40 CA085 2.4 MT':['PERFIL 40'],
  'PERFIL 42 CA085 2.4 MT':['PERFIL 42'],
  'PERFIL 92 CA085 2.4 MT':['PERFIL 92'],
  'PERFIL 62 CA085 2.4 MT':['PERFIL 62'],
  'PERFIL 60 CA085 2.4 MT':['PERFIL 60 CA085'],
  'AISLANGLASS 60MM':['AISLANGLASS 60'],
  'AISLANGLASS 40MM':['AISLANGLASS 40'],
  'AISLANGLASS 50MM':['AISLANGLASS 50'],
  'TORNILLO VOLCANITA PBHSD 6X1 1/4':['TORNILLO VOLCANITA PBHSD 6 X 1 1/4','TORNILLO VOLCANITA PBHSD 6X1 1/4'],
  'TORNILLO VOLCANITA PBHSD 6X1 5/8':['TORNILLO VOLCANITA PBHSD 6 X 1 5/8'],
  'TORNILLO AUTOP 8 1/2 C/LENTEJA':['TORNILLO AUTOP','LENTEJA'],
  'CLAVO IMPACTO 1 PULGADA':['CLAVO IMPACTO'],
  'FULMINANTE P/CLAVO AMARILLO':['FULMINANTE']
};
function norm(s){return String(s||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}
function updateInventoryFromRows(rows){
  const index={}; rows.forEach(r=>{ const desc=norm(r['Descripción']||r['Descripcion']||r['description']||r[1]); const qty=Number(r['Cantidad  Stock Disponible']??r['Cantidad Stock Disponible']??r['Stock Disponible']??r[6]??0)||0; if(desc) index[desc]=(index[desc]||0)+qty; });
  let updated=0;
  allMaterials().forEach(m=>{
    const aliases=(excelAliases[m.mat]||[m.mat]).map(norm); let total=0;
    Object.keys(index).forEach(desc=>{ if(aliases.some(a=>desc.includes(a))) total+=index[desc]; });
    if(total>0){ m.stock=total; updated++; }
  });
  state.alerts.push({mat:'Inventario Excel Luis',unit:'',stock:updated,min:0,partida:'Actualización inventario',supervisor:'Luis',notify:['Luis','Gonzalo','Cristóbal','Paul']});
  saveLocal(); render(); alert('Inventario actualizado desde Excel. Materiales mapeados: '+updated);
}
function handleExcel(e){
  const file=e.target.files[0]; if(!file) return;
  if(!window.XLSX){ alert('No se pudo cargar el lector Excel. Revisa conexión a internet o CDN SheetJS.'); return; }
  const reader=new FileReader();
  reader.onload=function(evt){ const data=new Uint8Array(evt.target.result); const wb=XLSX.read(data,{type:'array'}); const ws=wb.Sheets[wb.SheetNames[0]]; const rows=XLSX.utils.sheet_to_json(ws,{defval:''}); updateInventoryFromRows(rows); };
  reader.readAsArrayBuffer(file);
}

function sumFloor(item){return TYPES.reduce((a,t)=>a+(Number(item.qty[t])||0),0)}
function critical(item){return item.minMode==='volcopanel'?sumFloor(item)*3:(item.minMode==='tabiqueria'?sumFloor(item)*2:item.min)}
function allMaterials(){return Object.values(materialData).flat()}
function consolidated(){const map={}; allMaterials().forEach(x=>{const key=x.mat+'|'+x.unit; if(!map[key]) map[key]={mat:x.mat,unit:x.unit,stock:x.stock,min:0,owners:new Set(),partidas:new Set()}; map[key].min += Number(critical(x)); map[key].owners.add(ownerOf(x)); map[key].partidas.add(x.partida);}); return Object.values(map).map(x=>({...x,owners:[...x.owners].join(', '),partidas:[...x.partidas].join(', ')}));}
function ownerOf(item){for(const s in materialData){if(materialData[s].includes(item)) return s} return 'Sin asignar'}
function status(stock,min){if(stock<min) return 'critico'; if(stock<=min*1.15) return 'bajo'; return 'normal'}
function getDeptType(depto){let n=String(depto).trim(); let line=Number(n.slice(-1)); if(n.length===3 && n.startsWith('2') && line===6) return ''; return typeByDeptLine[line]||''}
function materialsFor(supervisor,partida,type){return (materialData[supervisor]||[]).filter(x=>x.partida.toLowerCase()===partida.toLowerCase()).map(x=>({mat:x.mat, unit:x.unit, qty:Number(x.qty[type]||0)})).filter(x=>x.qty>0)}
function floorPackage(trip){const jose=materialData['José']; const get=(name)=>jose.find(x=>x.mat===name); const rows=[]; const add=(item,qty)=>rows.push({mat:item.mat,unit:item.unit,qty:Math.ceil(qty)}); if(trip==='Viaje 1'){jose.filter(x=>x.mat.startsWith('PERFIL')).forEach(x=>add(x,sumFloor(x))); add(get('PLANCHA YESO CARTON 15MM XR'), Math.ceil(sumFloor(get('PLANCHA YESO CARTON 15MM XR'))/2));}
 if(trip==='Viaje 2'){jose.filter(x=>x.mat.startsWith('AISLANGLASS')).forEach(x=>add(x,sumFloor(x)));}
 if(trip==='Viaje 3'){add(get('PLANCHA YESO CARTON 12.5MM RH'),17); add(get('PLANCHA YESO CARTON 10MM ST'),16);}
 if(trip==='Viaje 4'){add(get('PLANCHA YESO CARTON 15MM XR'), Math.floor(sumFloor(get('PLANCHA YESO CARTON 15MM XR'))/2)); add(get('PLANCHA YESO CARTON 15MM RF'), sumFloor(get('PLANCHA YESO CARTON 15MM RF')));}
 return rows;}
function currentUser(){return state.profiles[state.user] || state.profiles['Felipe']}
function changeUser(v){if(state.auth?.name!=='Paul'){alert('Solo Paul puede cambiar temporalmente de perfil.'); return;} state.user=v; render()}
function nav(t){state.tab=t; render()}

function renderCalendar(){let html='<div class="calendar"><div class="cell head">Hora</div>'+days.map(d=>`<div class="cell head">${d}</div>`).join(''); slots.forEach(slot=>{html+=`<div class="cell time">${slot}</div>`; days.forEach(day=>{const satClosed=(day==='SÁB' && !['08:00 - 09:00','10:00 - 11:00','12:00 - 13:00'].includes(slot)); const blocked= satClosed ? {txt:'FUERA DE HORARIO'} : state.events.find(e=>e.day===day&&e.slot===slot&&e.type==='blocked'); const evs=state.events.filter(e=>e.day===day&&e.slot===slot&&e.type!=='blocked'); const reqs=state.requests.filter(r=>r.day===day&&r.slot===slot); if(blocked){html+=`<div class="cell blocked">${blocked.txt}</div>`;return;} html+=`<div class="cell click" onclick="openRequest('${day}','${slot}')"><small class="muted">Libre</small>${evs.map(e=>`<div class="event dispatch">${e.txt}</div>`).join('')}${reqs.map(r=>`<div class="event ${r.estado==='Despachado'?'okEvent':''}"><b>${r.supervisor}</b> · ${r.partida}<br><small>${r.destino}</small><br><span>${r.estado}</span></div>`).join('')}</div>`;});}); return html+'</div>'}
function openRequest(day,slot){state.selectedCell={day,slot}; document.getElementById('modal').classList.remove('hide'); renderModal()}
function closeModal(){document.getElementById('modal').classList.add('hide')}
function renderModal(){const el=document.getElementById('modalContent'); if(!el) return; const supervisors=['José','Nicol','Paulina']; el.innerHTML=`<h2>Nueva solicitud al calendario</h2><p><b>${state.selectedCell.day}</b> · ${state.selectedCell.slot}</p><div class="form"><label>Supervisor<select id="mSup" onchange="refreshPartidas()">${supervisors.map(s=>`<option>${s}</option>`).join('')}</select></label><label>Partida<select id="mPart"></select></label><label>Departamento / Piso<input id="mDestino" value="1203"></label><label>Tipo solicitud<select id="mTipo"><option>Departamento</option><option>Piso completo</option><option>Paquete tabiquería</option></select></label><label class="full">Viaje tabiquería<select id="mViaje"><option>Viaje 1</option><option>Viaje 2</option><option>Viaje 3</option><option>Viaje 4</option></select></label><button class="btn full" onclick="createRequest()">Agregar solicitud</button></div><div id="preview" class="preview"></div>`; refreshPartidas();}
function refreshPartidas(){const sup=document.getElementById('mSup').value; const parts=[...new Set((materialData[sup]||[]).map(x=>x.partida))]; document.getElementById('mPart').innerHTML=parts.map(p=>`<option>${p}</option>`).join('');}
function createRequest(){const sup=document.getElementById('mSup').value, part=document.getElementById('mPart').value, destino=document.getElementById('mDestino').value, tipo=document.getElementById('mTipo').value, viaje=document.getElementById('mViaje').value; let items=[]; let finalPart=part; if(sup==='José' && tipo==='Paquete tabiquería'){items=floorPackage(viaje); finalPart='Tabiquería - '+viaje;} else { const t = tipo==='Piso completo' ? null : getDeptType(destino); if(tipo==='Piso completo') items=(materialData[sup]||[]).filter(x=>x.partida===part).map(x=>({mat:x.mat,unit:x.unit,qty:sumFloor(x)})); else items=materialsFor(sup,part,t); }
 state.requests.push({id:Date.now(), day:state.selectedCell.day, slot:state.selectedCell.slot, supervisor:sup, partida:finalPart, destino, estado:'Pendiente', items, creadoPor:state.auth?.name||sup, creadoEn:new Date().toISOString()}); addMovement('Solicitud', `${state.auth?.name||sup} creó solicitud de ${finalPart} para ${destino}`); closeModal(); saveLocal(); render();}
function confirmDispatch(id){const r=state.requests.find(x=>x.id===id); if(!r) return; r.estado='Despachado'; const cons=consolidated(); r.items.forEach(it=>{allMaterials().filter(m=>m.mat===it.mat && m.unit===it.unit).forEach(m=>{m.stock = Math.max(0, Number(m.stock||0)-Number(it.qty||0));}); const c=cons.find(x=>x.mat===it.mat&&x.unit===it.unit); const remaining=allMaterials().filter(m=>m.mat===it.mat && m.unit===it.unit)[0]?.stock || 0; const min=consolidated().find(x=>x.mat===it.mat&&x.unit===it.unit)?.min || 0; if(remaining<min){state.alerts.push({mat:it.mat, unit:it.unit, stock:remaining, min, partida:r.partida, supervisor:r.supervisor, notify:[r.supervisor,'Luis','Gonzalo','Cristóbal','Paul']});}}); addMovement('Despacho', `${state.auth?.name||'Luciano'} confirmó despacho de ${r.partida} para ${r.destino}`); alert('Despacho confirmado por Luciano. Stock descontado. Alertas críticas generadas si corresponde.'); saveLocal(); render();}
function stockTable(rows=consolidated()){return `<table class="table"><tr><th>Material</th><th>Unidad</th><th>Stock actual</th><th>Stock crítico final</th><th>Responsable</th><th>Estado</th></tr>${rows.map(s=>`<tr><td>${s.mat}</td><td>${s.unit}</td><td>${Math.round(s.stock*100)/100}</td><td>${Math.round(s.min*100)/100}</td><td>${s.owners}</td><td><span class="status ${status(s.stock,s.min)}">${status(s.stock,s.min)}</span></td></tr>`).join('')}</table>`}
function requestsTable(){return `<table class="table"><tr><th>Día</th><th>Hora</th><th>Supervisor</th><th>Destino</th><th>Partida</th><th>Materiales calculados</th><th>Estado</th><th>Luciano</th></tr>${state.requests.map(r=>`<tr><td>${r.day}</td><td>${r.slot}</td><td>${r.supervisor}</td><td>${r.destino}</td><td>${r.partida}</td><td>${r.items.map(i=>`${i.mat}: <b>${i.qty}</b> ${i.unit}`).join('<br>')||'Sin cálculo'}</td><td><span class="status ${r.estado==='Despachado'?'normal':'pending'}">${r.estado}</span></td><td>${r.estado==='Pendiente'?`<button class="btn small" onclick="confirmDispatch(${r.id})">Confirmar despacho</button>`:'Descontado'}</td></tr>`).join('')}</table>`}
function alertsPanel(){return state.alerts.length? state.alerts.slice(-6).reverse().map(a=>`<div class="alert"><b>🔴 Stock crítico: ${a.mat}</b><br>Partida: ${a.partida} · Supervisor: ${a.supervisor}<br>Stock actual: ${a.stock} ${a.unit} · Crítico: ${a.min}<br><small>Avisa a: ${a.notify.join(', ')}</small></div>`).join(''):'<p class="muted">Sin alertas críticas generadas por despacho.</p>'}
function supervisorPanel(name){const rows=materialData[name]||[]; const parts=[...new Set(rows.map(x=>x.partida))]; return `<div class="card"><h2>${name} · ${state.profiles[name].role}</h2><p class="muted">Programación de llegada de materiales a departamentos. Las cantidades se calculan automáticamente por tipología.</p>${parts.map(p=>`<h3>${p}</h3><table class="table"><tr><th>Material</th><th>Unidad</th><th>A</th><th>B</th><th>D</th><th>C</th><th>B1</th><th>A1</th><th>Total piso</th><th>Stock crítico</th></tr>${rows.filter(x=>x.partida===p).map(x=>`<tr><td>${x.mat}</td><td>${x.unit}</td>${TYPES.map(t=>`<td>${x.qty[t]??0}</td>`).join('')}<td>${Math.round(sumFloor(x)*100)/100}</td><td>${Math.round(critical(x)*100)/100}</td></tr>`).join('')}</table>`).join('')}</div>`}

function usersAdminPanel(){
  if(state.auth?.name!=='Paul') return `<div class="card"><h2>Administración de usuarios</h2><p class="muted">Solo Paul puede administrar usuarios.</p></div>`;
  const rows=USER_KEYS.map(u=>{
    const a=state.userAdmin[u]||{};
    return `<tr><td><b>${u}</b><br><small>${escapeHtml(USERS[u].profile)}</small></td><td>${a.blocked?'<span class="status critico">bloqueado</span>':'<span class="status normal">activo</span>'}</td><td>${a.passwordChanged?'<span class="status normal">personal</span>':'<span class="status bajo">inicial</span>'}</td><td>${a.lastLogin?new Date(a.lastLogin).toLocaleString('es-CL'):'Sin registro'}</td><td><button class="btn small secondary" onclick="resetUserPassword('${u}')">Restablecer</button> ${u==='Paul'?'':`<button class="btn small warn" onclick="toggleBlockUser('${u}')">${a.blocked?'Desbloquear':'Bloquear'}</button>`}</td></tr>`;
  }).join('');
  return `<div class="grid"><div class="card col12"><h2>🔐 Administración de usuarios</h2><div class="notice"><b>Clave inicial:</b> ${DEFAULT_PASSWORD}. Las claves personales no se muestran; solo se pueden restablecer.</div><button class="btn ${state.settings.forcePersonalPasswords?'warn':'secondary'}" onclick="toggleForcePasswords()">${state.settings.forcePersonalPasswords?'Desactivar':'Activar'} modo contraseña personal tipo Google</button><p class="muted">Si está activo, cada usuario que ingrese con la clave inicial deberá crear una contraseña propia.</p></div><div class="card col12"><table class="table"><tr><th>Usuario</th><th>Estado</th><th>Contraseña</th><th>Último ingreso</th><th>Acciones Paul</th></tr>${rows}</table></div><div class="card col12"><h2>Historial reciente</h2>${state.movements.slice(-15).reverse().map(m=>`<div class="alert"><b>${escapeHtml(m.action)}</b> · ${escapeHtml(m.user)}<br><small>${new Date(m.at).toLocaleString('es-CL')}</small><br>${escapeHtml(m.detail)}</div>`).join('')||'<p class="muted">Sin movimientos.</p>'}</div></div>`;
}
function section(){const crit=consolidated().filter(s=>status(s.stock,s.min)==='critico').length; if(state.tab==='inicio') return `<div class="grid"><div class="card col8 welcome"><div><h2>Bienvenido, ${state.user}</h2><p>${currentUser().role}</p><div class="kpis"><div class="kpi bad"><b>${crit}</b>Stock crítico</div><div class="kpi warn"><b>${state.requests.filter(r=>r.estado==='Pendiente').length}</b>Solicitudes pendientes</div><div class="kpi"><b>${state.requests.filter(r=>r.estado==='Despachado').length}</b>Despachos confirmados</div><div class="kpi ok"><b>${state.alerts.length}</b>Alertas generadas</div></div><div class="notice"><b>Función principal:</b> los supervisores programan la llegada de material a departamentos; Luciano confirma el despacho; HOOPPAA descuenta stock y alerta si queda bajo crítico.</div></div><img class="mascot" src="assets/hoppaa-supervisor.png"></div><div class="card col4"><h2>${state.auth?.name==='Paul'?'Cambiar perfil':'Mi perfil'}</h2>${state.auth?.name==='Paul'?`<select onchange="changeUser(this.value)">${Object.keys(state.profiles).map(p=>`<option ${p===state.user?'selected':''}>${p}</option>`).join('')}</select>`:`<p><b>${state.auth?.name}</b></p>`}<h3>Permisos</h3><ul>${currentUser().permissions.map(p=>`<li>${p}</li>`).join('')}</ul><button class="btn secondary full" onclick="openChangePassword(false)">Cambiar mi contraseña</button>${state.auth?.name==='Paul'?'<button class="btn full" onclick="nav(\'usuarios\')">Administrar usuarios</button>':''}</div><div class="card col12"><h2>Últimas alertas</h2>${alertsPanel()}</div></div>`;
 if(state.tab==='calendario') return `<div class="card"><h2>Calendario de distribución</h2><p class="muted">Haz clic en un bloque libre para agregar una solicitud. El calendario es el corazón de HOOPPAA.</p>${renderCalendar()}</div>`;
 if(state.tab==='solicitudes') return `<div class="card"><h2>Solicitudes y despachos</h2><p class="muted">Luciano confirma el despacho. Recién en ese momento se descuenta el stock disponible.</p>${requestsTable()}</div>`;
 if(state.tab==='inventario') return `<div class="card"><h2>Inventario consolidado</h2><p class="muted">Stock crítico final suma materiales repetidos. Tabiquería usa 2 pisos, excepto Volcopanel RH/ST que usa 3 pisos.</p>${stockTable()}</div>`;
 if(state.tab==='luis') return `<div class="grid"><div class="card col12"><h2>Luis · Jefe de Bodega</h2><p class="muted">Sube el Excel exportado de inventario. HOOPPAA usa la columna Stock Disponible y mantiene los stocks críticos definidos por la app.</p><input type="file" accept=".xlsx,.xls" onchange="handleExcel(event)"><div class="notice"><b>Importante:</b> no se usa la columna Stock Crítico del Excel. El stock crítico se calcula con las reglas de HOOPPAA.</div></div><div class="card col12"><h2>Inventario consolidado actualizado</h2>${stockTable()}</div></div>`;
 if(state.tab==='online') return `<div class="card"><h2>Online en vivo</h2><p>La app mantiene respaldo local y queda conectable a Firebase Firestore. Cuando completes <b>firebase-config.js</b>, solicitudes, inventario, despachos, alertas, usuarios y movimientos se sincronizan en vivo para todos.</p><div class="notice"><b>Estado Firebase:</b> ${liveReady?'Conectado en vivo':'No conectado / pendiente configuración'}</div><ul><li>Solicitudes: visibles para todos los perfiles.</li><li>Inventario: stock actualizado en vivo.</li><li>Despachos: descuento solo al confirmar Luciano.</li><li>Usuarios: Paul puede activar modo contraseña personal, bloquear o restablecer clave inicial.</li><li>Historial: guarda usuario, acción y fecha.</li></ul></div>`;
 if(state.tab==='supervisores') return `<div class="grid"><div class="col12">${supervisorPanel('José')}</div><div class="col12">${supervisorPanel('Nicol')}</div><div class="col12">${supervisorPanel('Paulina')}</div></div>`;
 if(state.tab==='alertas') return `<div class="card"><h2>Alertas críticas</h2>${alertsPanel()}</div>`;
 if(state.tab==='usuarios') return usersAdminPanel();}
function render(){if(!state.auth){document.getElementById('app').innerHTML=`<div class="loginPage"><div class="loginCard"><img src="assets/aitue-logo.png"><h1>HOOPPAA</h1><p>Logística, bodega y programación de materiales</p><label>Usuario<select id="loginUser">${Object.keys(USERS).map(u=>`<option>${u}</option>`).join('')}</select></label><label>Clave<input id="loginPass" type="password" placeholder="Clave" onkeydown="if(event.key==='Enter')login()"></label><button class="btn full" onclick="login()">Ingresar</button><div id="loginMsg" class="loginMsg"></div><small>Clave inicial: <b>Castellon227@</b>. Luego Paul puede activar contraseña personal.</small></div></div>`; return;} document.getElementById('app').innerHTML=`<div class="app"><nav class="bar"><img src="assets/aitue-logo.png"><div class="tabs">${(['inicio','calendario','solicitudes','inventario','luis','supervisores','alertas'].concat(state.auth?.name==='Paul'?['usuarios']:[]).concat(['online'])).map(t=>`<button class="tab ${state.tab===t?'active':''}" onclick="nav('${t}')">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div><div class="name">HOOPPAA · ${state.auth.name}</div><button class="tab" onclick="logout()">Salir</button></nav><main class="main">${section()}</main><div id="modal" class="modal hide"><div class="modalBox"><button class="x" onclick="closeModal()">×</button><div id="modalContent"></div></div></div><footer class="footer"><div>HOOPPAA · Logística, bodega, despachos y stock crítico</div></footer></div>`}
render();
