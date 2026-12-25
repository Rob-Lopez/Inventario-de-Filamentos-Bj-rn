/* Filamentos 3D v4.0 Beta. Live inventory references for the machines,
   independent snapshots for finished prints. No network dependencies. */
const FilamentWorkshop = (() => {
  'use strict';
  const printers=[
    {name:'P3C',rows:[[2,4,6],[1,3,5,7]],style:'rail'},
    {name:'H3C',rows:[[2,4,6,8],[1,3,5,7,9]],style:'rail'},
    {name:'X2D',rows:[[1,2,3,4]],style:'ams',label:'AMS 2 Pro'},
    {name:'A1',rows:[[1,2],[3,4]],style:'lite',label:'AMS Lite'}
  ];
  const words={
    stock:['Inventario','Bestand','Inventory'],
    rack:['Filamentos en uso','Eingelegte Filamente','Loaded filaments'],
    history:['Piezas','Teile','Parts'],
    archive:['Historial de piezas','Teileverlauf','Part history'],
    last:['Última pieza guardada','Zuletzt gespeichert','Last saved part'],
    printer:['Impresora','Drucker','Printer'],
    position:['Posición','Platz','Slot'],
    positions:['Posiciones','Plätze','Slots'],
    available:['Stock total','Gesamtbestand','Total stock'],
    spool:['bobina','Spule','spool'],spools:['bobinas','Spulen','spools'],
    colors:['colores','Farben','colors'],color:['color','Farbe','color'],
    blank:['Libre','Frei','Empty'],
    choose:['Toca una posición para elegir un filamento.','Tippe auf einen Platz, um ein Filament auszuwählen.','Tap a slot to select a filament.'],
    first:['Añade primero un filamento al inventario.','Lege zuerst ein Filament im Bestand an.','Add a filament to inventory first.'],
    noLoads:['Carga un filamento para registrar una pieza.','Lege ein Filament ein, um ein Teil zu erfassen.','Load a filament to record a part.'],
    missing:['Sin color','Ohne Farbe','No color'],
    current:['Cargado','Eingelegt','Loaded'],
    all:['Todos','Alle','All'],
    allCodes:['Todos los códigos','Alle Codes','All codes'],
    brand:['Fabricante','Hersteller','Manufacturer'],
    material:['Material','Material','Material'],
    code:['Código de color','Farbcode','Color code'],
    noCode:['Sin código','Ohne Code','No code'],
    codeHint:['Elige o escribe un código','Code wählen oder eingeben','Select or enter a code'],
    savedCodes:['Códigos guardados','Gespeicherte Codes','Saved codes'],
    chooseFilament:['Elegir','Wählen','Select'],
    clear:['Vaciar posición','Platz leeren','Clear slot'],
    emptyOK:['¿Retirar el filamento de esta posición?','Filament von diesem Platz entfernen?','Remove filament from this slot?'],
    new:['Registrar pieza','Teil erfassen','Record part'],
    edit:['Editar pieza','Teil bearbeiten','Edit part'],
    remove:['Eliminar pieza','Teil löschen','Delete part'],
    removeOK:['¿Eliminar esta pieza y su foto del historial?','Dieses Teil und sein Foto aus dem Verlauf löschen?','Delete this part and its photo from history?'],
    title:['Nombre de la pieza','Name des Teils','Part name'],
    date:['Fecha','Datum','Date'],
    photo:['Foto de la pieza','Foto des Teils','Photo of part'],
    gallery:['Galería','Galerie','Gallery'],shot:['Tomar foto','Foto aufnehmen','Take photo'],
    noPic:['Sin foto','Kein Foto','No photo'],clearPic:['Quitar foto','Foto entfernen','Remove photo'],
    processing:['Preparando la foto…','Foto wird vorbereitet…','Preparing photo…'],
    badPhoto:['No se pudo leer la foto. Prueba con JPG o PNG.','Foto nicht lesbar. Bitte JPG oder PNG verwenden.','Unable to open the photo. Try a JPG or PNG.'],
    used:['Filamentos utilizados','Verwendete Filamente','Filaments used'],
    selected:['Colores utilizados','Verwendete Farben','Colors used'],
    use:['Usar posición','Platz verwenden','Use slot'],
    grams:['Gramos','Gramm','Grams'],optional:['Opc.','Opt.','Opt.'],
    advice:['Marca las posiciones utilizadas. Los gramos son opcionales y no se descuentan del inventario.','Markiere die verwendeten Plätze. Grammangaben sind optional und ändern den Bestand nicht.','Select the slots used. Grams are optional and do not change inventory.'],
    invalid:['Revisa los gramos','Grammangaben prüfen','Check grams'],
    partial:['anotados','erfasst','recorded'],
    unweighed:['Sin peso','Ohne Gewicht','Weight not set'],
    total:['en total','insgesamt','total'],
    savePrint:['Guardar pieza','Teil speichern','Save part'],
    discard:['¿Descartar los cambios sin guardar?','Ungespeicherte Änderungen verwerfen?','Discard unsaved changes?'],
    saved:['Pieza guardada.','Teil gespeichert.','Part saved.'],
    failed:['No se pudo guardar. Comprueba el espacio disponible.','Speichern fehlgeschlagen. Prüfe den freien Speicherplatz.','Could not save. Check available storage.'],
    invalidData:['Los datos de las impresoras o las piezas no son válidos.','Ungültige Drucker- oder Teiledaten.','Invalid printer or part data.'],
    empty:['Aún no hay piezas guardadas.','Noch keine Teile gespeichert.','No saved parts yet.'],
    more:['Información adicional','Zusatzinformationen','Additional information'],
    note:['Notas','Notizen','Notes'],
    notesHint:['Escribe una nota para este filamento','Notiz zu diesem Filament','Write a note for this filament'],
    defaults:['Estos datos se incluirán en las próximas piezas de esta posición.','Diese Angaben werden für neue Teile an diesem Platz übernommen.','New parts using this slot will include these details.'],
    recordOnly:['Los cambios se aplican solo a esta pieza.','Änderungen gelten nur für dieses Teil.','Changes apply only to this part.'],
    name:['Nombre comercial','Produktname','Product name'],
    finish:['Acabado','Oberfläche','Finish'],
    hex:['Color HEX','HEX-Farbe','HEX color'],
    nozzle:['Boquilla','Düse','Nozzle'],bed:['Cama','Druckbett','Bed'],
    save:['Guardar','Speichern','Save'],close:['Cerrar','Schließen','Close'],cancel:['Cancelar','Abbrechen','Cancel'],
    export:['Exportar historial de pieza','Teiledaten exportieren','Export part history'],
    rendering:['Preparando la ficha…','Bild wird erstellt…','Preparing image…'],
    download:['Descargar PNG','PNG herunterladen','Download PNG'],
    retry:['No se pudo crear la imagen. Vuelve a intentarlo.','Das Bild konnte nicht erstellt werden. Versuche es erneut.','Could not create image. Try again.'],
    return:['Volver a la pieza','Zurück zum Teil','Back to part'],
    noResults:['No hay coincidencias.','Keine Treffer.','No matches.'],
    readonly:['Solo visualización','Nur Ansicht','View only'],
    sync:['Ir a sincronización','Zur Synchronisierung','Go to sync'],
    goStock:['Ir al inventario','Zum Bestand','Go to inventory']
  };
  const t=k=>words[k][({es:0,de:1,en:2})[window.FilamentI18n?.language()]??0];
  const art={
    camera:'M3 7h4l2-3h6l2 3h4q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
    right:'m9 5 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
    check:'m4 12 5 5L20 6',edit:'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4',
    x:'M6 6l12 12M6 18 18 6',plus:'M4 12h16M12 4v16',
    lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
    photo:'M3 3h18v18H3zM3 17l5-5 4 4 4-6 5 6M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
    down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    cloud:'M6 19a5 5 0 1 1 0-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9Z'
  };
  const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${art[k]}"/></svg>`;
  const btn=(a,label,cls='',attrs='')=>`<button type="button" class="${cls}" data-act="${a}" ${attrs}>${label}</button>`;
  const action=(a,k,i='',cls='',attrs='')=>btn(a,(i?icon(i):'')+t(k),cls,attrs);
  const panel=s=>`<section class="sheet">${s}</section>`;
  const note=s=>`<span class="notice">${s}</span>`;
  const fmt=(v)=>new Intl.NumberFormat(locale(),{maximumFractionDigits:3}).format(v);
  const g=v=>fmt(v)+' g';
  const txt=v=>String(v??'').trim();
  const validHex=x=>/^#[0-9a-f]{6}$/i.test(x);
  const swatch=f=>validHex(f?.colorHex)?f.colorHex:'#adb6c4';
  const color=f=>f.colorName||f.name||f.colorHex||t('missing');
  const codeOf=r=>r.code??r.f.colorCode??'';
  const detail=r=>[r.f.brand,r.f.material,codeOf(r)].filter(Boolean).join(' · ');
  const wheel=(f,n)=>`<span class="spool${f?'':' bare'}" aria-hidden="true" style="--sp:${swatch(f)}"><i>${esc(n)}</i></span>`;
  const pill=f=>`<i class="paint" style="--sp:${swatch(f)}"></i>`;
  const desc=r=>`<span class="fdesc"><b>${esc(color(r.f))}</b><small>${esc(detail(r))}</small></span>`;
  const day=d=>new Date(d+'T12:00:00').toLocaleDateString(locale(),{day:'numeric',month:'long',year:'numeric'});
  const extras=['name','finish','hex','nozzle','bed'];
  const dateOK=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d));
  const names=['brand','name','material','colorName','colorCode','colorHex','finish','customFinishName','nozzleMin','nozzleMax','bedMin','bedMax'];
  const copyFilament=f=>Object.fromEntries(['id',...names].map(k=>[k,txt(f[k])]));
  const options=(vals,v,label)=>`<option value="">${label}</option>`+[...new Set(vals.filter(Boolean))].sort((a,b)=>a.localeCompare(b,locale(),{numeric:true})).map(x=>`<option value="${esc(x)}" ${x===v?'selected':''}>${esc(x)}</option>`).join('');
  const keyOf=(printer,n)=>printer+'_'+n;
  const slotKeys=new Set(printers.flatMap(p=>p.rows.flat().map(n=>keyOf(p.name,n))));
  const empty=()=>({version:1,loads:{},pieces:[]});
  const data=()=>state.workshop;
  const printer=()=>printers[model];
  const printerKey=()=> 'filamentos3d-printer:'+currentDbKey;
  function lastPrinter(){
    try{return Math.max(0,printers.findIndex(m=>m.name===localStorage.getItem(printerKey())))}
    catch{return 0}
  }
  const piece=()=>data().pieces.find(p=>p.id===activeId);
  let page='stock',model=0,slot=1,activeId=null,picker=null,editSlot=null,draft=null;
  let nav,pane,root,busy=false,dirty=false,photoBusy=false,epoch=0,exportUrl='',photoTask=0;
  function cleanExtras(r){
    return {extra:extras.filter(k=>r.extra?.includes(k)),note:txt(r.note),...(typeof r.code==='string'?{code:r.code}:{})};
  }
  function validate(v){
    const fail=()=>{throw new Error(t('invalidData'))};
    if(!v||v.version!==1||typeof (v.loads??{})!=='object'||Array.isArray(v.loads)||!Array.isArray(v.pieces??[]))fail();
    const check=r=>{
      if(!r||(r.extra!=null&&!Array.isArray(r.extra))||(r.code!=null&&typeof r.code!=='string')||
        (r.note!=null&&typeof r.note!=='string'))fail();
    };
    for(const [key,r] of Object.entries(v.loads||{})){
      check(r);
      if(!slotKeys.has(key)||typeof r.fid!=='string'||!r.fid)fail();
    }
    const ids=new Set();
    for(const p of v.pieces||[]){
      if(!p||!printers.some(m=>m.name===p.printer)||typeof p.id!=='string'||!p.id||ids.has(p.id)||typeof p.title!=='string'||!p.title.trim()||!dateOK(p.date)||
         !Array.isArray(p.rows)||!p.rows.length||(p.photo&&!safeImage({imageData:p.photo})))fail();
      ids.add(p.id);
      const positions=new Set();
      for(const r of p.rows){
        check(r);
        if(!r.f||typeof r.f.id!=='string'||!Number.isInteger(r.n)||!slotKeys.has(keyOf(p.printer,r.n))||positions.has(r.n)||
          (r.mass!=null&&(!Number.isFinite(r.mass)||r.mass<0)))fail();
        positions.add(r.n);
      }
    }
  }
  function load(v){
    if(v!=null)validate(v);
    const fresh=empty();
    for(const [key,r] of Object.entries(v?.loads||{}))fresh.loads[key]={fid:r.fid,...cleanExtras(r)};
    fresh.pieces=(v?.pieces||[]).map(p=>({id:p.id,title:p.title,date:p.date,printer:p.printer,photo:p.photo||'',
      rows:p.rows.map(r=>({n:r.n,f:copyFilament(r.f),mass:r.mass??null,...cleanExtras(r)}))}));
    state.workshop=fresh;
    // Do not leave another account's code suggestions in the document.
    $('colorCodeOptions')?.replaceChildren();
    if(page!=='stock')page=page==='rack'?'rack':'history';
    model=lastPrinter();slot=1;activeId=null;resetEditors();releaseExport();
  }
  function relink(id,next){
    for(const [key,r] of Object.entries(data().loads)){
      if(r.fid!==id)continue;
      if(next)r.fid=next;
      else delete data().loads[key];
    }
  }
  function loaded(n){
    const row=data().loads[keyOf(printer().name,n)];
    const f=row&&state.filaments.find(x=>x.id===row.fid);
    return f?{n,f,...cleanExtras(row)}:null;
  }
  const slots=()=>printer().rows.flat().sort((a,b)=>a-b).map(loaded).filter(Boolean);
  function allCodes(){
    return [...new Set([...state.filaments.map(f=>txt(f.colorCode)),...Object.values(data().loads).map(r=>txt(r.code)),
      ...data().pieces.flatMap(p=>p.rows.map(r=>txt(codeOf(r))))].filter(Boolean))].sort((a,b)=>a.localeCompare(b,locale(),{numeric:true}));
  }
  function refreshCodes(){
    $('colorCodeOptions').innerHTML=allCodes().map(c=>`<option value="${esc(c)}"></option>`).join('');
  }
  function field(k,v=''){
    const range=(a,b)=>[a,b].filter(x=>x!=null&&x!=='').join('–');
    const f=v;
    if(k==='finish')return f.finish||f.customFinishName?finishLabel(f.finish,txt(f.customFinishName)):'';
    if(k==='hex')return validHex(f.colorHex)?f.colorHex:'';
    if(k==='name')return f.name;
    const temps=k==='nozzle'?range(f.nozzleMin,f.nozzleMax):range(f.bedMin,f.bedMax);
    return temps?temps+' °C':'';
  }
  function info(r){
    return [...(r.extra||[]).filter(k=>field(k,r.f)).map(k=>t(k)+' · '+field(k,r.f)),...(r.note?[r.note]:[])];
  }
  function resetEditors(){
    picker=editSlot=draft=null;photoBusy=dirty=false;++photoTask;
  }
  function releaseExport(){
    ++epoch;
    if(exportUrl){URL.revokeObjectURL(exportUrl);exportUrl=''}
  }
  function isEditing(){return !!(busy||draft||editSlot||picker)}
  async function commit(next){
    if(isReadOnly()||busy)return false;
    const old=data();busy=true;state.workshop=next;
    root.inert=true;nav.inert=true;
    try{await saveState();return data()===next}
    catch(err){
      if(data()===next)state.workshop=old;
      void window.FilamentDiagnostics?.log('Filamentos 3D · v4',err);
      alert(t('failed'));return false;
    }finally{busy=false;root.inert=false;nav.inert=false}
  }
  function plus(n,active=false,filled=false){
    return btn('more',icon(active?'x':'plus'),'more'+(filled?' filled':''),`data-n="${n}" aria-expanded="${active}" aria-label="${t('more')} · ${t('position')} ${n}" title="${t('more')}"`);
  }
  function editor(r,forPiece){
    const val=codeOf(r),codes=allCodes(),n=r.n;
    const items=extras.filter(k=>field(k,r.f)).map(k=>`<label class="opt"><input type="checkbox" data-extra="${k}" data-n="${n}" ${r.extra.includes(k)?'checked':''}><span>${t(k)} · ${esc(field(k,r.f))}</span></label>`).join('');
    return `<div class="morefields" data-fields="${n}">
      <div class="rowtitle"><h2>${t('more')} · ${n}</h2>${pill(r.f)}</div>
      <label class="fsfield">${t('code')}
        <input autocomplete="off" type="text" data-code="${n}" maxlength="64" placeholder="${t('codeHint')}" value="${esc(val)}" list="colorCodeOptions">
      </label>
      ${codes.length?`<label class="fsfield"><select data-codelist="${n}" aria-label="${t('savedCodes')}">${options(codes,'',t('savedCodes'))}</select></label>`:''}
      ${items?`<div class="options">${items}</div>`:''}
      <label class="fsfield">${t('note')}<textarea rows="2" maxlength="500" data-note="${n}" placeholder="${t('notesHint')}">${esc(r.note)}</textarea></label>
      ${note(t(forPiece?'recordOnly':'defaults'))}
      ${forPiece?'':`<div class="factions">${action('close','cancel')}${action('keep','save','check','prime')}</div>`}
    </div>`;
  }
  function chooser(){
    const {brand,material,code}=picker;
    const byBrand=state.filaments.filter(f=>!brand||f.brand===brand);
    const byMat=byBrand.filter(f=>!material||f.material===material);
    const candidates=byMat.filter(f=>!code||f.colorCode===code);
    const sel=(k,vals,value,label)=>`<label class="fsfield">${t(k)}<select data-filter="${k}">${options(vals,value,t(label))}</select></label>`;
    const filt=sel('brand',state.filaments.map(f=>f.brand),brand,'all')+
      sel('material',byBrand.map(f=>f.material),material,'all')+
      (byMat.some(f=>f.colorCode)?sel('code',byMat.map(f=>f.colorCode),code,'allCodes'):'');
    const chosen=loaded(slot);
    const list=candidates.map(f=>{
      const match=chosen?.f.id===f.id;
      const more=[f.name!==color(f)?f.name:'',field('finish',f)].filter(Boolean).join(' · ');
      return btn('assign',pill(f)+`<span class="fdesc"><b>${esc(color(f))}</b><small>${esc(detail({f}))}</small>${more?`<small>${esc(more)}</small>`:''}</span><span class="mass">${g(totals(f).remaining)}${match?`<small>${t('current')}</small>`:''}</span>`,'fline'+(match?' on':''),`data-fid="${esc(f.id)}"`);
    }).join('');
    return `<div class="picker" id="fr-picker"><div class="rowtitle"><h2>${t('position')} ${slot}</h2>${action('close','close','x','clearpad')}</div>
      ${state.filaments.length?`<div class="filters4">${filt}</div><div class="choices">${list||note(t('noResults'))}</div>`:note(t('first'))+action('stock','goStock','','alt full')}
      ${chosen?action('clear','clear','','danger full'):''}</div>`;
  }
  function rack(){
    const m=printer(),r=loaded(slot),f=r?.f,stock=f?totals(f):null,locked=isReadOnly(),has=slots().length>0;
    const sel=`<div class="rowtitle"><h1>${t('rack')}</h1><span class="quicklabel">Bambu Lab</span></div>
      <div class="modset" role="group" aria-label="${t('printer')}">${printers.map((p,i)=>
        btn('printer',p.name+`<small>${p.label||p.rows.flat().length+' '+t('positions').toLowerCase()}</small>`,i===model?'on':'',`data-model="${i}" aria-pressed="${i===model}"`)).join('')}</div>`;
    const focus=`<div class="focus" aria-live="polite">
      <div class="tag" style="--sp:${swatch(f)}">${slot}</div>
      <div><small>${t('position')} ${slot}${f?.brand?' · '+esc(f.brand):''}</small>
      <strong>${f?esc(color(f)):t('blank')}</strong>
      <small>${f?esc([f.material,codeOf(r)||t('noCode')].filter(Boolean).join(' · ')):locked?t('readonly'):t(state.filaments.length?'choose':'first')}</small></div>
      ${stock?`<div class="stock"><small>${icon('lock')} ${t('available')}</small><strong>${g(stock.remaining)}</strong><small>${stock.rolls} ${t(stock.rolls===1?'spool':'spools')}</small></div>`:''}</div>`;
    const rackSlot=n=>{
      const row=loaded(n),sp=row?.f,amt=sp?g(totals(sp).remaining):'',name=sp?color(sp):t('blank');
      const label=[t('position')+' '+n,name,row?detail(row):'',amt].filter(Boolean).join(' · ');
      const content=wheel(sp,n)+`<b>${esc(name)}</b><small>${amt||(!locked?t('chooseFilament'):'—')}</small>`;
      return `<div class="slot${slot===n?' picked':''}">
        ${btn('slot',content,'slotcap',`data-slot="${n}" aria-label="${esc(label)}" aria-pressed="${slot===n}"`)}
        ${sp&&!locked?plus(n,editSlot?.n===n,!!(row.note||row.extra.length||row.code!=null)):''}
      </div>`;
    };
    const grid=`<div class="rack ${m.style}" role="group" aria-label="${m.name}" style="--n:${m.rows.at(-1).length}">${m.rows.map(row=>`<div class="rackrow">${row.map(rackSlot).join('')}</div>`).join('')}</div>`;
    const lines=r?info(r).map(x=>`<small class="note-text">${esc(x)}</small>`).join(''):'';
    const extra=editSlot?editor(editSlot,false):picker?chooser():'';
    const tools=`<div class="factions">${locked?'':action('new','new','camera','prime',has?'':'disabled')}${action('history','archive','history','alt')}</div>`;
    const latest=data().pieces.find(p=>p.printer===m.name);
    return panel(sel+focus+grid+(!extra&&lines?`<div class="slotnotes">${lines}</div>`:'')+extra+tools+
      (!has&&!locked?note(t('noLoads')):''))
      +(latest?mini(latest,true):'');
  }
  function weight(rows,withTotal=false){
    const known=rows.filter(r=>r.mass!=null);
    if(!known.length)return t('unweighed');
    return g(known.reduce((sum,r)=>sum+r.mass,0))+(known.length!==rows.length?' '+t('partial'):withTotal?' '+t('total'):'');
  }
  function grouped(rows){
    const by=new Map();
    for(const r of rows){
      const k=JSON.stringify([r.f.id,norm(codeOf(r))]);
      if(!by.has(k))by.set(k,[]);
      by.get(k).push(r);
    }
    return [...by.values()].map(list=>{
      const ns=list.map(r=>r.n),multiple=ns.length>1;
      const details=list.flatMap(r=>info(r).map(s=>(multiple?'#'+r.n+' · ':'')+s));
      if(multiple)details.unshift(...list.map(r=>'#'+r.n+' · '+(r.mass==null?'—':g(r.mass))));
      return {row:list[0],ns,details,mass:list.every(r=>r.mass==null)?'—':weight(list)};
    });
  }
  function photo(p,cls='photoframe'){
    return p.photo?`<img class="${cls}" loading="lazy" alt="${t('photo')}" src="${p.photo}">`:`<span class="${cls} placeholder">${icon('photo')}${cls==='photoframe'?t('noPic'):''}</span>`;
  }
  function mini(p,last=false){
    const rs=grouped(p.rows);
    return btn('open',photo(p,'thumb')+`<span class="minitxt"><small>${last?t('last'):day(p.date)}</small>
      <span class="minititle">${esc(p.title)}</span><small>${p.printer} · ${rs.length} ${t(rs.length===1?'color':'colors')} · ${weight(p.rows)}</small></span>
      <span class="dots">${rs.map(x=>pill(x.row.f)).join('')}</span>${icon('right')}`,'fmini',`data-id="${esc(p.id)}"`);
  }
  function history(){
    return `<div class="flex"><h1>${t('archive')}</h1>${isReadOnly()?'':action('new','new','camera','prime')}</div>`+
     (data().pieces.map(p=>mini(p)).join('')||panel(`<p class="empty4">${t('empty')}</p>`+action('rack','rack','back','alt full')));
  }
  function view(){
    const p=piece();
    const lines=grouped(p.rows).map(({row,ns,details,mass})=>`<div class="fline">
       ${wheel(row.f,ns.length>1?'':ns[0])}<span class="fdesc"><b>${esc(color(row.f))}</b><small>${esc(detail(row))}</small>
       ${ns.length>1?`<small>${t('positions')} ${ns.join(', ')}</small>`:''}
       ${details.map(s=>`<small class="note-text">${esc(s)}</small>`).join('')}</span>
       <span class="mass">${mass}</span></div>`).join('');
    return panel(action('history','archive','back','return')+`<div class="phead">
       <div class="fblock"><h1>${esc(p.title)}</h1><small>${p.printer} · ${day(p.date)}</small></div>
       ${action('export','export','down','alt')}</div>
       ${p.photo?photo(p):''}<div class="midsum"><h2>${t('used')}</h2><strong>${weight(p.rows)}</strong></div>${lines}
       <div class="factions">${action('rack','rack')}${isReadOnly()?'':action('edit','edit','edit','prime')}</div>
       ${isReadOnly()?'':action('remove','remove','','danger full')}`);
  }
  function startRecord(edit=false){
    if(isReadOnly())return;
    if(!edit&&!slots().length){go('rack');showToast(t('noLoads'));return}
    const base=edit?piece():{title:'',printer:printer().name,photo:'',date:dateToday(),rows:slots()};
    draft={...base,from:page,rows:base.rows.map(r=>({
      n:r.n,f:copyFilament(r.f),...cleanExtras(r),on:edit,open:false,
      amount:r.mass==null?'':String(r.mass).replace('.',locale().startsWith('en')?'.':',')
    }))};
    page='record';dirty=false;picker=editSlot=null;render();up();
  }
  function mass(s){
    const value=txt(s).replace(',','.');
    if(!value)return null;
    if(!/^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/.test(value))return NaN;
    const num=Number(value);
    return num<=1e9?num:NaN;
  }
  function rowsForSave(){
    return draft.rows.filter(r=>r.on).map(r=>({n:r.n,f:copyFilament(r.f),mass:mass(r.amount),...cleanExtras(r)}));
  }
  function updateMass(){
    if(!draft)return false;
    const rows=rowsForSave(),valid=rows.every(r=>r.mass==null||Number.isFinite(r.mass));
    $('fr-total').textContent=!rows.length?'0 g':valid?weight(rows):t('invalid');
    const ok=!!(draft.title.trim()&&dateOK(draft.date)&&rows.length&&valid&&!photoBusy&&!busy);
    pane.querySelector('[data-act=save]').disabled=!ok;
    return ok;
  }
  function record(){
    const d=draft;
    const rows=d.rows.map(r=>`<div class="record-row">
      <div class="fline">
        <label class="togglep"><input type="checkbox" data-use="${r.n}" aria-label="${t('use')} ${r.n}" ${r.on?'checked':''}>
        ${wheel(r.f,r.n)}${desc(r)}</label>
        <label class="weigh" ${r.on?'':'hidden'}><input data-mass="${r.n}" type="text" inputmode="decimal" maxlength="14" aria-label="${t('grams')} · ${r.n}" placeholder="${t('optional')}" value="${esc(r.amount)}">g</label>
        ${plus(r.n,r.open,!!(r.note||r.extra.length||r.code!=null))}
      </div>
      ${r.open?editor(r,true):''}
    </div>`).join('');
    return panel(`<div class="phead"><div><h1>${t(d.id?'edit':'new')}</h1><small>Bambu Lab ${d.printer}</small></div>
      ${action('cancel','cancel','','clearpad')}</div>
      <div class="fieldpic">${photoBusy?`<span class="placeholder photoframe">${t('processing')}</span>`:photo(d)}
        <div class="photoact">${action('photo','gallery','photo')}${action('shot','shot','camera')}
        ${d.photo?action('clearPic','clearPic','','clearpad danger'):''}</div>
      </div>
      <div class="piece-head filename">
        <label class="fsfield">${t('title')}<input id="fr-title" type="text" required maxlength="100" value="${esc(d.title)}" placeholder="${t('title')}"></label>
        <label class="fsfield">${t('date')}<input id="fr-date" type="date" required value="${esc(d.date)}"></label>
      </div>
      <div class="midsum"><h2>${t('selected')}</h2><strong id="fr-total" aria-live="polite"></strong></div>
      ${note(t('advice'))}${rows}
      <div class="factions">${action('cancel','cancel')}${action('save','savePrint','check','prime','disabled')}</div>`);
  }
  // Build a single PNG locally. Measure text first so long codes and notes
  // have room, and fit both portrait and landscape photos without cropping.
  function readImage(src){
    return new Promise((resolve,reject)=>{
      const pic=new Image();pic.onload=()=>resolve(pic);pic.onerror=reject;pic.src=src;
    });
  }
  async function encodePhoto(file){
    const src=URL.createObjectURL(file);
    try{
      const img=await readImage(src),cv=document.createElement('canvas');
      const scale=Math.min(1,1280/Math.max(img.width,img.height));
      cv.width=Math.max(1,Math.round(img.width*scale));cv.height=Math.max(1,Math.round(img.height*scale));
      const ctx=cv.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0,cv.width,cv.height);
      let url=cv.toDataURL('image/jpeg',.82);
      if(url.length>720000)url=cv.toDataURL('image/jpeg',.65);
      if(!url.startsWith('data:image/jpeg;base64,')||url.length>980000)throw Error('photo');
      return url;
    }finally{URL.revokeObjectURL(src)}
  }
  async function readPhoto(e){
    const file=e.target.files?.[0];e.target.value='';
    if(!file||!draft||isReadOnly())return;
    const token=++photoTask,d=draft;
    photoBusy=true;render();
    try{
      const image=await encodePhoto(file);
      if(draft===d&&token===photoTask){d.photo=image;dirty=true}
    }catch(err){
      if(draft===d&&token===photoTask)alert(t('badPhoto'));
    }finally{
      if(draft===d&&token===photoTask){photoBusy=false;render()}
    }
  }
  async function drawCard(p){
    const img=p.photo?await readImage(p.photo):null;
    const cv=document.createElement('canvas'),c=cv.getContext('2d'),ink='#17243a',sub='#566982',blue='#245bdc',line='#dfe5ef';
    const font=(size,w=400)=>w+' '+size+'px Inter, Arial, sans-serif';
    function wrap(value,size,w,maxWidth){
      if(!value)return [];
      c.font=font(size,w);
      const lines=[];
      for(const paragraph of value.split(/\r?\n/)){
        let line='';
        for(const word of paragraph.split(/\s+/)){
          const test=line?line+' '+word:word;
          if(c.measureText(test).width<=maxWidth){line=test;continue}
          if(line)lines.push(line);
          line='';
          for(const ch of word){
            if(c.measureText(line+ch).width>maxWidth){lines.push(line);line=''}
            line+=ch;
          }
        }
        if(line)lines.push(line);
      }
      return lines;
    }
    const title=wrap(p.title,31,700,460);
    const top=184+Math.max(0,title.length-1)*36;
    const picH=img?Math.max(260,Math.min(660,Math.round(656*img.height/img.width))):0;
    const sectionY=img?top+picH+40:top+12;
    const groups=grouped(p.rows).map(({row,ns,details,mass})=>{
      const a=wrap(color(row.f),20,700,395),b=wrap(detail(row),16,400,398);
      const extra=details.flatMap(x=>wrap(x,15,400,530));
      const h=Math.max(80,a.length*25+b.length*21+30)+extra.length*21;
      return {row,ns,mass,a,b,extra,h};
    });
    const h=sectionY+53+groups.reduce((sum,r)=>sum+r.h,0);
    const scale=Math.min(2,Math.sqrt(12500000/(720*h)),7900/h);
    cv.width=Math.ceil(720*scale);cv.height=Math.ceil(h*scale);
    c.scale(scale,scale);
    function path(x,y,w,h,r){
      c.beginPath();
      if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
    }
    const rect=(x,y,w,h,r,col)=>{path(x,y,w,h,r);c.fillStyle=col;c.fill()};
    function label(str,x,y,size,weight=400,col=ink,align='left',max=650){
      c.font=font(size,weight);c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y,max);
    }
    const circ=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()};
    rect(0,0,722,h+2,0,'#fff');rect(32,26,38,38,12,'#16263f');label('F',51,46,22,700,'white','center');
    label('Filamentos 3D',82,46,19,700);label(t('archive'),688,46,16,400,sub,'right',300);
    rect(32,82,656,1,0,line);
    title.forEach((s,i)=>label(s,32,119+36*i,31,700,ink,'left',465));
    label(day(p.date),33,top-28,17,400,sub);
    rect(514,107,174,42,12,'#eaf1ff');label('Bambu Lab '+p.printer,601,129,17,700,blue,'center',165);
    if(img){
      c.save();path(32,top,656,picH,18);c.clip();rect(32,top,656,picH,0,'#f2f4f8');
      const sc=Math.min(656/img.width,picH/img.height);
      c.drawImage(img,360-img.width*sc/2,top+(picH-img.height*sc)/2,img.width*sc,img.height*sc);c.restore();
    }
    label(t('used'),32,sectionY,23,700,ink,'left',365);
    label(weight(p.rows,true),688,sectionY,21,700,blue,'right',276);
    let y=sectionY+29;
    for(const {row,ns,mass,a,b,extra,h} of groups){
      const mid=y+40;
      rect(32,y,656,1,0,line);rect(32,mid-16,38,32,9,'#eff3f9');
      label(ns.length>2?'×'+ns.length:ns.join('/'),51,mid+1,17,700,ink,'center',34);
      circ(105,mid,24,'#1f2c3b');circ(105,mid,21,swatch(row.f));
      for(let j=11;j<21;j+=1.55){c.beginPath();c.arc(105,mid,j,0,Math.PI*2);c.strokeStyle='#00000022';c.lineWidth=.48;c.stroke()}
      circ(105,mid,10,'#c3cad4');circ(105,mid,8.5,'#3c4756');circ(105,mid,6.4,'#f4f6fb');
      let base=y+28;
      for(const s of a){label(s,149,base,20,700);base+=25}
      for(const s of b){label(s,149,base,16,400,sub);base+=21}
      label(mass,688,mid,22,700,ink,'right',135);
      base=y+h-extra.length*21+2;
      for(const s of extra){label(s,149,base,15,400,sub);base+=21}
      y+=h;
    }
    return cv;
  }
  async function prepareExport(p,id){
    try{
      const canvas=await drawCard(p);
      if(id!==epoch)return;
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob)throw Error('PNG');
      if(id!==epoch)return;
      exportUrl=URL.createObjectURL(blob);
      const download=document.createElement('a');
      download.className='download';download.href=exportUrl;
      download.download=p.title.trim().replace(/[\\/:*?"<>|\u0000-\u001f]/g,'-')+'_'+p.date+'.png';
      download.innerHTML=icon('down')+t('download');
      const prev=document.createElement('img');prev.alt=p.title;prev.className='previmg';prev.src=exportUrl;
      $('fr-output').replaceChildren(download,prev);
    }catch(e){if(id===epoch)$('fr-output').textContent=t('retry')}
  }
  function exportView(){
    const id=epoch,p=piece();
    setTimeout(()=>{if(id===epoch)void prepareExport(p,id)},0);
    return panel(action('view','return','back','return')+`<div id="fr-output" aria-live="polite">${t('rendering')}</div>`);
  }
  function render(){
    if(!root)return;
    releaseExport();
    if(isReadOnly()&&(draft||editSlot||picker)){resetEditors();page='rack'}
    if((page==='view'||page==='export')&&!piece())page='history';
    const inStock=page==='stock';
    document.body.classList.toggle('work-mode',!inStock);
    root.hidden=inStock;
    const tab=inStock||page==='rack'?page:'history';
    for(const b of nav.querySelectorAll('button')){
      b.textContent=t(b.dataset.page);
      if(b.dataset.page===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
    }
    if(inStock){pane.replaceChildren();return}
    const status=`<div class="work-status">${isReadOnly()?`<span>${icon('lock')}${t('readonly')}</span>`:''}${btn('sync',icon('cloud')+`<span id="fr-sync"></span>`,'sync',`title="${t('sync')}"`)}</div>`;
    pane.innerHTML=({rack,history,view,record,export:exportView})[page]()+status;
    updateStatus();
    if(page==='record')updateMass();
    if(editSlot||draft)refreshCodes();
  }
  function updateStatus(){
    const el=$('fr-sync');
    if(el)el.textContent=$('cloudStatus').textContent||t('sync');
  }
  function up(){window.scrollTo(0,0)}
  function showEditor(){
    const el=pane.querySelector('.picker,.morefields');
    if(el)el.scrollIntoView({block:'nearest'});
  }
  function canLeave(){return !busy&&(!dirty||confirm(t('discard')))}
  function go(next){
    resetEditors();page=next;render();up();
  }
  async function assign(row){
    const loads={...data().loads},key=keyOf(printer().name,slot);
    if(row)loads[key]=row;else delete loads[key];
    if(await commit({...data(),loads})){resetEditors();render();up()}
  }
  async function savePiece(){
    if(!updateMass())return;
    const p={id:draft.id||uid(),printer:draft.printer,title:draft.title.trim(),date:draft.date,photo:draft.photo,rows:rowsForSave()};
    const pieces=draft.id?data().pieces.map(x=>x.id===p.id?p:x):[p,...data().pieces];
    if(await commit({...data(),pieces})){
      activeId=p.id;go('view');showToast(t('saved'));
    }
  }
  const editable=new Set(['assign','clear','keep','more','new','edit','photo','shot','clearPic','save','remove']);
  async function click(e){
    const b=e.target.closest('button');
    if(!b||b.disabled||busy)return;
    const {page:tab,act:a,n,model:i,slot:pos,fid,id}=b.dataset;
    if(tab){if(tab===page)return;if(canLeave())go(tab);return}
    if(isReadOnly()&&editable.has(a))return;
    switch(a){
      case 'stock':case 'sync':case 'history':case 'view':case 'rack':
        if(canLeave()){
          if(a==='sync'&&simpleView)setSimpleView(false);
          go(a==='sync'?'stock':a);
        }
        break;
      case 'printer':
        if(!canLeave())return;
        resetEditors();model=Number(i);slot=1;
        try{localStorage.setItem(printerKey(),printer().name)}catch{}
        render();break;
      case 'slot':{
        if(!canLeave())return;
        const open=picker&&slot===+pos;
        resetEditors();slot=+pos;
        if(!open&&!isReadOnly())picker={brand:'',material:'',code:''};
        render();showEditor();break;
      }
      case 'assign':
        if(!state.filaments.some(f=>f.id===fid))return;
        if(loaded(slot)?.f.id===fid){resetEditors();render();break}
        await assign({fid,extra:[],note:''});break;
      case 'clear':
        if(confirm(t('emptyOK')))await assign(null);break;
      case 'more':
        if(draft){
          const r=draft.rows.find(x=>x.n===+n);
          if(!r)return;
          r.open=!r.open;
          render();
          if(r.open)pane.querySelector(`[data-fields="${r.n}"]`)?.scrollIntoView({block:'nearest'});
        }else{
          if(!canLeave())return;
          const open=editSlot?.n===+n;
          resetEditors();slot=+n;
          if(!open)editSlot=loaded(slot);
          render();showEditor();
        }
        break;
      case 'keep':{
        if(!editSlot)return;
        const d=cleanExtras(editSlot);
        if(txt(d.code)===txt(editSlot.f.colorCode))delete d.code;
        await assign({fid:editSlot.f.id,...d});break;
      }
      case 'close':if(canLeave()){resetEditors();render()}break;
      case 'new':case 'edit':if(canLeave())startRecord(a==='edit');break;
      case 'open':if(canLeave()){activeId=id;go('view')}break;
      case 'photo':case 'shot':$(a==='photo'?'f3d-file':'f3d-shot').click();break;
      case 'clearPic':++photoTask;photoBusy=false;draft.photo='';dirty=true;render();break;
      case 'cancel':if(canLeave())go(draft.from);break;
      case 'save':await savePiece();break;
      case 'export':go('export');break;
      case 'remove':
        if(confirm(t('removeOK'))&&await commit({...data(),pieces:data().pieces.filter(p=>p.id!==activeId)})){
          activeId=null;go('history');
        }
        break;
    }
  }
  function refreshRow(r){
    const check=pane.querySelector(`[data-use="${r.n}"]`);
    if(!check)return;
    const line=check.closest('.fline');
    line.querySelector('.fdesc small').textContent=detail(r);
    line.querySelector('.more').classList.toggle('filled',!!(r.note||r.extra.length||r.code!=null));
  }
  function fields(e){
    if(isReadOnly()||busy)return;
    const el=e.target,{filter,use,mass:weightN,extra,n,code,note:comment,codelist}=el.dataset;
    if(e.type==='change'&&filter&&picker){
      picker[filter]=el.value;
      if(filter==='brand')picker.material='';
      if(filter!=='code')picker.code='';
      render();return;
    }
    if(!(draft||editSlot))return;
    if(use!=null&&e.type==='change'&&draft){
      const r=draft.rows.find(x=>x.n===+use);
      r.on=el.checked;if(!r.on)r.open=false;
      dirty=true;render();return;
    }
    const pos=Number(n??code??comment??codelist??weightN);
    const r=editSlot||draft?.rows.find(x=>x.n===pos);
    if(el.id==='fr-title')draft.title=el.value;
    else if(el.id==='fr-date')draft.date=el.value;
    else if(weightN!=null&&r){
      r.amount=el.value;
      el.setAttribute('aria-invalid',String(Number.isNaN(mass(el.value))));
    }else if(code!=null&&r)r.code=el.value;
    else if(codelist!=null&&r&&el.value){
      r.code=el.value;pane.querySelector(`[data-code="${pos}"]`).value=el.value;el.value='';
    }else if(comment!=null&&r)r.note=el.value;
    else if(extra&&r&&e.type==='change'){
      r.extra=r.extra.filter(k=>k!==extra);
      if(el.checked)r.extra.push(extra);
    }else return;
    dirty=true;
    if(r&&draft){
      if(!r.on&&r.open){
        r.on=true;
        const cb=pane.querySelector('[data-use="'+r.n+'"]');
        cb.checked=true;cb.closest('.fline').querySelector('.weigh').hidden=false;
      }
      refreshRow(r);
    }
    if(draft)updateMass();
  }
  function boot(){
    root=$('f3d-design');pane=$('f3d-pane');nav=$('workNav');nav.hidden=false;
    nav.addEventListener('click',click);pane.addEventListener('click',click);
    pane.addEventListener('input',fields);pane.addEventListener('change',fields);
    for(const id of ['f3d-file','f3d-shot'])$(id).addEventListener('change',readPhoto);
    new MutationObserver(updateStatus).observe($('cloudStatus'),{childList:true,subtree:true,characterData:true});
    window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue=''}});
  }
  return {empty,load,validate,boot,render,isEditing,relink,refreshCodes};
})();
