import React, { useMemo, useState } from 'react';
import { Brain, Eye, EyeOff, ChevronLeft, ChevronRight, BookOpen, RotateCcw, CheckCircle2 } from 'lucide-react';

const sessions = [
 { title:'قاعدة القحف وثقوبه', pages:'3–14', groups:[
  {name:'قاعدة القحف',page:3,items:[['Sulcus sinus sagittalis superioris','تلم الجيب السهمي العلوي'],['Crista frontalis','العرف الجبهي'],['Foramen caecum','الثقبة العوراء'],['Crista galli','عرف الديك'],['Lamina et Foramina cribrosa','الصفيحة المصفوية للعظم الغربالي'],['Clivus','المحدر'],['Foramen magnum','الثقبة الكبرى']]},
  {name:'ثقوب الحفرة القحفية الوسطى',page:6,items:[['Canalis opticus','النفق البصري'],['Foramen rotundum','الثقبة المدورة'],['Foramen ovale','الثقبة البيضية'],['Foramen spinosum','الثقبة الشوكية'],['Foramen lacerum','الثقبة الممزقة'],['Canalis caroticus','النفق السباتي']]}
 ]},
 { title:'الدماغ وفصوص المخ', pages:'15–22', groups:[
  {name:'أقسام الدماغ',page:15,items:[['Cerebrum','المخ'],['Truncus encephali','جذع الدماغ'],['Cerebellum','المخيخ'],['Diencephalon','الدماغ البيني']]},
  {name:'فصوص المخ',page:16,items:[['Lobus frontalis','الفص الجبهي'],['Lobus parietalis','الفص الجداري'],['Lobus temporalis','الفص الصدغي'],['Lobus occipitalis','الفص القذالي'],['Insula','فص الجزيرة']]}
 ]},
 { title:'الدماغ البيني Diencephalon', pages:'23–27', groups:[
  {name:'الدماغ البيني',page:23,items:[['Glandula pinealis','الغدة الصنوبرية'],['Aquaeductus mesencephali','المسال المخي'],['Ventriculus quartus','البطين الرابع'],['Ventriculus tertius','البطين الثالث'],['Thalamus','المهاد'],['Hypothalamus','تحت المهاد (الوطاء)']]}
 ]},
 { title:'جذع الدماغ والأعصاب القحفية', pages:'28–32', groups:[
  {name:'أقسام جذع الدماغ',page:28,items:[['Medulla oblongata','البصلة السيسائية'],['Pons','الجسر'],['Mesencephalon','الدماغ المتوسط'],['Crus cerebri','السويقة المخية']]},
  {name:'أعصاب قحفية ظاهرة',page:30,items:[['N. olfactorius [I]','العصب الشمي'],['N. abducens [VI]','العصب المبعد'],['N. glossopharyngeus [IX]','العصب البلعومي اللساني'],['N. vagus [X]','العصب المبهم'],['N. hypoglossus [XII]','العصب تحت اللساني']]}
 ]},
 { title:'المخيخ Cerebellum', pages:'33–38', groups:[
  {name:'الوجه العلوي للمخيخ',page:33,items:[['Lobulus semilunaris superior','الفصيص الهاللي العلوي'],['Lobulus simplex','الفصيص البسيط'],['Lobulus quadrangularis','الفصيص رباعي الزوايا'],['Fissura prima','الشق الأولي']]},
  {name:'الوجه السفلي للمخيخ',page:35,items:[['Lobulus biventer','الفصيص ذو البطينين'],['Flocculus cerebelli','الندفة المخيخية'],['Tonsilla cerebelli','اللوزة المخيخية'],['Fissura prebiventralis','الشق اللوزي البطيني']]}
 ]},
 { title:'تروية المخ والمخيخ', pages:'39–44', groups:[
  {name:'فروع الشريان المخي المتوسط',page:39,items:[['A. sulci postcentralis','الشريان خلف المركزي'],['R. gyri angularis','الشريان الزاوي'],['A. cerebri media','الشريان المخي المتوسط'],['A. sulci precentralis','الشريان أمام المركزي'],['A. sulci centralis','الشريان المركزي']]},
  {name:'شرايين المخيخ',page:44,items:[['Arteria cerebellaris superior','شريان مخيخي علوي'],['Arteria cerebellaris anterior inferior','شريان مخيخي سفلي أمامي'],['Arteria cerebellaris posterior inferior','شريان مخيخي سفلي خلفي']]}
 ]},
 { title:'الأذن الخارجية والداخلية', pages:'45–52', groups:[
  {name:'الأذن الخارجية',page:45,items:[['Auricula','الصيوان'],['Helix','الحلزون (حافة الصيوان)'],['Antihelix','مضاد الحلزون'],['Meatus acusticus externus','صماخ السمع الخارجي'],['Membrana tympanica','غشاء الطبل']]},
  {name:'أقسام الأذن الداخلية',page:47,items:[['Cochlea','القوقعة'],['Vestibulum','الدهليز'],['Canales semicirculares','القنوات نصف الدائرية']]}
 ]},
 { title:'العين وملحقاتها', pages:'53–63', groups:[
  {name:'الوجه الأمامي للعين',page:53,items:[['Sclera','الصلبة'],['Iris','القزحية'],['Pupilla','الحدقة']]},
  {name:'عضلات العين',page:54,items:[['M. rectus superior','العضلة المستقيمة العلوية'],['M. obliquus superior, tendo','وتر العضلة المائلة العلوية'],['M. rectus medialis','العضلة المستقيمة الإنسية'],['M. rectus lateralis','العضلة المستقيمة الوحشية'],['M. rectus inferior','العضلة المستقيمة السفلية'],['M. obliquus inferior','العضلة المائلة السفلية']]},
  {name:'طبقات العين',page:59,items:[['Choroidea','المشيمية'],['Iris','القزحية'],['Sclera','الصلبة'],['Pupilla','الحدقة']]}
 ]}
];

