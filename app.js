"use strict";
// Public simulation only. All descriptions, quantities, prices and order IDs below are invented demo fixtures.
const categories = [
 {id:"boards",label:"لوحات التطوير",code:"MCU"},{id:"sensors",label:"الحساسات",code:"SNS"},
 {id:"power",label:"الطاقة والتحكم",code:"PWR"},{id:"display",label:"الشاشات",code:"HMI"},
 {id:"lab",label:"أدوات التجربة",code:"LAB"}
];
const fixtures = Object.freeze([
 {id:"mcu-1", category:"boards", name:"لوحة تطوير ESP32", en:"ESP32 Dev Board", code:"DEMO-MCU-01", price:299, stock:14, spec:"Wi-Fi / Bluetooth", detail:"لوحة تطوير توضيحية لتجارب الأنظمة المدمجة والاتصال.", art:"mcu"},
 {id:"sns-1", category:"sensors", name:"حساس مسافة فوق صوتي", en:"Ultrasonic Sensor", code:"DEMO-SNS-01", price:49, stock:19, spec:"TRIG / ECHO", detail:"نموذج حساس لتجربة قياس المسافة في المشاريع التعليمية.", art:"ultra"},
 {id:"hmi-1", category:"display", name:"شاشة OLED صغيرة", en:"OLED Display", code:"DEMO-HMI-01", price:115, stock:7, spec:"I²C display", detail:"شاشة توضيحية لعرض القراءات وحالات النظام.", art:"screen"},
 {id:"pwr-1", category:"power", name:"وحدة تحكم بمحرك", en:"Motor Driver", code:"DEMO-PWR-01", price:95, stock:3, spec:"Motor interface", detail:"وحدة مرئية توضّح فكرة فصل التحكم عن الأحمال.", art:"motor"},
 {id:"lab-1", category:"lab", name:"لوحة تجارب Breadboard", en:"Breadboard", code:"DEMO-LAB-01", price:62, stock:16, spec:"Solderless", detail:"لوحة تركيب نموذجية للتجارب الأولية دون لحام.", art:"bread"},
 {id:"mcu-2", category:"boards", name:"لوحة Pico للتجارب", en:"Pico Dev Board", code:"DEMO-MCU-02", price:229, stock:0, spec:"Microcontroller", detail:"مثال توضيحي للوحة تطوير متحكم دقيق.", art:"pico"},
 {id:"sns-2", category:"sensors", name:"حساس حرارة ورطوبة", en:"Temperature Sensor", code:"DEMO-SNS-02", price:44, stock:8, spec:"Digital sensor", detail:"مثال تجريبي لعرض المواصفات والأقسام.", art:"temp"},
 {id:"pwr-2", category:"power", name:"وحدة تحويل جهد", en:"DC Converter", code:"DEMO-PWR-02", price:72, stock:5, spec:"DC power module", detail:"تصوير مبسط لوحدة طاقة للاستخدام التعليمي.", art:"buck"},
 {id:"lab-2", category:"lab", name:"مجموعة مقاومات", en:"Resistor Pack", code:"DEMO-LAB-02", price:29, stock:20, spec:"Assorted kit", detail:"عناصر مرئية تمثيلية لغرض اختبار الكتالوج.", art:"res"}
]);
const statuses = {pending:"بانتظار المراجعة",processing:"قيد التجهيز",complete:"مكتمل تجريبياً"};
const $$=s=>document.querySelector(s);
const cat=id=>categories.find(c=>c.id===id)?.label||"";
const money=n=>new Intl.NumberFormat("en-EG",{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const priceMarkup=n=>'<span class="price">'+money(n)+' <small>ج.م</small></span>';
let products=[],cart=new Map(),orders=[],sequence=1003,view="store",adminView="overview",lastOrder=null,timer=null;
function initState(){products=fixtures.map(p=>({...p}));cart=new Map();orders=[
 {id:"DEMO-1001",items:2,total:164,status:"complete",method:"استلام افتراضي"},
 {id:"DEMO-1002",items:3,total:247,status:"pending",method:"توصيل افتراضي"}
];sequence=1003;lastOrder=null;}
function rect(x,y,w,h,fill="#1F2937",stroke="none",r=3){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';}
function line(x1,y1,x2,y2,color="#64748B",width=2){return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>';}
function circle(x,y,r,fill,stroke="none",w=1){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';}
function chip(x,y,w,h){return rect(x,y,w,h,"#202938","#74839A",2)+rect(x+5,y+5,w-10,h-10,"#0F172A","#53627A",1)+circle(x+7,y+7,1.6,"#B7C8DF");}
function contacts(x,y,count,step,vertical=false){let s="";for(let i=0;i<count;i++)s+=circle(x+(vertical?0:i*step),y+(vertical?i*step:0),2.4,"#D9B663","#8F702D");return s;}
function board(x=20,y=27,w=160,h=96,fill="#174C50"){return rect(x+5,y+5,w,h,"#CAD5E1","none",9)+rect(x,y,w,h,fill,"#295C62",8)+circle(x+9,y+9,3.5,"#B4C8D3","#376B73")+circle(x+w-9,y+9,3.5,"#B4C8D3","#376B73")+circle(x+9,y+h-9,3.5,"#B4C8D3","#376B73")+circle(x+w-9,y+h-9,3.5,"#B4C8D3","#376B73");}
function art(kind){
 let content="";
 if(kind==="mcu"||kind==="pico"){
 const color=kind==="mcu"?"#123F55":"#236B58";content=board(27,30,150,90,color)+contacts(39,40,14,9.5)+contacts(39,110,14,9.5)+rect(63,50,62,46,"#D8E0EA","#95A3B3",4)+rect(68,54,52,10,"#A7B9C9","none",2)+chip(79,70,30,20)+rect(171,64,13,23,"#C1CDD8","#65748A",2)+rect(172,70,6,11,"#35465A","none",1)+rect(43,64,14,15,"#111B28","#82939F",2)+rect(135,58,23,14,"#233244","#879AA8",2)+rect(133,85,8,7,"#EFBC44","none",1);
 for(let i=0;i<5;i++)content+=line(55,47+i*11,63,47+i*11,"#7CA9A2",1)+line(125,52+i*9,133,52+i*9,"#7CA9A2",1);
 }else if(kind==="ultra"){content=board(23,35,154,78,"#146593")+circle(62,73,28,"#ADBDC9","#596F89",2)+circle(62,73,20,"#243446","#E1E8EF",3)+circle(138,73,28,"#ADBDC9","#596F89",2)+circle(138,73,20,"#243446","#E1E8EF",3)+rect(87,52,26,38,"#154354","#9BABB9",3)+contacts(84,108,4,10);for(let i=0;i<9;i++){content+=line(47,63+i*2.5,77,63+i*2.5,"#8295AB",.8)+line(123,63+i*2.5,153,63+i*2.5,"#8295AB",.8)}}
 else if(kind==="screen"){content=board(29,23,142,104,"#234963")+rect(40,34,120,76,"#071428","#8FA7C4",5)+line(51,49,99,49,"#3BA6D9",4)+line(51,59,139,59,"#55BDEA",2)+line(51,70,72,70,"#55BDEA",2)+line(74,70,88,86,"#55BDEA",2)+line(88,86,110,60,"#55BDEA",2)+line(110,60,146,82,"#55BDEA",2)+contacts(81,119,4,13)}
 else if(kind==="motor"){content=board(22,31,156,88,"#A64248")+rect(75,44,55,54,"#223447","#475569",4);for(let i=0;i<7;i++)content+=line(81+i*7,47,81+i*7,94,"#64748B",3);for(let i=0;i<4;i++)content+=rect(32+i*15,97,13,13,"#1E6D83","#B5CAD6",2)+circle(38+i*15,103,3,"#BBC8D3");content+=rect(145,42,22,40,"#165F49","#7A9C85",4)+contacts(150,48,4,8,true)}
 else if(kind==="bread"){content=rect(22,29,162,99,"#D0DBE6","none",8)+rect(17,24,162,99,"#FCFCFD","#BCC8D6",8)+line(25,37,170,37,"#D24F5C",2)+line(25,111,170,111,"#316DB7",2)+line(25,75,170,75,"#D2DBE6",6);for(let x=30;x<171;x+=9)for(const y of [46,53,60,66,84,91,98,104])content+=rect(x,y,2.6,2.6,"#66788B","none",.5)}
 else if(kind==="temp"){content=board(42,27,112,100,"#245B8B")+rect(60,38,75,66,"#36A7D1","#9DCDD9",8)+rect(66,43,63,12,"#2288B5","none",3);for(let x=71;x<129;x+=11)for(let y=60;y<96;y+=10)content+=rect(x,y,6.5,5,"#176D9B","none",1);content+=contacts(80,118,3,18)}
 else if(kind==="buck"){content=board(24,30,152,90,"#174760")+rect(63,48,45,45,"#192335","#8495A4",8)+circle(85,70,16,"#3D4654","#9FA8AB",3)+rect(125,46,25,23,"#254E72","#B8C9D8",3)+circle(137,57,5,"#CDDFE8","#8FA5BA")+rect(118,80,32,20,"#142738","#93A7B0",2)+rect(35,55,14,28,"#1D7F65","#92C9AF",2)+contacts(30,42,2,10,true)+contacts(166,87,2,10,true)}
 else { for(let i=0;i<4;i++){const y=36+i*24;content+=line(26,y,174,y,"#9AA8B9",3)+rect(67,y-7,66,14,"#C7A36E","#846A44",7)+rect(79,y-7,4,14,"#9B432E")+rect(89,y-7,4,14,"#583C2B")+rect(100,y-7,4,14,"#BC7A3E")+rect(120,y-7,4,14,"#CFB554")}}
 return '<svg viewBox="0 0 200 150" role="presentation" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
}
function stockMarkup(p){return p.stock===0?'<span class="stock-pill out">غير متوفر</span>':p.stock<=3?'<span class="stock-pill low">محدود · تجريبي</span>':'<span class="stock-pill">متوفر · تجريبي</span>';}
function cartRows(){return Array.from(cart.entries()).map(([id,qty])=>({p:products.find(p=>p.id===id),qty})).filter(x=>x.p&&x.qty>0);}
function totals(){const rows=cartRows();return {items:rows.reduce((a,b)=>a+b.qty,0),value:rows.reduce((a,b)=>a+b.qty*b.p.price,0)};}
function notify(msg){const t=$$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{t.hidden=true},2600);}
function updateCount(){ $$("#cart-count").textContent=String(totals().items); }
function renderCategories(){
 $$("#category-cards").innerHTML=categories.map(c=>'<button type="button" class="category-card" data-category="'+c.id+'" aria-pressed="'+($$("#category-filter").value===c.id)+'"><span class="category-symbol">'+c.code+'</span><span><strong>'+c.label+'</strong><small>'+products.filter(p=>p.category===c.id).length+' نماذج</small></span></button>').join("");
 document.querySelectorAll(".category-card").forEach(b=>b.classList.toggle("active",b.dataset.category===$$("#category-filter").value));
}
function renderStore(){
 const term=$$("#filter-search").value.trim().toLowerCase(),c=$$("#category-filter").value,stock=$$("#in-stock").checked,sort=$$("#sort").value;
 let entries=products.filter(p=>(c==="all"||c===p.category)&&(!stock||p.stock>0)&&[p.name,p.en,p.code,p.spec,cat(p.category)].join(" ").toLowerCase().includes(term));
 if(sort==="price-asc")entries.sort((a,b)=>a.price-b.price);else if(sort==="price-desc")entries.sort((a,b)=>b.price-a.price);else if(sort==="name")entries.sort((a,b)=>a.en.localeCompare(b.en));
 $$("#result-count").textContent=entries.length+" / "+products.length+" نموذج";
 $$("#no-results").hidden=entries.length!==0;
 $$("#product-grid").innerHTML=entries.map(p=>'<article class="product-card card"><button class="product-graphic" type="button" data-detail="'+p.id+'" aria-label="عرض '+p.name+'">'+stockMarkup(p)+art(p.art)+'</button><div class="product-info"><div class="product-meta"><span class="mono">'+p.code+'</span><span class="demo-label">DEMO</span></div><button type="button" class="product-title" data-detail="'+p.id+'">'+p.name+'</button><p class="product-desc">'+p.spec+' · '+cat(p.category)+'</p><div class="product-bottom">'+priceMarkup(p.price)+'<button class="btn primary" type="button" data-add="'+p.id+'" '+(p.stock===0?'disabled':'')+'>'+(p.stock===0?'غير متوفر':'＋ أضف للعربة')+'</button></div></div></article>').join("");
 renderCategories();
}
function clearFilters(){ $$("#filter-search").value="";$$("#category-filter").value="all";$$("#sort").value="featured";$$("#in-stock").checked=false;renderStore(); }
function setCategory(id){ $$("#category-filter").value=id;renderStore();$$("#catalog").scrollIntoView({block:"start"}); }
function add(id){const p=products.find(x=>x.id===id);if(!p)return;const n=cart.get(id)||0;if(n>=p.stock){notify("الكمية التجريبية القصوى متوفرة في العربة.");return;}cart.set(id,n+1);updateCount();notify("أضيفت إلى العربة التجريبية.");}
function adjust(id,delta){const p=products.find(x=>x.id===id);if(!p)return;const n=(cart.get(id)||0)+delta;if(n<=0)cart.delete(id);else if(n<=p.stock)cart.set(id,n);else notify("الكمية التجريبية لا تكفي.");updateCount();renderCart();}
function emptyCart(){return '<div class="empty card"><span class="section-kicker">EMPTY CART</span><h2>العربة فارغة</h2><p>استكشف الكتالوج التجريبي وأضف مكوناً.</p><button type="button" class="btn primary" data-view="store">تصفح المنتجات</button></div>';}
function summary(total,button){return '<aside class="summary card"><h2>ملخص الطلب التجريبي</h2><div class="summary-row"><span>عدد المكونات</span><b class="mono">'+totals().items+'</b></div><div class="summary-row"><span>قيمة المكونات</span>'+priceMarkup(total)+'</div><div class="summary-row"><span>رسوم تجريبية</span>'+priceMarkup(0)+'</div><div class="summary-row total"><span>الإجمالي التوضيحي</span>'+priceMarkup(total)+'</div>'+button+'<p class="small-note">لا تُحجز أو تُباع أي قطعة فعلية. جميع القيم للتوضيح فقط.</p></aside>';}
function renderCart(){
 const rows=cartRows();if(!rows.length){$$("#cart-content").innerHTML=emptyCart();return;}
 $$("#cart-content").innerHTML='<div class="flow-grid"><section class="card table-card"><h2>المكونات المحددة</h2><div class="table-wrap"><table><thead><tr><th>المكون</th><th>الكمية</th><th>الإجمالي</th><th>إزالة</th></tr></thead><tbody>'+rows.map(({p,qty})=>'<tr><td><b>'+p.name+'</b><span class="mono">'+p.code+'</span></td><td><div class="qty-controls"><button type="button" data-qty="'+p.id+'" data-delta="-1" aria-label="تقليل كمية '+p.name+'">−</button><b class="mono">'+qty+'</b><button type="button" data-qty="'+p.id+'" data-delta="1" aria-label="زيادة كمية '+p.name+'" '+(qty>=p.stock?'disabled':'')+'>＋</button></div></td><td class="mono">'+money(qty*p.price)+'</td><td><button type="button" class="remove-btn" data-remove="'+p.id+'">حذف</button></td></tr>').join("")+'</tbody></table></div></section>'+summary(totals().value,'<button type="button" class="btn primary" data-view="checkout">إتمام الطلب التجريبي ←</button>')+'</div>';
}
function renderCheckout(){
 if(lastOrder){$$("#checkout-content").innerHTML='<div class="card confirmation"><div class="confirmation-mark">✓</div><h2>تمت المحاكاة بنجاح</h2><span class="mono">'+lastOrder.id+'</span><p>لا يوجد دفع أو توصيل أو سجل حقيقي. يمكن مشاهدة هذا الطلب داخل لوحة العمليات التجريبية.</p><div>'+priceMarkup(lastOrder.total)+'</div><button class="btn primary" type="button" data-view="admin">عرض لوحة العمليات</button><button class="text-link" type="button" data-view="store">متابعة الاستكشاف</button></div>';return;}
 if(!cartRows().length){$$("#checkout-content").innerHTML=emptyCart();return;}
 $$("#checkout-content").innerHTML='<div class="flow-grid"><div class="card checkout-options"><h2>اختر سيناريو التوصيل التوضيحي</h2><p class="small-note">لا نطلب اسماً أو عنواناً أو رقم هاتف ولا نستخدم وسيلة دفع.</p><label class="option"><input type="radio" name="demo-method" value="pickup" checked>استلام افتراضي من نقطة تجريبية</label><label class="option"><input type="radio" name="demo-method" value="delivery">توصيل افتراضي دون عنوان</label><div class="filter-note"><span>i</span> ينشئ التأكيد سجلاً محلياً مؤقتاً فقط.</div></div>'+summary(totals().value,'<button type="button" class="btn primary" id="confirm-demo">تأكيد المحاكاة فقط</button>')+'</div>';
}
function confirmOrder(){
 const rows=cartRows(),t=totals();if(!rows.length)return;
 if(rows.some(({p,qty})=>p.stock<qty)){notify("عدّل الكمية التجريبية أولاً.");return;}
 const method=document.querySelector('input[name="demo-method"]:checked')?.value==="delivery"?"توصيل افتراضي":"استلام افتراضي";
 rows.forEach(({p,qty})=>p.stock-=qty);
 lastOrder={id:"DEMO-"+sequence++,items:t.items,total:t.value,status:"pending",method};orders.unshift(lastOrder);cart.clear();updateCount();renderCheckout();
}
function badge(status){return '<span class="badge '+(status==="complete"?"good":status==="pending"?"alert":"")+'">'+statuses[status]+'</span>';}
function ordersTable(edit=false){return '<div class="table-wrap"><table><thead><tr><th>رقم المحاكاة</th><th>العدد</th><th>الإجمالي (ج.م)</th><th>الحالة</th>'+(edit?'<th>سيناريو</th><th>محاكاة تغيير الحالة</th>':'')+'</tr></thead><tbody>'+orders.map(o=>'<tr><td><b class="mono">'+o.id+'</b><span class="small-note">سجل تجريبي</span></td><td class="mono">'+o.items+'</td><td class="mono">'+money(o.total)+'</td><td>'+badge(o.status)+'</td>'+(edit?'<td>'+o.method+'</td><td class="status-controls"><select data-order-status="'+o.id+'" aria-label="حالة '+o.id+'">'+Object.keys(statuses).map(s=>'<option value="'+s+'" '+(o.status===s?"selected":"")+'>'+statuses[s]+'</option>').join("")+'</select></td>':'')+'</tr>').join("")+'</tbody></table></div>';}
function renderAdmin(){
 document.querySelectorAll(".admin-nav").forEach(b=>{const active=b.dataset.admin===adminView;b.classList.toggle("is-active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 $$("#admin-heading").textContent=({overview:"نظرة عامة",inventory:"المخزون التجريبي",orders:"الطلبات التجريبية"})[adminView];
 const node=$$("#admin-content");
 if(adminView==="overview"){
 const kpis=[["قيمة مكتملة تجريبياً",money(orders.filter(o=>o.status==="complete").reduce((a,b)=>a+b.total,0))+" EGP","نتائج توضيحية فقط"],["طلبات مفتوحة",orders.filter(o=>o.status!=="complete").length,"محاكاة التدفق"],["تنبيهات الكمية",products.filter(p=>p.stock<=3).length,"المكونات المحدودة أو الصفرية"],["نماذج الكتالوج",products.length,"أصناف تركيبية"]];
 node.innerHTML='<div class="kpi-grid">'+kpis.map(k=>'<article class="card kpi"><p>'+k[0]+'</p><b>'+k[1]+'</b><small>'+k[2]+'</small></article>').join("")+'</div><div class="admin-grid"><section class="card admin-card"><h2>الطلبات التجريبية الأخيرة</h2>'+ordersTable()+'<button type="button" class="text-link" data-admin="orders">عرض الطلبات ←</button></section><section class="card admin-card"><h2>توزيع الكميات الافتراضية</h2>'+categories.map(c=>{const count=products.filter(p=>p.category===c.id).reduce((a,p)=>a+p.stock,0);return '<div class="bar-row"><span>'+c.label+'</span><progress value="'+count+'" max="100" aria-label="'+c.label+'"></progress><b class="mono">'+count+'</b></div>';}).join("")+'<button type="button" class="text-link" data-admin="inventory">عرض المخزون ←</button></section></div>';
 }else if(adminView==="inventory"){
 node.innerHTML='<div class="card admin-card"><h2>قائمة المخزون التجريبي</h2><p class="small-note">عدّل وحدات افتراضية لفهم تدفق إدارة المخزون. لا يتم إرسال أو حفظ بيانات خارج الذاكرة المحلية لهذه الصفحة.</p><div class="table-wrap"><table><thead><tr><th>المكون</th><th>الرمز</th><th>الكمية</th><th>الحالة</th><th>تعديل تجريبي</th></tr></thead><tbody>'+products.map(p=>'<tr><td><b>'+p.name+'</b></td><td class="mono">'+p.code+'</td><td class="mono">'+p.stock+'</td><td><span class="badge '+(p.stock<=3?"alert":"good")+'">'+(p.stock===0?"نفد افتراضياً":p.stock<=3?"محدود":"متاح")+'</span></td><td><div class="inventory-actions"><button class="mini-btn" type="button" data-inventory="'+p.id+'" data-stock-delta="-1" '+(p.stock===0?"disabled":"")+' aria-label="تقليل مخزون '+p.name+'">−1</button><button class="mini-btn" type="button" data-inventory="'+p.id+'" data-stock-delta="1" '+(p.stock>=99?"disabled":"")+' aria-label="زيادة مخزون '+p.name+'">＋1</button></div></td></tr>').join("")+'</tbody></table></div></div>';
 }else node.innerHTML='<div class="card admin-card"><h2>مسار الطلب</h2><p class="small-note">يمكن تغيير حالة الطلبات الافتراضية فقط؛ لن يتم إخطار أي طرف.</p>'+ordersTable(true)+'</div>';
}
function adjustStock(id,d){const p=products.find(x=>x.id===id);if(!p)return;p.stock=Math.max(0,Math.min(99,p.stock+d));if((cart.get(id)||0)>p.stock){if(p.stock===0)cart.delete(id);else cart.set(id,p.stock);updateCount();}renderAdmin();notify("تم تغيير الكمية الافتراضية فقط.");}
function openDetail(id){const p=products.find(x=>x.id===id);if(!p)return;$$("#detail-content").innerHTML='<div class="detail-grid"><div class="detail-art">'+art(p.art)+'</div><div class="detail-text"><span class="section-kicker">DEMO COMPONENT / SPECIFICATION</span><h2 id="detail-title">'+p.name+'</h2><p>'+p.detail+'</p><dl class="detail-specs"><dt>الفئة</dt><dd>'+cat(p.category)+'</dd><dt>الرمز</dt><dd class="mono">'+p.code+'</dd><dt>المواصفة</dt><dd>'+p.spec+'</dd><dt>الكمية الافتراضية</dt><dd class="mono">'+p.stock+'</dd></dl>'+priceMarkup(p.price)+'<button class="btn primary" type="button" data-add="'+p.id+'" '+(p.stock===0?"disabled":"")+'>＋ أضف للعربة</button><p class="small-note">الرسم المفاهيمي لا يمثل صورة المنتج الحقيقي.</p></div></div>';$$("#product-dialog").showModal();}
function showView(next,{focus=true}={}){
 if(!["store","cart","checkout","admin"].includes(next))return;
 if(next==="checkout"&&view!=="checkout")lastOrder=null;
 view=next;
 document.querySelectorAll(".view").forEach(s=>s.hidden=s.id!==next+"-view");
 document.querySelectorAll(".nav-btn").forEach(b=>{const active=b.dataset.view===(next==="checkout"?"cart":next);b.classList.toggle("is-active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(next==="store")renderStore();if(next==="cart")renderCart();if(next==="checkout")renderCheckout();if(next==="admin")renderAdmin();
 window.scrollTo({top:0,behavior:"instant"});if(focus){const h=$$("#"+next+"-view h1");if(h){if(!h.hasAttribute("tabindex"))h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}}
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.view){showView(d.view);return;}
 if(d.category){setCategory(d.category);return;}if(d.detail){openDetail(d.detail);return;}if(d.add){add(d.add);return;}
 if(d.qty){adjust(d.qty,Number(d.delta));return;}if(d.remove){cart.delete(d.remove);updateCount();renderCart();return;}
 if(d.admin){adminView=d.admin;renderAdmin();return;}
 if(d.inventory){adjustStock(d.inventory,Number(d.stockDelta));return;}
 switch(b.id){case "browse":$$("#catalog").scrollIntoView({block:"start"});$$("#catalog-title").focus({preventScroll:true});break;case "clear-filters":case "reset-empty":clearFilters();break;case "close-detail":$$("#product-dialog").close();break;case "confirm-demo":confirmOrder();break;case "reset-demo":initState();updateCount();renderAdmin();notify("تمت إعادة بيانات المحاكاة إلى البداية.");break;}
});
document.addEventListener("change",e=>{if(e.target.matches("#category-filter,#sort,#in-stock"))renderStore();else if(e.target.matches("[data-order-status]")){const o=orders.find(x=>x.id===e.target.dataset.orderStatus);if(o&&Object.hasOwn(statuses,e.target.value)){o.status=e.target.value;renderAdmin();notify("حُدّثت حالة المحاكاة.");}}});
$$("#filter-search").addEventListener("input",renderStore);
$$("#category-filter").innerHTML='<option value="all">جميع الفئات</option>'+categories.map(c=>'<option value="'+c.id+'">'+c.label+'</option>').join("");
$$("#hero-art").innerHTML=art("mcu");
initState();updateCount();showView("store",{focus:false});
