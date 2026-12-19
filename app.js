const MAKES = [
  ["Toyota","تويوتا"],["Hyundai","هيونداي"],["Nissan","نيسان"],["Kia","كيا"],["Renault","رينو"],["Chevrolet","شيفروليه"],["MG","إم جي"],["Mitsubishi","ميتسوبيشي"],["Volkswagen","فولكس فاجن"],["Fiat","فيات"],["Chery","شيري"],["Jetour","جيتور"],["Soueast","ساوايست"],["Peugeot","بيجو"],["Citroen","ستروين"],["Subaru","سوبارو"],["Honda","هوندا"]
];
const brandSelect = document.getElementById('brand');
const yearSelect = document.getElementById('year');
MAKES.forEach(([en,ar]) => { const o=document.createElement('option'); o.value=en; o.textContent=`${ar} — ${en}`; brandSelect.appendChild(o); });
for(let y=2026;y>=1990;y--){const o=document.createElement('option');o.value=y;o.textContent=y;yearSelect.appendChild(o);}
let vehicleDB = {vehicles:[]};
fetch('./data/vehicles.json').then(r=>{if(!r.ok)throw new Error('تعذر تحميل قاعدة البيانات');return r.json();}).then(d=>{vehicleDB=d;}).catch(()=>{document.getElementById('result').classList.add('show');document.getElementById('result').innerHTML='<p class="error">تعذر تحميل قاعدة بيانات السيارات. تأكد من رفع مجلد data مع ملفات الموقع.</p>';});
const form=document.getElementById('carForm');
const result=document.getElementById('result');
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function showResult(html){result.innerHTML=html;result.classList.add('show');result.scrollIntoView({behavior:'smooth',block:'nearest'});}
form.addEventListener('submit',e=>{
 e.preventDefault();
 const make=brandSelect.value, model=document.getElementById('model').value.trim(), year=Number(yearSelect.value), engine=document.getElementById('engine').value.trim(), mileage=document.getElementById('mileage').value;
 const record=vehicleDB.vehicles.find(v=>v.market==='Egypt'&&v.make.toLowerCase()===make.toLowerCase()&&v.model.toLowerCase()===model.toLowerCase()&&v.year===year&&((v.engineCode&&engine.toLowerCase().includes(v.engineCode.toLowerCase()))||v.engine.toLowerCase()===engine.toLowerCase()));
 const mileageText={under100:'أقل من 100 ألف كم','100to200':'من 100 إلى 200 ألف كم',over200:'أكثر من 200 ألف كم'}[mileage];
 if(!record){showResult(`<span class="status">لا توجد مطابقة موثقة حتى الآن</span><h3>لم نعثر على سجل مطابق لبيانات سيارتك</h3><p>السيارة: <b>${esc(make)} ${esc(model)} ${year}</b> — المحرك: ${esc(engine)}</p><p class="muted">لن نخمن لزوجة الزيت أو نوع سائل التبريد. نحتاج كتالوج النسخة المطابقة أو بيانات رسمية من الشركة المصنعة لإضافة التوصية.</p><p class="small">عداد الكيلومترات: ${esc(mileageText)}. هذه المعلومة لا تغيّر اللزوجة وحدها.</p>`);return;}
 if(record.status!=='verified'){
  showResult(`<span class="status">السجل قيد المراجعة</span><h3>بيانات سيارتك موجودة، لكن التوصية لم تُعتمد بعد</h3><p>${esc(record.make)} ${esc(record.model)} ${record.year} — ${esc(record.engine)} ${record.engineCode?'('+esc(record.engineCode)+')':''}</p><div class="result-grid"><div class="result-item"><b>زيت المحرك</b><span class="muted">${record.oil?.viscosity?esc(record.oil.viscosity):'لم يتم اعتماد اللزوجة بعد'}</span></div><div class="result-item"><b>سائل التبريد</b><span class="muted">${record.coolant?.specification?esc(record.coolant.specification):'لم يتم اعتماد المواصفة بعد'}</span></div></div><p class="small">عداد الكيلومترات: ${esc(mileageText)}. لا نغيّر اللزوجة تلقائيًا بسبب المسافة المقطوعة.</p><p class="small">مصدر التحقق: ${esc(record.source?.title||'غير مسجل')}</p>`);return;
 }
 const oil=record.oil||{},coolant=record.coolant||{};
 showResult(`<span class="status">سجل موثّق</span><h3>مواصفات السوائل المطابقة لسيارتك</h3><p>${esc(record.make)} ${esc(record.model)} ${record.year} — ${esc(record.engine)} ${record.engineCode?'('+esc(record.engineCode)+')':''}</p><div class="result-grid"><div class="result-item"><b>لزوجة الزيت</b>${esc(oil.viscosity||'غير مسجلة')}<p class="small">المواصفة: ${esc(oil.specification||'غير مسجلة')}</p><p class="small">السعة مع الفلتر: ${esc(oil.capacityWithFilterLitres??'غير مسجلة')} لتر</p></div><div class="result-item"><b>سائل التبريد</b>${esc(coolant.specification||'غير مسجلة')}<p class="small">النوع: ${esc(coolant.type||'غير مسجل')}</p><p class="small">السعة: ${esc(coolant.capacityLitres??'غير مسجلة')} لتر</p></div></div><p class="small">عداد الكيلومترات: ${esc(mileageText)}. راجع حالة المحرك وجدول الصيانة، ولا تغيّر مواصفة الزيت اعتمادًا على العداد وحده.</p>${record.source?.url?`<p><a class="btn outline" href="${esc(record.source.url)}" target="_blank" rel="noopener">عرض مصدر المواصفة</a></p>`:''}${record.affiliate?.oilProductUrl?`<p><a class="btn" href="${esc(record.affiliate.oilProductUrl)}" target="_blank" rel="noopener">منتج زيت متوافق</a></p>`:''}${record.affiliate?.coolantProductUrl?`<p><a class="btn" href="${esc(record.affiliate.coolantProductUrl)}" target="_blank" rel="noopener">سائل تبريد متوافق</a></p>`:''}`);
});
form.addEventListener('reset',()=>{setTimeout(()=>{result.classList.remove('show');result.innerHTML='';},0);});
// Simple bilingual switch for the primary navigation and finder labels.
document.getElementById('langToggle').addEventListener('click',()=>{
 const en=document.documentElement.lang==='ar';document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
 document.getElementById('langToggle').textContent=en?'العربية':'English';
 document.querySelector('.brand').innerHTML=en?'<span class="brand-mark">⚙</span> KARKARA':'<span class="brand-mark">⚙</span> KARKARA كركرة';
 document.querySelector('a[href="#about"]').textContent=en?'About':'عن كركرة';document.querySelector('a[href="#finder"]').textContent=en?'Find your oil':'اعرف زيت عربيتك';document.querySelector('a[href="#guides"]').textContent=en?'Fluid guide':'دليل السوائل';document.querySelector('a[href="#products"]').textContent=en?'Products':'المنتجات';
});
