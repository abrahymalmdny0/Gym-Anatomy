import React, { useMemo, useState } from 'react';
import ChapterDetail from './ChapterDetail.jsx';
import { Search, Bone, Activity, BookOpen, ChevronLeft, LockKeyhole, Layers3, Dumbbell, Scan, CircleDot } from 'lucide-react';

const chapters=[
 {id:'basics',n:'01',title:'أساسيات التشريح',en:'Anatomy basics',desc:'الاتجاهات والمستويات والمحاور وأنواع المفاصل ومبادئ الحركة.',icon:BookOpen,available:true},
 {id:'spine',n:'02',title:'العمود الفقري والتنفس',en:'Spine & breathing',desc:'الفقرات والقفص الصدري وآليات التنفس.',icon:Activity,available:true},
 {id:'neck',n:'03',title:'الرأس والعنق',en:'Head & neck',desc:'عضلات العنق ومفاصله وتراكيب الرأس.',icon:CircleDot,available:true},
 {id:'abdomen',n:'04',title:'البطن',en:'Abdomen',desc:'جدار البطن والعضلات والتراكيب العميقة.',icon:Layers3,available:true},
 {id:'shoulder',n:'05',title:'الكتف',en:'Shoulder',desc:'عظام الكتف ومفاصله وعضلاته وطبقاته ومساراته العصبية والوعائية.',icon:Dumbbell,available:true},
 {id:'chest',n:'06',title:'الصدر والظهر',en:'Chest & back',desc:'عضلات الجذع الأمامية والخلفية وعلاقاتها.',icon:Activity,available:true},
 {id:'upperarm',n:'07',title:'الذراع',en:'Upper arm',desc:'عظام العضد ومجموعات العضلات الأمامية والخلفية.',icon:Bone,available:true},
 {id:'forearm',n:'08',title:'الساعد',en:'Forearm',desc:'عضلات الثني والبسط والكب والاستلقاء.',icon:Layers3,available:true},
 {id:'hand',n:'09',title:'اليد',en:'Hand',desc:'عظام الرسغ ومشط اليد والعضلات الدقيقة.',icon:CircleDot,available:true},
 {id:'pelvis',n:'10',title:'الحوض والورك',en:'Pelvis & hip',desc:'الحوض ومفصل الورك والعضلات المحيطة به.',icon:Bone,available:true},
 {id:'thigh',n:'11',title:'الفخذ',en:'Thigh',desc:'المجموعات الأمامية والإنسية والخلفية للفخذ.',icon:Activity,available:true},
 {id:'leg',n:'12',title:'الساق',en:'Lower leg',desc:'عضلات الساق وحركات الكاحل والقدم.',icon:Layers3,available:true},
 {id:'foot',n:'13',title:'القدم',en:'Foot',desc:'عظام القدم والأقواس والعضلات الداخلية.',icon:CircleDot,available:true},
 {id:'jaw',n:'14',title:'الفك',en:'Jaw',desc:'المفصل الفكي الصدغي وعضلات المضغ.',icon:Bone,available:true},
 {id:'face',n:'15',title:'عضلات الوجه',en:'Face',desc:'عضلات التعبير الوجهي وتراكيبها.',icon:Scan,available:true}
];
export default function AnatomyLibrary({onOpenShoulder,onOpenMotion}){
 const [query,setQuery]=useState('');
 const [activeChapter,setActiveChapter]=useState(null);
 if(activeChapter)return <ChapterDetail chapterId={activeChapter} onBack={()=>setActiveChapter(null)}/>;
 const filtered=useMemo(()=>chapters.filter(c=>(c.title+' '+c.en+' '+c.desc).toLowerCase().includes(query.toLowerCase())),[query]);
 const available=chapters.filter(c=>c.available).length;
 return <main className="library-home" dir="rtl">
  <section className="library-hero"><div className="library-hero-copy"><span className="eyebrow">GYM ANATOMY · المكتبة العربية</span><h1>اكتشف جسم الإنسان،<br/><em>من العظم إلى الحركة.</em></h1><p>مكتبة تشريحية تفاعلية تربط البنية بالوظيفة والحركة، من خلال شروحات عربية ومجسمات تعليمية.</p><div className="library-hero-actions"><button onClick={onOpenShoulder}>ابدأ باستكشاف الكتف <ChevronLeft size={17}/></button><button className="secondary" onClick={onOpenMotion}><Activity size={16}/> مختبر الحركة</button></div></div><div className="library-hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-anatomy-mark"><Scan size={78} strokeWidth={1}/><span>ANATOMY<br/>ATLAS</span></div><div className="hero-float float-a"><Bone size={18}/><span>البنية</span></div><div className="hero-float float-b"><Activity size={18}/><span>الحركة</span></div></div></section>
  <section className="library-stats"><div><b>15</b><span>منطقة تشريحية ضمن خارطة المكتبة</span></div><div><b>{available}</b><span>منطقة متاحة حالياً بتفاصيل تفاعلية</span></div><div><b>3D</b><span>مجسم تفاعلي قابل للتدوير والتكبير</span></div><div><b>عربي</b><span>مصطلحات عربية مع مقابلاتها الطبية</span></div></section>
  <section className="chapter-section"><div className="chapter-heading"><div><span className="eyebrow">فهرس المكتبة</span><h2>تصفّح مناطق الجسم</h2><p>اختر المنطقة التشريحية للوصول إلى العظام والعضلات والمفاصل والحركة.</p></div><label className="library-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن منطقة أو مصطلح..."/></label></div>
   <div className="chapter-grid">{filtered.map(ch=>{const Icon=ch.icon;return <button key={ch.id} className={'chapter-card '+(ch.available?'is-available':'is-planned')} onClick={()=>ch.id==='shoulder'?onOpenShoulder():ch.available?setActiveChapter(ch.id):null} disabled={!ch.available}><div className="chapter-card-top"><span className="chapter-number">{ch.n}</span><span className="chapter-icon"><Icon size={22}/></span></div><div className="chapter-card-copy"><h3>{ch.title}</h3><small>{ch.en}</small><p>{ch.desc}</p></div><div className="chapter-card-foot">{ch.available?<><span className="available-label"><i/> متاح للاستكشاف</span><ChevronLeft size={17}/></>:<span className="planned-label"><LockKeyhole size={12}/> ضمن خطة التوسّع</span>}</div></button>})}</div>
   {filtered.length===0&&<div className="library-empty">ما لقينا منطقة مطابقة لبحثك.</div>}
  </section>
  <section className="library-feature-row"><article><span className="feature-icon"><Layers3/></span><div><b>التعلّم من السطح إلى العمق</b><p>فهم ترتيب الطبقات التشريحية وعلاقات العضلات بالعظام.</p></div></article><article><span className="feature-icon"><Activity/></span><div><b>اربط التشريح بالحركة</b><p>انتقل من شكل العضلة إلى وظيفتها وتأثيرها على المفصل.</p></div></article><article><span className="feature-icon"><Scan/></span><div><b>استكشف مجسّمات تفاعلية</b><p>دوّر المجسمات وكبّرها وأخفِ الطبقات لفهم العلاقات.</p></div></article></section>
  <footer className="library-footer"><span>GYM ANATOMY</span><span>مكتبة تعليمية قيد التطوير · المحتوى التشريحي يُراجع مقابل المراجع العلمية</span></footer>
 </main>
}