export default function NeuroExam({onBack=()=>{}}){
 const [session,setSession]=useState(0);
 const [group,setGroup]=useState(0);
 const [revealed,setRevealed]=useState(false);
 const [showLatin,setShowLatin]=useState(true);
 const current=sessions[session];
 const card=current.groups[group];
 const total=sessions.reduce((n,s)=>n+s.groups.length,0);
 const groupIndex=sessions.slice(0,session).reduce((n,s)=>n+s.groups.length,0)+group+1;
 const progress=Math.round((groupIndex/total)*100);
 const change=(s,g)=>{setSession(s);setGroup(g);setRevealed(false)};
 const next=()=>{if(group+1<current.groups.length)change(session,group+1);else if(session+1<sessions.length)change(session+1,0);};
 const prev=()=>{if(group>0)change(session,group-1);else if(session>0)change(session-1,sessions[session-1].groups.length-1);};
 return <main className="neuro-exam" dir="rtl">
  <style>{`
   .neuro-exam{max-width:1180px;margin:auto;padding:30px clamp(16px,4vw,48px) 55px;color:#e9f0eb}
   .neuro-head{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:24px}
   .neuro-back,.neuro-action,.neuro-tab{border:1px solid #3b5142;background:#1a2a20;color:#dce8dd;border-radius:9px;padding:9px 13px;cursor:pointer;font:inherit;font-size:12px}
   .neuro-kicker{color:#a7c88f;font-size:11px}.neuro-head h1{font-size:clamp(24px,4vw,34px);margin:5px 0}.neuro-head p{color:#8fa393;font-size:12px;margin:0}
   .neuro-progress{height:5px;background:#29392e;border-radius:9px;overflow:hidden;margin:18px 0 24px}.neuro-progress span{display:block;height:100%;background:#a7c88f;transition:width .2s}
   .neuro-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:18px;align-items:start}
   .neuro-sessions,.neuro-panel{border:1px solid #304237;background:#17231c;border-radius:14px;padding:15px}
   .neuro-sessions h3{font-size:13px;margin:0 0 12px}.neuro-session{width:100%;display:flex;gap:9px;text-align:right;align-items:center;border:1px solid transparent;background:transparent;color:#cbd8cd;border-radius:9px;padding:10px;cursor:pointer;margin:3px 0}
   .neuro-session.active{background:#26382b;border-color:#58734f;color:#e9f2e7}.neuro-session small{display:block;color:#83958a;font-size:10px;margin-top:3px}.neuro-session b{font-size:12px}
   .neuro-session-num{font:11px Arial;color:#a7c88f}
   .neuro-panel h2{font-size:20px;margin:4px 0}.neuro-panel .sub{color:#91a397;font-size:11px;margin:0 0 16px}
   .neuro-groups{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0 16px}.neuro-tab.active{background:#344a35;border-color:#739365;color:#eaf4e5}
   .neuro-image{width:100%;aspect-ratio:1.176;background-image:url('/Gym-Anatomy/neuro-atlas.webp');background-size:400% 200%;background-repeat:no-repeat;border:1px solid #405445;border-radius:12px;margin:12px 0 16px;box-shadow:0 12px 30px #0003}.neuro-image-note{font-size:10px;color:#829489;margin:-8px 0 12px;line-height:1.7}\n   .neuro-prompt{border:1px solid #3a4b3e;background:radial-gradient(ellipse at 50% 20%,#2c4131,#19271f 72%);border-radius:12px;padding:18px;min-height:230px}
   .neuro-prompt-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.neuro-prompt-head span{font-size:10px;color:#a7c88f}.neuro-number-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px;margin-top:20px}
   .neuro-number{display:flex;align-items:center;gap:10px;border:1px solid #455b49;background:#17251c;border-radius:9px;padding:11px;min-height:52px}
   .neuro-number i{font:12px Arial;color:#18241b;background:#b8d39e;border-radius:50%;width:26px;height:26px;display:grid;place-items:center;flex:none}
   .neuro-number span{font-size:12px;color:#d9e4da}.neuro-number em{font-size:10px;color:#9eafa2;display:block;font-style:normal;margin-top:3px}
   .neuro-answer{margin-top:14px;border:1px solid #34483a;background:#142019;border-radius:10px;padding:14px}
   .neuro-answer h3{font-size:12px;margin:0 0 10px}.neuro-answer-row{display:grid;grid-template-columns:30px 1fr 1fr;gap:10px;border-top:1px solid #2d3e32;padding:8px 0;font-size:11px}.neuro-answer-row:first-of-type{border-top:0}.neuro-answer-row b{color:#a7c88f;font:12px Arial}.neuro-answer-row span:last-child{direction:ltr;text-align:left;color:#b9c9bc;font-family:Arial,sans-serif}
   .neuro-controls{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.neuro-controls button{display:flex;align-items:center;gap:7px}
   .neuro-source{margin-top:17px;color:#829489;font-size:10px;line-height:1.8}
   @media(max-width:760px){.neuro-layout{grid-template-columns:1fr}.neuro-sessions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.neuro-sessions h3{grid-column:1/-1}.neuro-session{padding:8px}.neuro-answer-row{grid-template-columns:25px 1fr}.neuro-answer-row span:last-child{grid-column:2;text-align:right}.neuro-head{align-items:flex-start}.neuro-head h1{font-size:24px}}
  `}</style>
  <div className="neuro-head"><div><span className="neuro-kicker">GYM ANATOMY · مختبر التشريح العصبي</span><h1>الفحص التشريحي</h1><p>ثماني جلسات دراسية من مرجع التشريح العصبي المرفوع</p></div><button className="neuro-back" onClick={onBack}><ChevronLeft size={15}/> العودة إلى أطلس الكتف</button></div>
  <div className="neuro-progress"><span style={{width:progress+'%'}}/></div>
  <div className="neuro-layout">
   <aside className="neuro-sessions"><h3>جلسات المرجع</h3>{sessions.map((s,i)=><button key={i} className={'neuro-session '+(session===i?'active':'')} onClick={()=>change(i,0)}><span className="neuro-session-num">{String(i+1).padStart(2,'0')}</span><span><b>{s.title}</b><small>صفحات {s.pages}</small></span></button>)}</aside>
   <section className="neuro-panel"><span className="neuro-kicker">الجلسة {session+1} · صفحة المرجع {card.page}</span><h2>{current.title}</h2><p className="sub">اختر مجموعة، ثم حاول تسمية البنى قبل كشف مفتاح الإجابة.</p>
    <div className="neuro-groups">{current.groups.map((g,i)=><button key={i} className={'neuro-tab '+(group===i?'active':'')} onClick={()=>change(session,i)}>{g.name}</button>)}</div>
    <div className="neuro-image" role="img" aria-label={'صورة مرجعية من صفحة '+card.page+' في الملف'} style={{backgroundPosition:(session%4*100/3)+'% '+(Math.floor(session/4)*100)+'%'}}/><p className="neuro-image-note">مقتطف مصوّر من صفحة {card.page} في المرجع. حاول تسمية الأرقام قبل كشف مفتاح الإجابة.</p>\n    <div className="neuro-prompt"><div className="neuro-prompt-head"><span>بطاقة مراجعة · {card.name}</span><span>{card.items.length} تسميات</span></div><div className="neuro-number-grid">{card.items.map((item,i)=><div className="neuro-number" key={i}><i>{i+1}</i><span>{revealed?item[1]:'حاول تسمية البنية رقم '+(i+1)}{revealed&&showLatin&&<em>{item[0]}</em>}</span></div>)}</div></div>
    {revealed&&<div className="neuro-answer"><h3><CheckCircle2 size={15} style={{verticalAlign:'middle',marginLeft:6}}/> مفتاح الإجابة · عربي ولاتيني</h3>{card.items.map((item,i)=><div className="neuro-answer-row" key={i}><b>{i+1}</b><span>{item[1]}</span><span>{item[0]}</span></div>)}</div>}
    <div className="neuro-controls"><button className="neuro-action" onClick={()=>setRevealed(v=>!v)}>{revealed?<EyeOff size={15}/>:<Eye size={15}/>} {revealed?'إخفاء الإجابات':'كشف الإجابات'}</button><button className="neuro-action" onClick={()=>setShowLatin(v=>!v)}><BookOpen size={15}/>{showLatin?'إخفاء اللاتينية':'إظهار اللاتينية'}</button><button className="neuro-action" onClick={()=>setRevealed(false)}><RotateCcw size={15}/> إعادة المحاولة</button></div>
    <div className="neuro-controls" style={{justifyContent:'space-between'}}><button className="neuro-action" onClick={prev} disabled={session===0&&group===0}><ChevronRight size={15}/> السابق</button><button className="neuro-action" onClick={next} disabled={session===sessions.length-1&&group===current.groups.length-1}>التالي <ChevronLeft size={15}/></button></div>
    <p className="neuro-source">المصدر: «عملي تشريح عصبية – د. عيسى موسى»، صور وتسميات الجلسات بحسب صفحات المرجع المذكورة. هذا القسم أداة مراجعة تعليمية، ويُنصح بمطابقة التسميات مع النسخة الأصلية عند الدراسة.</p>
   </section>
  </div>
 </main>;
}
