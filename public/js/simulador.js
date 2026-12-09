
{
const $=id=>document.getElementById(id);
const val=n=>document.querySelector(`input[name=${n}]:checked`).value;
const num=id=>Math.max(0,parseFloat($(id).value)||0);
const eur=x=>Math.round(x).toLocaleString('es-ES')+' €';
const BED=256, USE=240;
// Enlace de pago de Stripe (Payment Link) para la señal. Vacío mientras no se cree.
const PAGO_SENAL='';
const MAT={blanco:['Blanco',1,'#f7f7f5'],gris:['Gris',1,'#8d9196'],madera:['Acabado madera',1.35,'#b88a5a'],transp:['Transparente',1.35,'#dfeef3'],multi:['Combinado (hasta 4 colores)',1.35,'#f7f7f5']};
const FILL={edificio:.18,conjunto:.12,pieza:.25,archivo:.22};
// Modelado y preparación, precio fijo en € según lo que envían y el tipo
const MOD={stl:{piso:10,casa:15,bloque:20,conjunto:25,pieza:10,archivo:5},
 modelo:{piso:40,casa:60,bloque:90,conjunto:100,pieza:40,archivo:30},
 planos:{piso:100,casa:150,bloque:250,conjunto:300,pieza:90,archivo:90},
 idea:{piso:130,casa:200,bloque:330,conjunto:400,pieza:120,archivo:120}};
const NEED={stl:['El archivo STL, 3MF u OBJ en milímetros y a la escala final, o a escala real indicando la escala.','Una imagen o render de referencia.'],
 modelo:['El modelo 3D en su formato original (SKP, IFC, RVT, 3DM…).','Indicaciones de qué elementos se imprimen y cuáles se quitan (mobiliario, vegetación…).','Una imagen o render de referencia.'],
 planos:['Plantas, alzados y secciones en DWG o DXF (o PDF acotado).','Alturas de cada planta y de cumbrera.','Para terreno: topografía o curvas de nivel.','Fotos o render de referencia.'],
 idea:['Una descripción de lo que quieres: uso, superficie aproximada, número de plantas, estilo.','Bocetos a mano, fotos o imágenes de referencia.','La parcela o el emplazamiento, si lo hay (dirección o referencia catastral).','Antes de imprimir te enviamos una vista del modelo para que la apruebes.']};
const names={edificio:'Edificio',conjunto:'Conjunto urbano o terreno',pieza:'Pieza o detalle',archivo:'Impresión de archivo'};
let last={};

function calc(){
 const tipo=val('tipo'),arch=val('arch'),mat=val('mat'),urg=val('plazo')==='urg',envio=val('ent')==='envio',base=$('base').checked;
 const direct=tipo==='pieza'||tipo==='archivo';
 $('subw').hidden=tipo!=='edificio';
 const sub=tipo==='edificio'?$('sub').value:tipo;
 $('real').hidden=direct;$('direct').hidden=!direct;
 $('need').innerHTML=NEED[arch].map(t=>`<li>${t}</li>`).join('');
 let l,w,h,uds=1,esc=0;
 if(direct){l=num('l2');w=num('w2');h=num('h2');uds=Math.max(1,Math.round(num('uds')));}
 else{esc=+$('esc').value;l=num('L')*1000/esc;w=num('W')*1000/esc;h=num('H')*1000/esc;}
 const nx=Math.max(1,Math.ceil(l/USE)),ny=Math.max(1,Math.ceil(w/USE)),nz=Math.max(1,Math.ceil(h/USE));
 const piezas=nx*ny*nz*uds;
 const multi=mat==='multi';
 let g=l*w*h/1000*FILL[tipo]*1.24*uds;
 if(multi)g*=1.2;
 const hMaq=g/num('tV')*(multi?1.4:1)+.4*piezas;
 const hMont=.25*(piezas-1)+(base?.5:0);
 const cMat=g*num('tG')*MAT[mat][1];
 const cMaq=hMaq*num('tM');
 const cMod=MOD[arch][sub]*num('tF');
 const cPrep=cMod+hMont*num('tH');
 const areaBase=(l+40)*(w+40)/100;
 const cBase=base?8+areaBase*.012:0;
 let st=cMat+cMaq+cPrep+cBase;
 const cUrg=urg?st*.3:0;st+=cUrg;
 const cEnv=envio?num('tE')*(l>400||w>400?2:1):0;
 let tot=Math.max(num('tMin'),st+cEnv);
 const idea=arch==='idea';
 const lo=Math.max(num('tMin'),tot*.9),hi=tot*(idea?1.25:1.15);
 const senal=Math.min(num('tS'),Math.round(lo));$('senalTxt').textContent=eur(senal);
 $('rango').textContent=lo===hi?eur(lo):`${eur(lo)} – ${eur(hi)}`;
 $('iva').textContent=`Con IVA (21 %): ${eur(lo*1.21)} – ${eur(hi*1.21)}`;
 const det=esc?(0.8*esc/10):0;
 const facts=[['Tamaño maqueta',`${Math.round(l)} × ${Math.round(w)} × ${Math.round(h)} mm`],['Piezas',piezas],['Filamento',`${Math.round(g)} g`],['Impresión',`${Math.max(1,Math.round(hMaq))} h`]];
 if(esc)facts.push(['Detalle mínimo real',det>=100?`${(det/100).toLocaleString('es-ES')} m`:`${det.toLocaleString('es-ES')} cm`]);
 if(base)facts.push(['Base',`${Math.round(l+40)} × ${Math.round(w+40)} mm`]);
 $('facts').innerHTML=facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 const rows=[['Material',cMat],['Horas de máquina',cMaq],[idea?'Desarrollo de la idea y modelado':arch==='planos'?'Modelado':'Preparación del archivo',cMod]];
 if(hMont)rows.push(['Montaje',hMont*num('tH')]);
 if(base)rows.push(['Base de madera',cBase]);if(urg)rows.push(['Urgencia (+30 %)',cUrg]);if(envio)rows.push(['Envío',cEnv]);
 $('desg').innerHTML=rows.map(([a,b])=>`<tr><td>${a}</td><td>${eur(b)}</td></tr>`).join('');
 const av=[];
 if(esc&&det>=20)av.push(`A 1:${esc} no salen elementos de menos de ${det>=100?(det/100).toLocaleString('es-ES')+' m':det+' cm'} reales: carpinterías, barandillas y aleros finos se simplifican o se engrosan.`);
 if(piezas>1)av.push(`Se imprime en ${piezas} piezas que se encolan; las juntas quedan visibles.`);
 if(nz>1)av.push('La altura pasa de 256 mm: se divide también en vertical.');
 if(mat==='transp')av.push('El transparente queda translúcido, no como vidrio. Ideal para volúmenes de vidrio o propuestas.');
 if(idea)av.push('Desarrollar una idea incluye el modelado y una ronda de cambios antes de imprimir; te enviamos una vista para aprobarla.');
 if(tot===num('tMin'))av.push('Se aplica el pedido mínimo.');
 $('avisos').innerHTML=av.map(t=>`<p class="warn">${t}</p>`).join('');
 last={sub,tipo,arch,mat,urg,envio,base,l,w,h,esc,uds,piezas,g,hMaq,lo,hi};
 draw();
 if($('resumen').classList.contains('on'))resumen();
}

function draw(){
 const s=$('bed'),W=s.clientWidth||400,H=s.clientHeight||400;
 const {l,w,mat,base}=last;if(!l||!w){s.innerHTML='';return}
 const pad=28;
 const extX=Math.max(BED,l+(base?40:0)),extY=Math.max(BED,w+(base?40:0));
 const k=Math.min((W-2*pad)/extX,(H-2*pad-18)/extY);
 const ox=(W-extX*k)/2,oy=(H-18-extY*k)/2+18;
 let g='';
 for(let i=0;i<=BED;i+=32){g+=`<line x1="${ox+i*k}" y1="${oy}" x2="${ox+i*k}" y2="${oy+BED*k}" stroke="var(--grid)"/><line x1="${ox}" y1="${oy+i*k}" x2="${ox+BED*k}" y2="${oy+i*k}" stroke="var(--grid)"/>`}
 g+=`<rect x="${ox}" y="${oy}" width="${BED*k}" height="${BED*k}" fill="none" stroke="#b5ad9f" stroke-dasharray="4 4"/>`;
 g+=`<text x="${ox}" y="${oy-8}" fill="#77726a" font-size="12" font-family="Helvetica Neue,Arial,sans-serif" letter-spacing=".08em">CAMA 256 × 256 mm</text>`;
 const mx=ox+(base?20:0)*k,my=oy+(base?20:0)*k;
 if(base)g+=`<rect x="${ox}" y="${oy}" width="${(l+40)*k}" height="${(w+40)*k}" rx="3" fill="#b88a5a" opacity=".55"/>`;
 const c=MAT[mat][2];
 g+=`<defs><linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>`;
 g+=`<rect x="${mx+5}" y="${my+5}" width="${l*k}" height="${w*k}" fill="#2b2925" opacity=".12"/>`;
 g+=`<g id="pieces">`;
 const nx=Math.max(1,Math.ceil(l/USE)),ny=Math.max(1,Math.ceil(w/USE)),pw=l/nx,ph=w/ny;
 const cols=mat==='multi'?['#f7f7f5','#8d9196','#b88a5a','#dfeef3']:[c];
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  g+=`<rect x="${mx+i*pw*k}" y="${my+j*ph*k}" width="${pw*k}" height="${ph*k}" fill="${cols[(i+j)%cols.length]}" stroke="#2b2925" stroke-width="1"/>`;
  g+=`<rect x="${mx+i*pw*k}" y="${my+j*ph*k}" width="${pw*k}" height="${ph*k}" fill="url(#lt)"/>`;
 }
 g+=`</g>`;
 const lab=`${Math.round(l)} × ${Math.round(w)} mm`;
 const fits=l*k>110&&w*k>28;
 g+=`<text x="${fits?mx+l*k/2:ox+BED*k/2}" y="${fits?my+w*k/2+5:oy+BED*k+20}" text-anchor="middle" fill="#2b2925" font-size="14" font-family="Helvetica Neue,Arial,sans-serif">${lab}</text>`;
 s.innerHTML=g;
}

