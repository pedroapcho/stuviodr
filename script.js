
const products={
  audiovisual:{
    barato:{name:'DJI Neo / Mini 4 Pro',price:'Desde S/ 1,099 – S/ 3,990',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Audiovisual eficiente',why:'Para tu caso, conviene empezar con un drone compacto, estable y fácil de operar. Es suficiente para contenido comercial, inmobiliarias, redes y viajes. Si buscas más calidad de imagen o sesiones largas, comparamos una opción superior y podemos armarte un kit con filtros ND, baterías y maletín.',specs:[['4K','Video'],['Portátil','Operación'],['Rápido','Contenido']],alts:[['DJI Neo','entrada más económica para redes'],['DJI Mini 4 Pro','mejor equilibrio para creator'],['DJI Air 3S','salto profesional de cámara']]},
    caro:{name:'DJI Air 3S',price:'Desde S/ 5,190',img:'assets/images/products/dji-air-3s.webp',badge:'Audiovisual avanzado',why:'Tu objetivo apunta a producción profesional. Conviene una opción con mejor cámara, autonomía y margen para trabajos pagados. Podemos cotizar el drone solo o un kit completo para grabar desde el primer día con baterías, filtros ND y transporte.',specs:[['1” CMOS','Sensor'],['46 min','Autonomía'],['Pro','Producción']],alts:[['DJI Mini 4 Pro','más portable'],['DJI Air 3S','mejor balance pro'],['DJI Avata 2','para tomas FPV dinámicas']]}
  },
  ingenieria:{
    barato:{name:'DJI Mavic 3 Enterprise',price:'Cotizar paquete enterprise',img:'assets/images/products/mavic-3-enterprise.webp',badge:'Ingeniería eficiente',why:'Tu caso necesita datos, inspección o mapeo, pero sin saltar todavía a una plataforma pesada. La ruta correcta es una solución Enterprise eficiente, con posibilidad de sumar RTK, baterías, maletín y orientación de flujo técnico.',specs:[['RTK','Precisión'],['Mapeo','Datos'],['B2B','Operación']],alts:[['Mavic 3 Enterprise','entrada técnica'],['Mavic 3 Thermal','inspección térmica'],['Matrice 4E','más capacidad enterprise']]},
    caro:{name:'DJI Matrice 4E / 350 RTK',price:'Cotizar solución completa',img:'assets/images/products/matrice-4e.webp',badge:'Ingeniería avanzada',why:'Tu operación exige precisión, continuidad y escalabilidad. Conviene evaluar Matrice o una solución Enterprise avanzada. Antes de cotizar, revisamos si necesitas compra, kit técnico, sensor especializado o servicio con operador aliado.',specs:[['RTK','Alta precisión'],['Enterprise','Escalable'],['Sensores','Especializados']],alts:[['Matrice 4E','ingeniería compacta'],['Matrice 350 RTK','plataforma robusta'],['Zenmuse L2','LiDAR / topografía']]}
  },
  agricultura:{
    barato:{name:'DJI Mavic 3 Multispectral',price:'Cotizar paquete agro',img:'assets/images/products/mavic-3-multispectral.webp',badge:'Agricultura eficiente',why:'Tu ruta agrícola parece orientada a diagnóstico y monitoreo. Conviene evaluar multispectral para analizar cultivos y tomar decisiones antes de invertir en aplicación pesada. Podemos orientarte entre compra, servicio o solución agro aliada.',specs:[['NDVI','Cultivos'],['Mapeo','Campo'],['Agro','Diagnóstico']],alts:[['Mavic 3M','monitoreo multispectral'],['Agras T25','aplicación compacta'],['Agras T50','máxima cobertura']]},
    caro:{name:'DJI Agras T25 / T50',price:'Cotizar por hectáreas',img:'assets/images/products/agras-t50.webp',badge:'Agricultura avanzada',why:'Tu operación apunta a aplicación agrícola, fumigación o cobertura de hectáreas. Conviene evaluar Agras según hectáreas, cultivo, baterías, carga y soporte operativo. Es una compra técnica: primero revisamos tu caso y luego cotizamos.',specs:[['Campo','Aplicación'],['Hectáreas','Cobertura'],['Agro','Productividad']],alts:[['Agras T25','operación compacta'],['Agras T50','mayor cobertura'],['Mavic 3M','monitoreo previo']]}
  },
  asesoria:{
    barato:{name:'Asesoría Studio VR',price:'Recomendación personalizada',img:'assets/images/products/dji-neo.webp',badge:'Asesoría',why:'Marcaste que aún no estás seguro. Lo más inteligente es comparar 2 o 3 modelos según tu rubro, presupuesto y uso real antes de comprar.',specs:[['2-3','Opciones'],['Sin sobrecompra','Filtro'],['WhatsApp','Asesoría']],alts:[['Audiovisual','si buscas contenido'],['Ingeniería','si necesitas datos'],['Agricultura','si trabajas campo']]},
    caro:{name:'Asesoría Enterprise Studio VR',price:'Cotización a medida',img:'assets/images/products/matrice-350-rtk.webp',badge:'Asesoría enterprise',why:'Tu caso necesita una revisión más técnica. Conviene cotizar por objetivo, accesorios, entrenamiento, soporte, garantía y flujo de trabajo.',specs:[['B2B','Proyecto'],['Demo','Disponible'],['Soporte','Técnico']],alts:[['Matrice','ingeniería'],['Agras','agricultura'],['Air 3S','producción audiovisual']]}
  }
};
let step=0;const total=5;const comparisonLibrary={
  'DJI Neo':{name:'DJI Neo',price:'Desde S/ 1,099',img:'assets/images/products/dji-neo.webp',badge:'Entrada creator',why:'Opción compacta para empezar en redes y contenido ligero con una inversión más controlada.',specs:[['Compacto','Formato'],['4K','Video'],['Entrada','Creator']]},
  'DJI Mini 4 Pro':{name:'DJI Mini 4 Pro',price:'Desde S/ 3,990',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Creator balanceado',why:'Buen equilibrio entre portabilidad, calidad y funciones para contenido, inmobiliaria y trabajos comerciales.',specs:[['4K HDR','Video'],['Omni','Sensores'],['Creator','Balance']]},
  'DJI Air 3S':{name:'DJI Air 3S',price:'Desde S/ 5,190',img:'assets/images/products/dji-air-3s.webp',badge:'Audiovisual avanzado',why:'Escala a una cámara más sólida y mayor autonomía para producción profesional y entregas pagadas.',specs:[['1” CMOS','Sensor'],['46 min','Autonomía'],['Pro','Producción']]},
  'DJI Avata 2':{name:'DJI Avata 2',price:'Cotizar kit FPV',img:'assets/images/products/dji-avata-2.webp',badge:'FPV dinámico',why:'Pensado para tomas inmersivas y dinámicas cuando quieres un lenguaje más agresivo o experiencial.',specs:[['FPV','Vuelo'],['Inmersivo','Tomas'],['Dinámico','Contenido']]},
  'Mavic 3 Enterprise':{name:'DJI Mavic 3 Enterprise',price:'Cotizar paquete enterprise',img:'assets/images/products/mavic-3-enterprise.webp',badge:'Ingeniería eficiente',why:'Solución enterprise ligera para inspección, mapeo y operaciones técnicas sin subir aún a una plataforma pesada.',specs:[['RTK','Precisión'],['Mapeo','Datos'],['B2B','Operación']]},
  'Mavic 3 Thermal':{name:'DJI Mavic 3 Thermal',price:'Cotizar solución térmica',img:'assets/images/products/mavic-3-thermal.webp',badge:'Inspección térmica',why:'Alternativa enfocada en inspección y seguridad cuando necesitas termografía sin ir a una plataforma más grande.',specs:[['Térmico','Sensor'],['RTK','Precisión'],['Inspección','Activos']]},
  'Matrice 4E':{name:'DJI Matrice 4E',price:'Cotizar solución completa',img:'assets/images/products/matrice-4e.webp',badge:'Enterprise escalable',why:'Sube la capacidad enterprise con mayor margen para sensores, operación técnica y continuidad de trabajo.',specs:[['Enterprise','Plataforma'],['RTK','Precisión'],['Escalable','Operación']]},
  'Matrice 350 RTK':{name:'DJI Matrice 350 RTK',price:'Cotizar plataforma robusta',img:'assets/images/products/matrice-350-rtk.webp',badge:'Plataforma robusta',why:'Pensada para misiones exigentes, sensores y operación técnica de mayor nivel.',specs:[['Robusto','Frame'],['RTK','Precisión'],['Industrial','Uso']]},
  'Zenmuse L2':{name:'Zenmuse L2',price:'Cotizar sensor LiDAR',img:'assets/images/products/zenmuse-l2.webp',badge:'Sensor LiDAR',why:'Opción para levantar nube de puntos y trabajos topográficos avanzados cuando ya existe plataforma compatible.',specs:[['LiDAR','Sensor'],['Topografía','Uso'],['Avanzado','Flujo']]},
  'Mavic 3M':{name:'DJI Mavic 3 Multispectral',price:'Cotizar solución agro',img:'assets/images/products/mavic-3-multispectral.webp',badge:'Agro monitoreo',why:'Recomendado para monitoreo de cultivos y decisiones agronómicas antes de ir a aplicación pesada.',specs:[['NDVI','Cultivo'],['Mapeo','Campo'],['Agro','Monitoreo']]},
  'Agras T25':{name:'DJI Agras T25',price:'Cotizar kit agrícola',img:'assets/images/products/agras-t25.webp',badge:'Aplicación agrícola',why:'Alternativa de entrada a aplicación agrícola cuando necesitas productividad en campo con menor escala.',specs:[['Campo','Operación'],['Aplicación','Trabajo'],['Agro','Producción']]},
  'Agras T50':{name:'DJI Agras T50',price:'Cotizar solución de alto rendimiento',img:'assets/images/products/agras-t50.webp',badge:'Alto rendimiento',why:'Sube cobertura y productividad cuando la operación agrícola ya exige más capacidad.',specs:[['Hectáreas','Cobertura'],['Producción','Escala'],['Agro','Aplicación']]},
  'Audiovisual':{name:'Ruta audiovisual recomendada',price:'Comparativa sugerida',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Ruta audiovisual',why:'Si tu objetivo es contenido, redes o inmobiliaria, la comparación más útil suele empezar entre Neo, Mini 4 Pro y Air 3S.',specs:[['Creator','Perfil'],['Contenido','Uso'],['Escalable','Ruta']]},
  'Ingeniería':{name:'Ruta de ingeniería recomendada',price:'Comparativa sugerida',img:'assets/images/products/mavic-3-enterprise.webp',badge:'Ruta técnica',why:'Si buscas datos, inspección o mapeo, conviene comparar Enterprise, Thermal o Matrice según precisión y carga útil.',specs:[['Mapeo','Uso'],['RTK','Precisión'],['B2B','Proyecto']]},
  'Agricultura':{name:'Ruta agrícola recomendada',price:'Comparativa sugerida',img:'assets/images/products/mavic-3-multispectral.webp',badge:'Ruta agro',why:'En agro conviene diferenciar si necesitas monitoreo multispectral o aplicación productiva con Agras.',specs:[['Agro','Sector'],['Monitoreo','Decisión'],['Aplicación','Campo']]},
  'Matrice':{name:'Comparativa Matrice',price:'Cotizar plataforma enterprise',img:'assets/images/products/matrice-4e.webp',badge:'Ruta enterprise',why:'La línea Matrice conviene cuando el proyecto necesita plataforma enterprise, sensores y escalabilidad.',specs:[['Enterprise','Ruta'],['Sensores','Carga'],['Escalable','Operación']]},
  'Agras':{name:'Comparativa Agras',price:'Cotizar línea agrícola',img:'assets/images/products/agras-t25.webp',badge:'Ruta Agras',why:'La línea Agras se compara según hectáreas, tipo de cultivo, baterías y objetivo de aplicación.',specs:[['Campo','Uso'],['Aplicación','Objetivo'],['Agro','Productividad']]}
};
const answers={};
const qs=[...document.querySelectorAll('.question')], bars=[...document.querySelectorAll('.bar')], prev=document.getElementById('prev'), next=document.getElementById('next'), label=document.getElementById('stepLabel'), nav=document.getElementById('quizNav'), result=document.getElementById('result');
function render(){qs.forEach((q,i)=>{q.classList.remove('aero-exit');q.classList.toggle('active',i===step)});bars.forEach((b,i)=>{b.classList.toggle('active',i===step);b.classList.toggle('done',i<step)});label.textContent=String(step+1).padStart(2,'0')+' / 05';prev.style.visibility=step===0?'hidden':'visible';next.textContent=step===total-1?'Ver resultado →':'Siguiente →'}
document.querySelectorAll('.option').forEach(btn=>{btn.addEventListener('click',()=>{const q=btn.closest('.question');q.querySelectorAll('.option').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');answers[btn.dataset.key]=btn.dataset.value;q.classList.add('aero-exit');if(step<total-1){setTimeout(()=>{step++;q.classList.remove('aero-exit');render()},240)}})});
prev.addEventListener('click',()=>{if(step>0){step--;render()}});
next.addEventListener('click',()=>{const q=qs[step];let selected=q.querySelector('.option.selected');if(!selected){selected=q.querySelector('.option');selected.classList.add('selected');answers[selected.dataset.key]=selected.dataset.value}if(step<total-1){step++;render()}else showResult()});
function labelType(t){return ({audiovisual:'Audiovisual',ingenieria:'Ingeniería',agricultura:'Agricultura',asesoria:'Asesoría'})[t]||'Asesoría'}
function labelBudget(b){return b==='caro'?'Presupuesto avanzado':'Presupuesto eficiente'}
function labelLevel(l){return ({basico:'inicio / básico',profesional:'profesional / comercial',tecnico:'técnico avanzado',campo:'campo / operación'})[l]||'por definir'}
function labelExperience(e){return ({inicio:'usuario que está empezando',intermedio:'usuario con experiencia',equipo:'equipo que necesita soporte',empresa:'compra para empresa'})[e]||'usuario por definir'}
function finalType(){let t=answers.type||'asesoria'; if(answers.level==='tecnico') t='ingenieria'; if(answers.level==='campo') t='agricultura'; return t}
function finalBudget(){let b=answers.budget||'barato'; if(answers.level==='tecnico'||answers.level==='campo'||answers.experience==='equipo'||answers.experience==='empresa') b='caro'; if(answers.budget==='barato' && answers.level==='basico') b='barato'; return b}

const compareState={base:null,compare:null,active:'base'};
function cloneItem(item){return JSON.parse(JSON.stringify(item));}
function findProductByName(name){
  if(comparisonLibrary[name]) return {item:comparisonLibrary[name],type:'library',budget:'n/a'};
  for(const type of Object.keys(products)){
    for(const budget of Object.keys(products[type])){
      const item=products[type][budget];
      const clean=item.name.toLowerCase().replace('dji ','');
      const n=name.toLowerCase();
      if(item.name.toLowerCase()===n||clean===n||item.name.toLowerCase().includes(n)||n.includes(clean)) return {item,type,budget};
    }
  }
  return null;
}
function normalizeCompareItem(name){
  const found=findProductByName(name);
  if(found) return cloneItem(found.item);
  return {name,price:'Cotizar con Studio VR',img:(compareState.base&&compareState.base.img)||'assets/images/products/dji-mini-4-pro.webp',badge:'Comparativa',why:`Te mostramos ${name} como alternativa para comparar con tu recomendación actual. Escríbenos para revisar precio, stock y configuración ideal.`,specs:[['Comparar','Ruta'],['Stock','Consultar'],['Studio VR','Asesoría']]};
}
function renderSlideSpecs(targetId,item){
  document.getElementById(targetId).innerHTML=(item.specs||[]).slice(0,3).map(s=>`<div class="slide-spec"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
}
function updateDetailPanel(item){
  document.getElementById('resultBadge').textContent=item.badge;
  document.getElementById('resultWhy').textContent=item.why;
  document.getElementById('resultSpecs').innerHTML=(item.specs||[]).map(s=>`<div class="spec"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
  const msg=`Hola Studio VR, quiero cotizar o comparar ${item.name} después de usar el Drone Finder.`;
  document.getElementById('waResult').href='https://wa.me/51976075630?text='+encodeURIComponent(msg);
}
function setCompareSlide(which='base',animate=true){
  compareState.active=(which==='alt'&&compareState.compare)?'alt':'base';
  const track=document.getElementById('compareTrack');
  const offset=compareState.active==='alt'&&compareState.compare?'-50%':'0%';
  if(!animate){track.style.transition='none';track.style.transform=`translateX(${offset})`;requestAnimationFrame(()=>track.style.transition='');}
  else{track.style.transform=`translateX(${offset})`;}
  document.querySelectorAll('.compare-slide').forEach(sl=>sl.classList.toggle('active',sl.dataset.slide===compareState.active));
  document.querySelectorAll('.compare-dot').forEach(dot=>dot.classList.toggle('active',dot.dataset.target===compareState.active));
  document.getElementById('compareMode').textContent=compareState.active==='alt'&&compareState.compare?'Modelo comparado':'Modelo base';
  updateDetailPanel(compareState.active==='alt'&&compareState.compare?compareState.compare:compareState.base);
}
function updateLeftCard(){
  const base=compareState.base;if(!base) return;
  document.getElementById('resultImg').src=base.img; document.getElementById('resultImg').alt=base.name; document.getElementById('resultName').textContent=base.name; document.getElementById('resultPrice').textContent=base.price; renderSlideSpecs('resultSlideSpecs',base);
  const shell=document.getElementById('compareShell'); const nav=document.getElementById('compareNav'); const hasCompare=!!compareState.compare; shell.classList.toggle('single',!hasCompare); nav.hidden=!hasCompare;
  if(hasCompare){const comp=compareState.compare; document.getElementById('compareImg').src=comp.img; document.getElementById('compareImg').alt=comp.name; document.getElementById('compareName').textContent=comp.name; document.getElementById('comparePrice').textContent=comp.price; renderSlideSpecs('compareSlideSpecs',comp); document.getElementById('compareContextTitle').textContent='Comparativa visual'; document.getElementById('compareContextText').textContent=`Estás comparando ${base.name} con ${comp.name}. Usa las flechas para alternar ambos modelos.`;} else {document.getElementById('compareName').textContent='Selecciona una opción'; document.getElementById('comparePrice').textContent='—'; document.getElementById('compareSlideSpecs').innerHTML=''; document.getElementById('compareContextTitle').textContent='Recomendación personalizada'; document.getElementById('compareContextText').textContent='Selecciona una opción de comparación para ver el carrusel de ambos modelos.';}
}
function bindCompareControls(){
  document.getElementById('comparePrev').addEventListener('click',()=>{if(compareState.compare) setCompareSlide(compareState.active==='base'?'alt':'base');});
  document.getElementById('compareNext').addEventListener('click',()=>{if(compareState.compare) setCompareSlide(compareState.active==='base'?'alt':'base');});
  document.querySelectorAll('.compare-dot').forEach(dot=>dot.addEventListener('click',()=>setCompareSlide(dot.dataset.target)));
}
function renderAltButtons(list){
  document.getElementById('alts').innerHTML=list.map(a=>`<button class="alt" type="button" data-alt="${a[0]}"><span><b>${a[0]}</b><small>${a[1]}</small></span></button>`).join('');
  document.querySelectorAll('#alts .alt').forEach(el=>el.addEventListener('click',()=>selectAlt(el.dataset.alt,el)));
}
function selectAlt(name,el){
  document.querySelectorAll('#alts .alt').forEach(a=>a.classList.remove('is-active'));
  if(el) el.classList.add('is-active');
  compareState.compare=normalizeCompareItem(name);
  updateLeftCard();
  setCompareSlide('alt');
}
function showResult(){const t=finalType(), b=finalBudget(), p=cloneItem(products[t][b]); compareState.base=p; compareState.compare=null; compareState.active='base'; document.getElementById('resultProfile').textContent=`${labelType(t)} · ${labelBudget(b)}`; document.getElementById('resultIntentLine').textContent=`Perfil: ${labelLevel(answers.level)} · ${labelExperience(answers.experience)}.
Siguiente paso: ${answers.intent==='demo'?'demo o asesoría':answers.intent==='cotizar'?'cotización por WhatsApp':answers.intent==='comparar'?'comparar modelos':'recomendación inicial'}.`; renderAltButtons(p.alts||[]); updateLeftCard(); setCompareSlide('base',false); const msg=`Hola Studio VR, hice el Drone Finder. Mi perfil fue ${labelType(t)} con ${labelBudget(b)}. Resultado: ${p.name}. Necesito ${answers.intent||'asesoría'}.`; document.getElementById('waResult').href='https://wa.me/51976075630?text='+encodeURIComponent(msg); document.getElementById('quiz').classList.add('hidden');nav.classList.add('hidden');document.getElementById('progress').classList.add('hidden');result.classList.add('active');result.scrollIntoView({behavior:'smooth',block:'center'});}
bindCompareControls();
document.getElementById('restart').addEventListener('click',()=>{Object.keys(answers).forEach(k=>delete answers[k]);compareState.base=null;compareState.compare=null;compareState.active='base';document.querySelectorAll('.option.selected').forEach(b=>b.classList.remove('selected'));document.querySelectorAll('#alts .alt').forEach(a=>a.classList.remove('is-active'));step=0;document.getElementById('quiz').classList.remove('hidden');nav.classList.remove('hidden');document.getElementById('progress').classList.remove('hidden');result.classList.remove('active');render();document.getElementById('finder').scrollIntoView({behavior:'smooth'});});
render();
