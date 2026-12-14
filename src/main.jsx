import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Dumbbell, ChevronLeft, ChevronDown, Activity, Bone, Zap, HeartPulse, Eye, EyeOff, Menu, X, BookOpen, ArrowUpRight } from 'lucide-react';
import './styles.css';

const muscles = [
 {id:'deltoid',name:'العضلة الدالية',latin:'Deltoid muscle',group:'عضلات الكتف السطحية',layer:'سطحية',origin:'الثلث الوحشي من عظم الترقوة، والأخرم، وشوكة لوح الكتف.',insertion:'الحدبة الدالية على جسم عظم العضد.',nerve:'العصب الإبطي (Axillary nerve)، من الجذور C5–C6.',artery:'الشريان العضدي الغُرابي (Thoracoacromial artery) والشريان المُحيط بالعضد الخلفي (Posterior circumflex humeral artery).',actions:['الجزء الأمامي: ثني الكتف والدوران الإنسي.','الجزء الأوسط: تبعيد الذراع عند مفصل الكتف.','الجزء الخلفي: بسط الكتف والدوران الوحشي.'],note:'تختلف وظيفة العضلة بحسب الجزء الذي ينقبض منها؛ لذلك من المهم دراسة أجزائها الأمامية والوسطى والخلفية بشكل منفصل.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Deltoideus.png/640px-Deltoideus.png'},
 {id:'supraspinatus',name:'العضلة فوق الشوكة',latin:'Supraspinatus',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة فوق الشوكة على السطح الخلفي للوح الكتف.',insertion:'الوجه العلوي للحديبة الكبرى لعظم العضد.',nerve:'العصب فوق الكتف (Suprascapular nerve)، من الجذور C5–C6.',artery:'الشريان فوق الكتف (Suprascapular artery).',actions:['بدء تبعيد الذراع في الدرجات الأولى من الحركة.','تثبيت رأس عظم العضد داخل الحُقّ أثناء حركة الكتف.'],note:'تُعد إحدى عضلات الكفة المدورة الأربع، وتساهم في تثبيت مفصل الكتف.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Supraspinatus.png/640px-Supraspinatus.png'},
 {id:'infraspinatus',name:'العضلة تحت الشوكة',latin:'Infraspinatus',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة تحت الشوكة على السطح الخلفي للوح الكتف.',insertion:'الوجه الأوسط للحديبة الكبرى لعظم العضد.',nerve:'العصب فوق الكتف (Suprascapular nerve)، من الجذور C5–C6.',artery:'الشريان فوق الكتف والشريان الكتفي المُحيط.',actions:['الدوران الوحشي للذراع عند مفصل الكتف.','المساعدة في تثبيت رأس العضد داخل الحُقّ.'],note:'من عضلات الكفة المدورة المسؤولة عن الثبات الديناميكي لمفصل الكتف.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Infraspinatus.png/640px-Infraspinatus.png'},
 {id:'teres-minor',name:'العضلة المدورة الصغيرة',latin:'Teres minor',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الجزء الأوسط من الحافة الوحشية للوح الكتف.',insertion:'الوجه السفلي للحديبة الكبرى لعظم العضد.',nerve:'العصب الإبطي (Axillary nerve)، من الجذور C5–C6.',artery:'الشريان المُحيط بالعضد الخلفي والشريان الكتفي المُحيط.',actions:['الدوران الوحشي للذراع.','المساعدة في تقريب الذراع.','تثبيت رأس العضد داخل الحُقّ.'],note:'تعمل بالتآزر مع بقية عضلات الكفة المدورة.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Teres_minor.png/640px-Teres_minor.png'},
 {id:'subscapularis',name:'العضلة تحت الكتف',latin:'Subscapularis',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة تحت الكتف على السطح الأمامي للوح الكتف.',insertion:'الحديبة الصغيرة لعظم العضد.',nerve:'العصبان تحت الكتف العلوي والسفلي (Upper and lower subscapular nerves)، من الجذور C5–C7.',artery:'الشريان تحت الكتف (Subscapular artery).',actions:['الدوران الإنسي للذراع.','المساعدة في تقريب الذراع.','تثبيت رأس العضد داخل الحُقّ.'],note:'العضلة الأمامية الوحيدة ضمن عضلات الكفة المدورة الأربع.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Subscapularis.png/640px-Subscapularis.png'},
 {id:'teres-major',name:'العضلة المدورة الكبيرة',latin:'Teres major',group:'عضلات الكتف الخلفية',layer:'سطحية',origin:'السطح الخلفي للزاوية السفلية للوح الكتف.',insertion:'الشفة الإنسية للثلم بين الحديبتين لعظم العضد.',nerve:'العصب تحت الكتف السفلي (Lower subscapular nerve)، من الجذور C5–C6.',artery:'الشريان تحت الكتف (Subscapular artery).',actions:['تقريب الذراع.','بسط الذراع.','الدوران الإنسي للذراع.'],note:'ليست جزءاً من عضلات الكفة المدورة، رغم قربها التشريحي منها.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Teres_major.png/640px-Teres_major.png'}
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
     <div className="anatomy-stage"><div className="anatomy-image-wrap"><img src={selected.image} alt={'رسم تشريحي '+selected.name} onError={e=>{e.currentTarget.style.display='none';e.currentTarget.nextSibling.style.display='flex'}}/><div className="image-fallback"><Dumbbell size={42}/><b>رسم العضلة</b><span>سيتم تحسين الرسوم التوضيحية التفاعلية في الإصدار القادم</span></div></div>
      <div className="diagram-label label-origin"><span className="label-line"/> <span>المنشأ</span></div><div className="diagram-label label-insertion"><span className="label-line"/> <span>المرتكز</span></div>
      <div className="color-legend"><span><i className="yellow"/> العضلة</span><span><i className="blue"/> العصب</span><span><i className="red"/> الشريان</span></div>
     </div>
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
    <footer><span>GYM ANATOMY</span><span>محتوى تعليمي — يُرجى الرجوع إلى المراجع التشريحية المعتمدة</span></footer>
   </section>
  </main>
 </div>
}
function Info({icon,title,english,color,children}){return <article className={'info-card '+color}><div className="info-head"><span className="info-icon">{icon}</span><div><h3>{title}</h3><small>{english}</small></div></div><p>{children}</p></article>}
createRoot(document.getElementById('root')).render(<App/>);