function resumen(){
 const d=last;
 const t=[`Solicitud de maqueta 3D`,`Tipo: ${names[d.tipo]}${d.sub&&d.tipo==='edificio'?' ('+$('sub').selectedOptions[0].text.toLowerCase()+')':''}`,`Archivos: ${{stl:'modelo listo (STL/3MF/OBJ)',modelo:'modelo 3D de otro programa',planos:'solo planos',idea:'solo una idea (a desarrollar)'}[d.arch]}`,
 d.esc?`Escala: 1:${d.esc}`:`Unidades: ${d.uds}`,`Tamaño: ${Math.round(d.l)} × ${Math.round(d.w)} × ${Math.round(d.h)} mm · ${d.piezas} pieza(s)`,
 `Material: ${MAT[d.mat][0]}${d.base?' · con base de madera':''}`,`Plazo: ${d.urg?'urgente':'normal'} · ${d.envio?'envío':'recogida en Teruel'}`,
 `Precio orientativo: ${eur(d.lo)} – ${eur(d.hi)} sin IVA`,``,`Nombre:`,`Teléfono:`,`Para cuándo lo necesito:`,`Comentarios:`].join('\n');
 $('txt').textContent=t;
 $('mail').href='mailto:teruel@joaquinandresarquitectos.es?subject='+encodeURIComponent('Maqueta 3D')+'&body='+encodeURIComponent(t);
}
$('reservar').addEventListener('click',()=>{resumen();$('resumen').classList.add('on');if(PAGO_SENAL){location.href=PAGO_SENAL}else{$('pago').hidden=false;$('pago').scrollIntoView({behavior:'smooth',block:'nearest'})}});
$('pedir').addEventListener('click',()=>{$('resumen').classList.add('on');resumen();$('resumen').scrollIntoView({behavior:'smooth',block:'nearest'})});
$('copiar').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('txt').textContent);$('copiar').textContent='Copiado'}catch(e){$('copiar').textContent='Selecciona y copia el texto'}setTimeout(()=>$('copiar').textContent='Copiar resumen',2000)});
$('f').addEventListener('input',calc);$('f').addEventListener('change',calc);
$('f').addEventListener('submit',e=>e.preventDefault());
const ro=new ResizeObserver(draw);ro.observe($('bed'));
calc();
}
