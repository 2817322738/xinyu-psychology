function downloadFile(text,name,mime){
  const url=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}));
  let link=document.createElement('a');link.download=name.replace(/[\\/:?*"<>|]/g,'_');link.href=url;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function ask(title,explanation,action){
  const d=$('#confirm');
  d.innerHTML=`<div class="heading"><h2 id="confirm-title">${e(title)}</h2></div><p>${e(explanation)}</p><form method="dialog" class="modal-footer"><button type="submit" value="no" class="secondary">取消</button><button type="submit" value="yes" class="primary">${e(action)}</button></form>`;
  d.returnValue='';d.showModal();
  return new Promise(r=>d.addEventListener('close',()=>r(d.returnValue==='yes'),{once:true}));
}
const validPicture=s=>typeof s==='string'&&/^data:image\/(png|webp|jpeg|gif|avif);base64,[a-zA-Z0-9+/=\s]+$/i.test(s);
function extractCover(html){
  // COCO Foil's offline player embeds its card packs as JSON with the id "cards".
  let data=html.match(/<script\b[^>]*\bid=["']cards["'][^>]*>([\s\S]*?)<\/script>/i);
  if(data)try{
    const pack=JSON.parse(data[1])[0];
    if(validPicture(pack.images.face))return {cover:pack.images.face,name:pack.card?.name}
  }catch{}
  const img=html.match(/<img\b[^>]*?\bsrc=["'](data:image\/(?:webp|png|jpeg|avif|gif);base64,[A-Za-z0-9+/=]{500,})["']/i);
  return {cover:img?.[1]||''};
}
function fileAsData(file){
  return new Promise((resolve,reject)=>{
    let fr=new FileReader();fr.onerror=()=>reject(new Error('未能读取文件。'));fr.onload=()=>resolve(fr.result);fr.readAsDataURL(file);
  })
}
function showError(target,msg){let p=$('.error',target);p.textContent=msg;p.hidden=!msg}
function openEditor(c=null){
  let editing=!!c,seed=editing&&isSeed(c.id),itemId=c?.id||'local-'+crypto.randomUUID();
  let html=c?.html||'',cover=c?.cover||'',fileName=c?.fileName||'',picked=false;
  let selected=c?.subject||(subject(route)?route:'cognition');
  editor.innerHTML=`<div class="heading"><h2 id="editor-title">${c?'编辑闪卡':'导入闪卡'}</h2>${closeButton}</div>
    <form id="card-form">
    <label id="drop-target" class="drop">
      <input id="file" type="file" accept=".html,.htm,text/html" class="sr-only">
      ${icon('upload',22)}<strong id="file-title"></strong><span id="file-help"></span>
    </label>
    <p class="hint">仅打开可信来源的单文件 HTML。图片、脚本和样式需内嵌，也可以只保存文字笔记。</p>
    <div class="fields">
      <label>知识点<input name="title" required maxlength="90" value="${e(c?.title)}" placeholder="例如，测试效应"></label>
      <label>所属领域<select name="subject">${subjects.map(s=>`<option value="${s.id}" ${s.id===selected?'selected':''}>${s.name}</option>`).join('')}</select></label>
      <label>英文名称<input name="en" maxlength="160" value="${e(c?.en)}" placeholder="Testing Effect"></label>
      <label>学习日序号<input name="day" type="number" min="1" max="99999" step="1" value="${e(c?.day||'')}" placeholder="可选"></label>
    </div>
    <label>${seed?'补充笔记':'学习笔记'}<textarea rows="3" name="notes" placeholder="可粘贴原文、来源或关键词" maxlength="200000">${e(c?.notes)}</textarea></label>
    ${areaOptions(c||{subject:selected})}
    <div class="cover-select">
      <label class="secondary">${icon('cards',16)}选择封面图片<input id="new-cover" class="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif"></label>
      <span class="cover-note"></span><button type="button" id="clear-cover" hidden>移除</button>
    </div>
    <p class="error" role="alert" hidden></p>
    <div class="modal-footer">
    ${editing&&(!seed||changes.some(row=>row.id===itemId))?`<button type="button" class="danger" id="delete">${seed?'恢复原版':'删除'}</button>`:''}
    <button type="button" data-action="close" class="secondary">取消</button><button type="submit" class="primary" id="save">${editing?'保存更改':'收录到书架'}</button></div>
    </form>`;
  let form=$('#card-form'),file=$('#file'),target=$('#drop-target'),submit=$('#save');
  let customAreas=!!(c?.teachingAreas||c?.practice?.areas);
  $('.area-options',form).onchange=()=>{customAreas=true};
  form.elements.subject.onchange=()=>{
    if(customAreas)return;
    for(const input of form.querySelectorAll('[name="teachingAreas"]'))input.checked=input.value===form.elements.subject.value;
  };
  function update(){
    $('#file-title').textContent=fileName||'选择或拖入 HTML 闪卡';
    $('#file-help').textContent=html?'点击替换原卡，保存后生效':'.html / .htm';
    $('.cover-note').textContent=cover?'已选封面':'默认使用领域图案';
    $('#clear-cover').hidden=!cover;
  }
  let serial=0;
  async function load(fileObj,asPicture=false){
    if(!fileObj)return;
    let seq=++serial;
    submit.disabled=true;showError(editor,'');
    try{
      if(asPicture){
        let uri=await fileAsData(fileObj);if(seq!==serial)return;
        if(!validPicture(uri))throw new Error('请选择 PNG、JPEG、WebP、AVIF 或 GIF 图片。');
        let img=new Image();img.src=uri;await img.decode();
        cover=uri;picked=true;
      }else{
        if(!/\.html?$/i.test(fileObj.name))throw new Error('请选择 .html 或 .htm 文件。');
        let raw=await fileObj.text();if(seq!==serial)return;
        if(!/<(?:!doctype|html|body|div|main|style|script|canvas|svg|section|article|p|button)\b/i.test(raw))throw new Error('文件中没有找到 HTML 内容，请检查导出格式。');
        let detected=extractCover(raw);
        html=raw;fileName=fileObj.name;
        if(!picked)cover=detected.cover||'';
        if(!editing&&!form.elements.title.value.trim())form.elements.title.value=String(detected.name||fileName.replace(/\.html?$/i,'')).slice(0,90);
      }
      update();
    }catch(err){showError(editor,err.message)}
    finally{if(seq===serial)submit.disabled=false}
  }
  update();
  file.onchange=()=>load(file.files[0]);
  $('#new-cover').onchange=ev=>load(ev.target.files[0],true);
  $('#clear-cover').onclick=()=>{cover='';picked=true;$('#new-cover').value='';update()};
  target.ondragover=ev=>{ev.preventDefault();target.classList.add('dropping')};
  target.ondragleave=()=>target.classList.remove('dropping');
  target.ondrop=ev=>{ev.preventDefault();target.classList.remove('dropping');load(ev.dataTransfer.files[0])};
  if($('#delete'))$('#delete').onclick=async()=>{
    let ok=await ask(seed?'恢复内置闪卡？':'删除这张闪卡？',seed?'这会移除额外添加的 HTML、封面和补充笔记，保留原始课程和作答。':'本机保存的这张卡、笔记和收藏记录都会删除。此操作无法撤销。',seed?'恢复原版':'删除');
    if(!ok)return;
    try{
      let state={...prefs};
      if(!seed){
        state.favorites=state.favorites.filter(x=>x!==itemId);
        if(state.last===itemId)state.last='';
        state.answers=Object.fromEntries(Object.entries(state.answers).filter(([key])=>!key.startsWith(itemId+'-')));
      }
      await save({remove:[itemId],state});prefs=state;
      changes=changes.filter(x=>x.id!==itemId);rebuild();editor.close();reader.close();render();toast(seed?'已恢复原版':'闪卡已删除');
    }catch(err){showError(editor,err.message)}
  };
  form.onsubmit=async ev=>{
    ev.preventDefault();let fields=new FormData(form),read=k=>String(fields.get(k)||'').trim();
    if(!read('title')){showError(editor,'请填写知识点名称。');return}
    if(!html&&!read('notes')&&!seed){showError(editor,'请选择一张 HTML 闪卡，或填写学习笔记。');return}
    submit.disabled=true;
    try{
      const row={id:itemId,subject:read('subject'),title:read('title'),en:read('en'),day:Number(read('day'))||null,notes:read('notes'),html,fileName,cover,created:editing?c.created||0:Date.now()};
      if(customAreas)row.teachingAreas=fields.getAll('teachingAreas');
      await save({rows:[row]});
      changes=[...changes.filter(x=>x.id!==itemId),row];rebuild();editor.close();
      if(editing){render();openReader(itemId,html?'original':panel)}
      else{navigate(row.subject);openReader(itemId)}
      toast(editing?'已保存更改':'已收录到'+subject(row.subject).name);
    }catch(err){showError(editor,err.message)}
    finally{submit.disabled=false}
  };
  editor.showModal();
}
function validBackup(raw){
  const parsed=JSON.parse(raw);
  if(parsed.format!=='psyche-v1'||!Array.isArray(parsed.changes)||!parsed.prefs)throw new Error('请选择本书架导出的 JSON 备份。');
  const ids=new Set();
  let rows=parsed.changes.map(obj=>{
    if(!obj||typeof obj.id!=='string'||(!isSeed(obj.id)&&!/^local-[0-9a-f-]{36}$/.test(obj.id))||ids.has(obj.id)||!subject(obj.subject)||!String(obj.title||'').trim())throw new Error('备份中有无法识别的条目。');
    ids.add(obj.id);
    let row={id:obj.id,subject:obj.subject,created:Number(obj.created)||0,day:Number(obj.day)||null};
    for(let key of ['title','en','notes','html','fileName','cover'])row[key]=String(obj[key]||'');
    if(Array.isArray(obj.teachingAreas))row.teachingAreas=teaching.areas.map(([id])=>id).filter(id=>obj.teachingAreas.includes(id));
    if(row.cover&&!validPicture(row.cover))throw new Error('备份中有不支持的图片。');
    return row;
  });
  let p=parsed.prefs;
  let favorites=(Array.isArray(p.favorites)?p.favorites:[]).filter(id=>ids.has(id)||isSeed(id));
  let answers=Object.fromEntries(Object.entries(p.answers||{}).filter(([k,v])=>/^[a-z0-9-]+-(?:[sqr]\d+|p[0-5])$/.test(k)&&(typeof v==='string'||Number.isInteger(v))));
  return {rows,favorites,answers,gardenDays:window.GardenReview?.clean(p.gardenDays)||[]};
}
function openSettings(){
  settings.innerHTML=`<div class="heading"><h2 id="settings-title">书架设置</h2>${closeButton}</div>
    <label class="motion-check"><span>悬停倾斜与星光</span><input id="motion" type="checkbox" ${prefs.motion?'checked':''}></label>
    <p class="hint">${reduceMotion.matches?'系统已开启减少动态效果，悬停动效已暂停。':'鼠标移入时，卡片会随指针转动。'}</p>
    <div class="data-panel"><h3>本地备份</h3>
    <p>手动导入的 HTML、封面、收藏、实践笔记和回答仅保存在当前浏览器。换浏览器或清理浏览数据前，请导出备份，并保留整个网站文件夹。</p>
    <div class="backup-tools"><button class="secondary" id="export">${icon('download',17)}导出备份</button>
      <label class="secondary">${icon('upload',17)}恢复备份<input class="sr-only" type="file" id="import-data" accept=".json,application/json"></label>
    </div></div>
    <p class="error" role="alert" hidden></p>`;
  $('#motion').onchange=ev=>{prefs.motion=ev.target.checked;setMotion();savePrefs()};
  $('#export').onclick=()=>{
    try{
      downloadFile(JSON.stringify({format:'psyche-v1',changes,prefs}),'心屿书架-'+new Date().toISOString().slice(0,10)+'.json','application/json')
    }catch(err){showError(settings,'无法打包备份，请检查浏览器可用内存。')}
  };
  $('#import-data').onchange=async ev=>{
    let file=ev.target.files[0];if(!file)return;
    try{
      let {rows,favorites,answers,gardenDays}=validBackup(await file.text());
      if(!await ask('合并备份？',`将导入 ${rows.length} 条本地记录，合并收藏，并用备份中的同一条目和回答覆盖当前版本。请确认文件来自你信任的来源。`,'合并'))return;
      let state={...prefs,favorites:[...new Set([...prefs.favorites,...favorites])],answers:{...prefs.answers,...answers}};
      if(window.GardenReview)state.gardenDays=window.GardenReview.clean([...window.GardenReview.clean(prefs.gardenDays),...gardenDays]);
      await save({rows,state});
      let map=new Map([...changes,...rows].map(row=>[row.id,row]));changes=[...map.values()];
      prefs=state;window.GardenReview?.update();rebuild();settings.close();render();toast('备份已合并');
    }catch(err){showError(settings,err instanceof SyntaxError?'备份格式无效，请选择书架导出的 JSON。':err.message)}
    finally{ev.target.value=''}
  };
  settings.showModal();
}
