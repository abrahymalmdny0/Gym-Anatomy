import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Dumbbell, ChevronLeft, ChevronDown, Activity, Bone, Zap, HeartPulse, Eye, EyeOff, Menu, X, BookOpen, ArrowUpRight } from 'lucide-react';
import './styles.css';
import ShoulderModel3D from './ShoulderModel3D.jsx';

const muscles = [
 {id:'deltoid',name:'العضلة الدالية',latin:'Deltoid muscle',group:'عضلات الكتف السطحية',layer:'سطحية',origin:'الجزء الأمامي: الثلث الوحشي من الترقوة. الجزء الأوسط: السطح العلوي للأخرم. الجزء الخلفي: شوكة لوح الكتف.',insertion:'الحدبة الدالية على السطح الوحشي لجسم عظم العضد؛ تتقارب ألياف الأجزاء الثلاثة نحو هذا المرتكز.',nerve:'العصب الإبطي (Axillary nerve)، من الجذور C5–C6 عبر الحبل الخلفي للضفيرة العضدية؛ يعصب فرعاه الأمامي والخلفي العضلة.',artery:'التروية الرئيسية من الفرع الدالي للجذع الأخرمي الصدري، المتفرع من الجزء الثاني للشريان الإبطي. توجد مساهمات إضافية من الشريان العضدي المُحيط الخلفي والشريان العضدي العميق.',nervePath:'ينشأ العصب الإبطي من الحبل الخلفي للضفيرة العضدية بجذري C5–C6. يسير خلف الشريان الإبطي وأمام العضلة تحت الكتف، ثم يمر إلى الناحية الخلفية عبر المسافة الرباعية مع الأوعية العضدية المُحيطة الخلفية. بعد خروجه، يلتف فرعه الأمامي حول العنق الجراحي لعظم العضد ويعصب الجزأين الأمامي والأوسط من الدالية؛ ويعصب الفرع الخلفي الجزء الخلفي، كما يعطي فروعاً للمدورة الصغيرة.',arteryPath:'المصدر الأساسي هو الجذع الأخرمي الصدري، وهو فرع من الجزء الثاني للشريان الإبطي خلف العضلة الصدرية الصغيرة. يسير الجذع مع الوريد الرأسي في الثلم الدالي الصدري، ثم يعطي الفرع الدالي الذي يتجه إلى العضلة. وتصل مساهمة إضافية مهمة من الشريان العضدي المُحيط الخلفي، وهو فرع من الجزء الثالث للشريان الإبطي؛ يمر مع العصب الإبطي عبر المسافة الرباعية ويلتف حول العنق الجراحي للعضد ليغذي السطح الخلفي للدالية. وقد تسهم فروع الشريان العضدي العميق.',actions:['الألياف الأمامية: ثني الذراع والمساعدة في الدوران الإنسي.','الألياف الوسطى: تبعيد الذراع، وتساهم خصوصاً بعد بدء الحركة بواسطة فوق الشوكة.','الألياف الخلفية: بسط الذراع والمساعدة في الدوران الوحشي.','تساعد العضلة على تثبيت مفصل الكتف ومقاومة هبوط رأس العضد.'],note:'لا تبدأ الدالية التبعيد وحدها من الصفر؛ تبدأ العضلة فوق الشوكة الحركة تقريباً في أول 15 درجة، ثم تساهم الدالية بقوة في مواصلة التبعيد. يصف المرجع مساهمة الجزء الأوسط تقريباً من 15 إلى 100 درجة.',image:'https://upload.wikimedia.org/wikipedia/commons/9/93/Deltoideus.png'},
 {id:'supraspinatus',name:'العضلة فوق الشوكة',latin:'Supraspinatus',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الثلثان الإنسيان تقريباً من الحفرة فوق الشوكة على السطح الخلفي للوح الكتف، مع ارتباطات باللفافة فوق الشوكية.',insertion:'الوجه العلوي للحديبة الكبرى لعظم العضد؛ يمر الوتر عميقاً تحت الأخرم ويلتحم جزئياً بمحفظة المفصل الحقاني العضدي قرب الارتكاز.',nerve:'العصب فوق الكتف (Suprascapular nerve)، من الجذع العلوي للضفيرة العضدية، أساساً من C5–C6؛ وقد يساهم C4 لدى بعض الأشخاص.',artery:'الشريان فوق الكتف (Suprascapular artery) هو المصدر الأهم، ويُذكر أيضاً الشريان الكتفي الظهري (Dorsal scapular artery) كمساهمة في بعض المراجع.',actions:['يساعد في بدء تبعيد الذراع، خصوصاً في أول نحو 15 درجة، ثم يتآزر مع الدالية لاستمرار التبعيد.','يضغط رأس العضد باتجاه الحُقّ ويساعد على تثبيته أثناء الحركة.','قد يساهم بدرجة ضعيفة في الدوران الوحشي للعضد.'],note:'يمر وتر فوق الشوكة تحت الأخرم، لذلك تُعد علاقته بالحيز تحت الأخرمي مهمة سريرياً. العصب فوق الكتف يدخل الحفرة فوق الشوكة أسفل الرباط الكتفي المستعرض العلوي، بينما يعبر الشريان فوقه في النمط الأكثر شيوعاً؛ توجد اختلافات تشريحية موثقة.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Supraspinatus.PNG?width=640'},
 {id:'infraspinatus',name:'العضلة تحت الشوكة',latin:'Infraspinatus',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة تحت الشوكة على السطح الخلفي للوح الكتف.',insertion:'الوجه الأوسط للحديبة الكبرى لعظم العضد.',nerve:'العصب فوق الكتف (Suprascapular nerve)، من الجذور C5–C6.',artery:'الشريان فوق الكتف (Suprascapular artery) والشريان الكتفي المُحيط (Circumflex scapular artery).',actions:['الدوران الوحشي للذراع عند مفصل الكتف.','المساعدة في تثبيت رأس العضد داخل الحُقّ.'],note:'من عضلات الكفة المدورة المسؤولة عن الثبات الديناميكي لمفصل الكتف.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Infraspinatus.png/640px-Infraspinatus.png'},
 {id:'teres-minor',name:'العضلة المدورة الصغيرة',latin:'Teres minor',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الجزء الأوسط من الحافة الوحشية للوح الكتف.',insertion:'الوجه السفلي للحديبة الكبرى لعظم العضد.',nerve:'العصب الإبطي (Axillary nerve)، من الجذور C5–C6.',artery:'الشريان تحت الكتف وفروعه، ومنها الشريان الكتفي المُحيط، إضافة إلى الشريان المُحيط بالعضد الخلفي.',actions:['الدوران الوحشي للذراع.','المساعدة في تقريب الذراع.','تثبيت رأس العضد داخل الحُقّ.'],note:'تعمل بالتآزر مع بقية عضلات الكفة المدورة.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Teres_minor.png/640px-Teres_minor.png'},
 {id:'subscapularis',name:'العضلة تحت الكتف',latin:'Subscapularis',group:'عضلات الكفة المدورة',layer:'عميقة',origin:'الحفرة تحت الكتف على السطح الأمامي للوح الكتف.',insertion:'الحديبة الصغيرة لعظم العضد.',nerve:'الأعصاب تحت الكتف العلوية والوسطى والسفلية (Upper, middle and lower subscapular nerves)، من الجذور C5–C7.',artery:'الشريان تحت الكتف (Subscapular artery)، وهو فرع من الشريان الإبطي.',actions:['الدوران الإنسي للذراع.','المساعدة في تقريب الذراع.','تثبيت رأس العضد داخل الحُقّ.'],note:'العضلة الأمامية الوحيدة ضمن عضلات الكفة المدورة الأربع.',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Subscapularis.png/640px-Subscapularis.png'},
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
     <div className="anatomy-stage"><ShoulderDiagram muscle={selected} visible={visible}/><div className="color-legend"><span><i className="muscle-green"/> العضلة</span><span><i className="nerve-yellow"/> العصب</span><span><i className="red"/> الشريان</span></div></div>
     <div className="layer-controls"><span className="control-title"><Eye size={15}/> طبقات العرض</span>{[['muscle','العضلة','muscle-green'],['nerve','العصب','nerve-yellow'],['artery','التروية','red'],['attachments','المنشأ والمرتكز','white']].map(([k,label,c])=><button key={k} onClick={()=>toggle(k)} className={visible[k]?'layer-on':'layer-off'}><i className={c}/>{label}{visible[k]?<Eye size={14}/>:<EyeOff size={14}/>}</button>)}</div>
    </div>
    {selected.id==='deltoid'&&<div className="info-grid pathway-grid">
     <Info icon={<Zap/>} title="المسار التشريحي للعصب" english="Axillary nerve course" color="blue">{selected.nervePath}</Info>
     <Info icon={<HeartPulse/>} title="مسار التروية ومصدر الشرايين" english="Arterial supply pathway" color="red">{selected.arteryPath}</Info>
    </div>}
    <div className="info-grid">
     <Info icon={<Bone/>} title="المنشأ" english="Origin" color="gold">{selected.origin}</Info>
     <Info icon={<Bone/>} title="المرتكز" english="Insertion" color="gold">{selected.insertion}</Info>
     <Info icon={<Zap/>} title="التعصيب" english="Innervation" color="blue">{selected.nerve}</Info>
     <Info icon={<HeartPulse/>} title="التروية الدموية" english="Blood supply" color="red">{selected.artery}</Info>
    </div>
    <section className="actions-card"><div className="section-heading"><div><span className="eyebrow">الوظيفة الحركية</span><h2>الحركات التي تؤديها العضلة</h2></div><span className="motion-icon"><Activity size={20}/></span></div><div className="action-list">{selected.actions.map((a,i)=><div className="action-row" key={i}><span className="action-num">{String(i+1).padStart(2,'0')}</span><p>{a}</p><ArrowUpRight size={16}/></div>)}</div></section>
    <div className="note"><span>ملاحظة تشريحية</span><p>{selected.note}</p></div>
    <section className="source-card"><div><span className="eyebrow">توثيق علمي</span><h2>المصدر التشريحي</h2></div><p>{selected.id==='deltoid'?'تمت مراجعة المنشأ والمرتكز والوظيفة والتعصيب والتروية للعضلة الدالية مقابل فصل Deltoid Muscle من StatPearls. آخر تحديث للمصدر: 30 يناير 2024.':selected.id==='supraspinatus'?'تمت مراجعة منشأ ومرتكز ووظائف فوق الشوكة من StatPearls، ومسار العصب فوق الكتف وعلاقته بالرباط والأوعية من فصل Suprascapular Nerve. كما تمت مراجعة التروية من فصل عضلات الكتف.':'مرجع عام لعضلات المنطقة الكتفية؛ تُراجع التفاصيل الخاصة بكل عضلة على حدة قبل اعتمادها.'}</p><a href={selected.id==='deltoid'?'https://www.ncbi.nlm.nih.gov/books/NBK537056/':selected.id==='supraspinatus'?'https://www.ncbi.nlm.nih.gov/books/NBK537202/':'https://www.ncbi.nlm.nih.gov/books/NBK546633/'} target="_blank" rel="noreferrer">قراءة المرجع العلمي على NCBI ↗</a>{selected.id==='supraspinatus'&&<p><a href="https://www.ncbi.nlm.nih.gov/books/NBK557880/" target="_blank" rel="noreferrer">مرجع مسار العصب فوق الكتف ↗</a></p>}<small>عند اختلاف التفاصيل بين المراجع، نذكر الاختلاف بدلاً من تقديمه كحقيقة قطعية.</small></section>
    <footer><span>GYM ANATOMY</span><span>محتوى تعليمي — يُرجى الرجوع إلى المراجع التشريحية المعتمدة</span></footer>
   </section>
  </main>
 </div>
}
function ShoulderDiagram({muscle,visible}){
 const isDeltoid=muscle.id==='deltoid';
 const isSupraspinatus=muscle.id==='supraspinatus';
 return <div className="diagram-wrap">
  <div className="diagram-caption"><span>مجسم تشريحي ثلاثي الأبعاد تفاعلي</span><small>اسحب للتدوير 360° · عجلة الفأرة للتكبير · يمكن إخفاء الطبقات</small></div>
  <ShoulderModel3D visible={visible} selectedMuscle={muscle.id}/><div className="model-source-note">مجسم هندسي تعليمي لمنطقة الكتف. تُعرض العضلة المختارة كطبقة مستقلة: الدالية، فوق الشوكة، تحت الشوكة، المدورة الصغيرة، تحت الكتف، أو المدورة الكبيرة. العظام والمسارات والأبعاد تقريبية وليست نموذجاً سريرياً معايراً.</div>
  <div className="pathway-details">
   {visible.attachments&&isDeltoid&&<div className="pathway-row attachment"><b>الارتكازات العظمية</b><span>من الثلث الوحشي للترقوة، والأخرم، وشوكة لوح الكتف إلى الحدبة الدالية على العضد. الشكل العظمي هنا تخطيطي وليس نموذجاً عظمياً سريرياً معايراً.</span></div>}
   {visible.nerve&&isDeltoid&&<div className="pathway-row nerve"><b>مسار التعصيب</b><span>الجذور C5–C6 ← الحبل الخلفي ← العصب الإبطي. يمر العصب مع الشريان العضدي المُحيط الخلفي عبر المسافة الرباعية خلف مفصل الكتف، ثم يلتف حول العنق الجراحي للعضد ويتفرع إلى الدالية. المسار المرسوم تعليمي وتقريبي، وليس تمثيلاً سريرياً معايراً.</span></div>}
   {visible.artery&&isDeltoid&&<div className="pathway-row artery"><b>مسار التروية</b><span>الفرع الدالي من الجذع الأخرمي الصدري يصل إلى الجزء الأمامي الوحشي من الدالية. ويظهر أيضاً الشريان العضدي المُحيط الخلفي، فرع الجزء الثالث من الشريان الإبطي، ماراً مع العصب الإبطي عبر المسافة الرباعية وملتَفاً حول العنق الجراحي للعضد. مرسوم كمسار تعليمي تقريبي، وليس تمثيلاً سريرياً معايراً.</span></div>}
   {visible.attachments&&isSupraspinatus&&<div className="pathway-row attachment"><b>الارتكازات العظمية</b><span>المنشأ: الحفرة فوق الشوكة على السطح الخلفي للوح الكتف. المرتكز: الوجه العلوي للحديبة الكبرى للعضد. هذا المجسم مخصص حالياً للدالية، ولا يعرض طبقات فوق الشوكة كمسارات موثقة.</span></div>}

  </div>
 </div>
}

function Info({icon,title,english,color,children}){return <article className={'info-card '+color}><div className="info-head"><span className="info-icon">{icon}</span><div><h3>{title}</h3><small>{english}</small></div></div><p>{children}</p></article>}
createRoot(document.getElementById('root')).render(<App/>);