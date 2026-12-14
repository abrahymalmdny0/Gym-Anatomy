import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Dumbbell, ChevronLeft, ChevronDown, Activity, Bone, Zap, HeartPulse, Eye, EyeOff, Menu, X, BookOpen, ArrowUpRight } from 'lucide-react';
import './styles.css';

const muscles = [
 {id:'deltoid',name:'العضلة الدالية',latin:'Deltoid muscle',group:'عضلات الكتف السطحية',layer:'سطحية',origin:'الثلث الوحشي من عظم الترقوة، والأخرم، وشوكة لوح الكتف.',insertion:'الحدبة الدالية على جسم عظم العضد.',nerve:'العصب الإبطي (Axillary nerve)، من الجذور C5–C6.',artery:'الفرع الأخرمي الصدري (Thoracoacromial artery)، وهو فرع من الشريان الإبطي؛ يورده مرجع StatPearls بوصفه مصدر التروية للعضلة الدالية.',actions:['الجزء الأمامي: ثني الكتف والدوران الإنسي.','الجزء الأوسط: تبعيد الذراع عند مفصل الكتف.','الجزء الخلفي: بسط الكتف والدوران الوحشي.'],note:'تختلف وظيفة العضلة بحسب الجزء الذي ينقبض منها؛ لذلك من المهم دراسة أجزائها الأمامية والوسطى والخلفية بشكل منفصل.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Deltoideus.png/640px-Deltoideus.png'},
 {id:'supraspinatus',name:'العضلة فوق الشوكة',latin:'Supraspinatus',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة فوق الشوكة على السطح الخلفي للوح الكتف.',insertion:'الوجه العلوي للحديبة الكبرى لعظم العضد.',nerve:'العصب فوق الكتف (Suprascapular nerve)، من الجذور C5–C6.',artery:'الشريان فوق الكتف (Suprascapular artery) والشريان الكتفي الظهري (Dorsal scapular artery).',actions:['بدء تبعيد الذراع في الدرجات الأولى من الحركة.','تثبيت رأس عظم العضد داخل الحُقّ أثناء حركة الكتف.'],note:'تُعد إحدى عضلات الكفة المدورة الأربع، وتساهم في تثبيت مفصل الكتف.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Supraspinatus.png/640px-Supraspinatus.png'},
 {id:'infraspinatus',name:'العضلة تحت الشوكة',latin:'Infraspinatus',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة تحت الشوكة على السطح الخلفي للوح الكتف.',insertion:'الوجه الأوسط للحديبة الكبرى لعظم العضد.',nerve:'العصب فوق الكتف (Suprascapular nerve)، من الجذور C5–C6.',artery:'الشريان فوق الكتف (Suprascapular artery) والشريان الكتفي المُحيط (Circumflex scapular artery).',actions:['الدوران الوحشي للذراع عند مفصل الكتف.','المساعدة في تثبيت رأس العضد داخل الحُقّ.'],note:'من عضلات الكفة المدورة المسؤولة عن الثبات الديناميكي لمفصل الكتف.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Infraspinatus.png/640px-Infraspinatus.png'},
 {id:'teres-minor',name:'العضلة المدورة الصغيرة',latin:'Teres minor',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الجزء الأوسط من الحافة الوحشية للوح الكتف.',insertion:'الوجه السفلي للحديبة الكبرى لعظم العضد.',nerve:'العصب الإبطي (Axillary nerve)، من الجذور C5–C6.',artery:'الشريان تحت الكتف وفروعه، ومنها الشريان الكتفي المُحيط، إضافة إلى الشريان المُحيط بالعضد الخلفي.',actions:['الدوران الوحشي للذراع.','المساعدة في تقريب الذراع.','تثبيت رأس العضد داخل الحُقّ.'],note:'تعمل بالتآزر مع بقية عضلات الكفة المدورة.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Teres_minor.png/640px-Teres_minor.png'},
 {id:'subscapularis',name:'العضلة تحت الكتف',latin:'Subscapularis',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة تحت الكتف على السطح الأمامي للوح الكتف.',insertion:'الحديبة الصغيرة لعظم العضد.',nerve:'العصبان تحت الكتف العلوي والسفلي (Upper and lower subscapular nerves)، من الجذور C5–C7.',artery:'الشريان تحت الكتف (Subscapular artery)، وهو فرع من الشريان الإبطي.',actions:['الدوران الإنسي للذراع.','المساعدة في تقريب الذراع.','تثبيت رأس العضد داخل الحُقّ.'],note:'العضلة الأمامية الوحيدة ضمن عضلات الكفة المدورة الأربع.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Subscapularis.png/640px-Subscapularis.png'},
 {id:'teres-major',name:'العضلة المدورة الكبيرة',latin:'Teres major',group:'عضلات الكتف الخلفية',layer:'سطحية',origin:'الثلث السفلي من الحافة الوحشية للوح الكتف على سطحه الخلفي.',insertion:'الشفة الإنسية للثلم بين الحديبتين لعظم العضد.',nerve:'يذكر مرجع StatPearls العصب الصدري الظهري (Thoracodorsal nerve) والعصب تحت الكتف السفلي (Lower subscapular nerve)؛ الجذور العصبية والتوزيع قد يختلفان بحسب المرجع.',artery:'أحد فرعي الشريان تحت الكتف: الشريان الصدري الظهري (Thoracodorsal artery) أو الشريان الكتفي المُحيط (Circumflex scapular artery).',actions:['تقريب الذراع.','بسط الذراع.','الدوران الإنسي للذراع.'],note:'ليست جزءاً من عضلات الكفة المدورة، رغم قربها التشريحي منها.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Teres_major.png/640px-Teres_major.png'}
];

function App(){
 const [selected,setSelected]=useState(muscles[0]);
 const [query,setQuery]=useState('');
 const [layer,setLayer]=useState('الكل');
 const [visible,setVisible]=useState({muscle:true,nerve:true,artery:true,attachments:true});
 const [menu,setMenu]=useState(false);
 const filtered=useMemo(()=>muscles.filter(m=>(m.name+' '+m.latin+' '+m.group).toLowerCase().includes(query.toLowerCase())&&(layer==='الكل'||m.layer===layer)),[query,layer]);
 const toggle=(key)=>setVisible(v=>({...v,[key]:!v[key]}));
 const select=(m)=>{setSelected(m);setMenu(false)};
 return <div className="app-shell">
  <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Dumbbell size={22}/></span><span>GYM <b>ANATOMY</b><small>أطلس تشريح العضلات</small></span></a><div className="top-actions"><span className="status-dot"/> <span className="top-label">النسخة التعليمية · الطرف العلوي</span><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة">{menu?<X/>:<Menu/>}</button></div></header>
  <main className="layout">
   <aside className={'sidebar '+(menu?'open':'')}><div className="side-head"><div><span className="eyebrow">مكتبة التشريح</span><h2>عضلات الطرف العلوي</h2></div><span className="count">{muscles.length} عضلات</span></div>
    <div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن عضلة أو مصطلح..."/></div>
    <div className="filter-row"><button className={layer==='الكل'?'active':''} onClick={()=>setLayer('الكل')}>الكل</button><button className={layer==='سطحية'?'active':''} onClick={()=>setLayer('سطحية')}>سطحية</button><button className={layer==='عميقة'?'active':''} onClick={()=>setLayer('عميقة')}>عميقة</button></div>
    <div className="list-label">منطقة الكتف <ChevronDown size={15}/></div>
    <div className="muscle-list">{filtered.map((m,i)=><button key={m.id} className={'muscle-item '+(selected.id===m.id?'selected':'')} onClick={()=>select(m)}><span className="item-index">{String(i+1).padStart(2,'0')}</span><span className="item-copy"><b>{m.name}</b><small>{m.latin}</small></span><ChevronLeft size={16}/></button>)}{filtered.length===0&&<p className="empty">لا توجد نتائج مطابقة.</p>}</div>
    <div className="sidebar-foot"><BookOpen size={16}/><span>المحتوى التشريحي قيد التوسّع</span></div>
   </aside>
   <section className="content"><div className="breadcrumb"><span>الطرف العلوي</span><ChevronLeft size={14}/><span>منطقة الكتف</span><ChevronLeft size={14}/><b>{selected.name}</b></div>
    <div className="hero-title"><div><span className="eyebrow">بطاقة تشريحية · {selected.layer}</span><h1>{selected.name}</h1><p>{selected.latin}</p></div><div className="hero-mark"><Activity size={25}/></div></div>
    <div className="visual-card"><div className="visual-top"><div><span className="visual-kicker">التوضيح التشريحي</span><h3>العلاقات التشريحية للعضلة</h3></div><span className="view-tag">رسم توضيحي مرجعي</span></div>
     <div className="anatomy-stage"><ShoulderDiagram muscle={selected} visible={visible}/><div className="color-legend"><span><i className="yellow"/> العضلة</span><span><i className="blue"/> العصب</span><span><i className="red"/> الشريان</span></div></div>
     <div className="layer-controls"><span className="control-title"><Eye size={15}/> طبقات العرض</span>{[['muscle','العضلة','yellow'],['nerve','العصب','blue'],['artery','التروية','red'],['attachments','المنشأ والمرتكز','white']].map(([k,label,c])=><button key={k} onClick={()=>toggle(k)} className={visible[k]?'layer-on':'layer-off'}><i className={c}/>{label}{visible[k]?<Eye size={14}/>:<EyeOff size={14}/>}</button>)}</div>
    </div>
    <div className="info-grid">
     <Info icon={<Bone/>} title="المنشأ" english="Origin" color="gold">{selected.origin}</Info>
     <Info icon={<Bone/>} title="المرتكز" english="Insertion" color="gold">{selected.insertion}</Info>
     <Info icon={<Zap/>} title="التعصيب" english="Innervation" color="blue">{selected.nerve}</Info>
     <Info icon={<HeartPulse/>} title="التروية الدموية" english="Blood supply" color="red">{selected.artery}</Info>
    </div>
    <section className="actions-card"><div className="section-heading"><div><span className="eyebrow">الوظيفة الحركية</span><h2>الحركات التي تؤديها العضلة</h2></div><span className="motion-icon"><Activity size={20}/></span></div><div className="action-list">{selected.actions.map((a,i)=><div className="action-row" key={i}><span className="action-num">{String(i+1).padStart(2,'0')}</span><p>{a}</p><ArrowUpRight size={16}/></div>)}</div></section>
    <div className="note"><span>ملاحظة تشريحية</span><p>{selected.note}</p></div>
    <section className="source-card"><div><span className="eyebrow">توثيق علمي</span><h2>المصدر التشريحي</h2></div><p>تمت مراجعة بيانات هذه العضلة مقابل فصل Scapulohumeral Muscles من StatPearls على NCBI Bookshelf، مع ذكر المنشأ والمرتكز والوظيفة والتعصيب والتروية. آخر تحديث للمصدر: 19 مايو 2023.</p><a href="https://www.ncbi.nlm.nih.gov/books/NBK546633/" target="_blank" rel="noreferrer">قراءة المرجع العلمي على NCBI ↗</a><small>عند اختلاف التفاصيل بين المراجع، نذكر الاختلاف بدلاً من تقديمه كحقيقة قطعية.</small></section>
    <footer><span>GYM ANATOMY</span><span>محتوى تعليمي — يُرجى الرجوع إلى المراجع التشريحية المعتمدة</span></footer>
   </section>
  </main>
 </div>
}
function ShoulderDiagram({muscle,visible}){
 const shapes={
  deltoid:"M238 74 C286 82 315 125 307 178 C301 216 275 243 246 252 C228 218 216 174 218 132 C219 104 224 85 238 74Z",
  supraspinatus:"M187 104 C205 84 229 80 250 91 L245 120 C221 116 207 126 194 143Z",
  infraspinatus:"M174 145 C198 127 229 128 250 144 L245 207 C218 214 190 198 177 178Z",
  'teres-minor':"M177 190 C199 180 222 190 242 211 L230 231 C207 221 189 215 177 208Z",
  subscapularis:"M190 123 C213 111 235 121 249 142 L245 206 C222 203 204 185 190 163Z",
  'teres-major':"M183 211 C207 205 229 221 244 243 L229 261 C208 249 191 240 180 229Z"
 };
 return <div className="diagram-wrap">
  <div className="diagram-caption"><span>منظر خلفي مبسّط لمنطقة الكتف</span><small>رسم تخطيطي تعليمي — ليس مقياساً تشريحياً</small></div>
  <svg viewBox="0 0 480 330" role="img" aria-label={'رسم تخطيطي توضيحي لمنطقة الكتف و'+muscle.name}>
   <defs><linearGradient id="boneFill" x1="0" x2="1"><stop stopColor="#d8d2b8"/><stop offset="1" stopColor="#8f9b8d"/></linearGradient></defs>
   <path d="M150 65 Q130 79 133 112 L151 225 Q162 257 190 264 L255 257 Q280 249 286 224 L300 116 Q300 82 276 67 Q215 44 150 65Z" fill="#d6dfd2" opacity=".07" stroke="#819588" strokeWidth="2"/>
   <path d="M174 91 Q213 67 252 91 L247 207 Q225 238 190 220 Q171 178 174 91Z" fill="url(#boneFill)" opacity=".34" stroke="#c3cbb9" strokeWidth="2"/>
   <path d="M174 143 Q214 132 259 145 L272 158 Q218 171 171 162Z" fill="none" stroke="#a8b6a5" strokeWidth="8" strokeLinecap="round" opacity=".6"/>
   <path d="M270 105 Q298 100 309 121 L316 248 Q312 276 294 278 Q277 274 277 251 L273 155 Q258 135 270 105Z" fill="url(#boneFill)" opacity=".38" stroke="#c3cbb9" strokeWidth="2"/>
   <path d="M250 96 Q271 76 290 90" fill="none" stroke="#c3cbb9" strokeWidth="9" strokeLinecap="round" opacity=".4"/>
   {visible.muscle&&<path d={shapes[muscle.id]||shapes.deltoid} fill="#e5c75d" fillOpacity=".82" stroke="#f2d977" strokeWidth="2"><title>{muscle.name}</title></path>}
   {visible.muscle&&muscle.id!=='deltoid'&&<path d={shapes.deltoid} fill="#e5c75d" fillOpacity=".13" stroke="#d8bd57" strokeDasharray="5 5" strokeWidth="1.5"/>}
   {visible.nerve&&<g fill="none" stroke="#63a9ef" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M342 55 C321 78 320 101 301 119 S278 145 284 167"/><path d="M301 119 Q272 112 255 126"/><path d="M284 167 Q263 184 251 210"/><path d="M320 101 Q340 124 343 151"/></g>}
   {visible.artery&&<g fill="none" stroke="#ed7068" strokeWidth="4" strokeLinecap="round"><path d="M365 61 C347 91 350 121 337 147 S327 203 335 250"/><path d="M350 122 Q326 135 315 159"/><path d="M337 169 Q359 183 366 203"/></g>}
   {visible.attachments&&<g><circle cx="232" cy="94" r="7" fill="#f2f0dc" stroke="#e5c75d" strokeWidth="3"/><circle cx="285" cy="244" r="7" fill="#f2f0dc" stroke="#e5c75d" strokeWidth="3"/><path d="M225 94 L116 67 L56 67 M292 244 L363 270 L425 270" fill="none" stroke="#d9dfcc" strokeWidth="1.5" strokeDasharray="4 4"/><text x="52" y="57" fill="#f1e7b6" fontSize="12" textAnchor="start">المنشأ</text><text x="425" y="259" fill="#f1e7b6" fontSize="12" textAnchor="end">المرتكز</text></g>}
   <text x="240" y="310" fill="#8ea394" fontSize="10" textAnchor="middle">العظم بلون محايد · الطبقات الملونة قابلة للإظهار والإخفاء</text>
  </svg>
 </div>
}
function Info({icon,title,english,color,children}){return <article className={'info-card '+color}><div className="info-head"><span className="info-icon">{icon}</span><div><h3>{title}</h3><small>{english}</small></div></div><p>{children}</p></article>}
createRoot(document.getElementById('root')).render(<App/>);