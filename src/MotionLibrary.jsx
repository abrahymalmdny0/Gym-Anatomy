import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Play, Pause, RotateCcw, Gauge, Layers, Info } from 'lucide-react';

const motions = [
  { id:'abduction', name:'تبعيد الكتف', latin:'Shoulder abduction', plane:'المستوى الجبهي', range:180, muscles:['الدالية – الألياف الوسطى','فوق الشوكة (بدء الحركة)','المنشارية الأمامية وشبه المنحرفة لتدوير لوح الكتف'], note:'تبدأ فوق الشوكة المساهمة في أول درجات الحركة، ثم تزداد مساهمة الدالية. حركة لوح الكتف تشارك في المدى الكامل.' },
  { id:'flexion', name:'ثني الكتف', latin:'Shoulder flexion', plane:'المستوى السهمي', range:180, muscles:['الدالية – الألياف الأمامية','الصدرية الكبرى – الجزء الترقوي','الغرابية العضدية والرأس الطويل للعضلة ذات الرأسين كمساعدتين'], note:'تتغير مساهمة العضلات بحسب زاوية الذراع ووضع الجذع ولوح الكتف.' },
  { id:'external', name:'الدوران الوحشي', latin:'External rotation', plane:'المستوى الأفقي', range:90, muscles:['تحت الشوكة','المدورة الصغيرة','الدالية – الألياف الخلفية كمساعدة'], note:'تحت الشوكة والمدورة الصغيرة من أهم مدوّرات العضد للخارج، وتساهمان أيضاً في تثبيت رأس العضد.' }
];

export default function MotionLibrary(){
 const [motionId,setMotionId]=useState('abduction');
 const [progress,setProgress]=useState(0);
 const [playing,setPlaying]=useState(false);
 const [speed,setSpeed]=useState(1);
 const [overlay,setOverlay]=useState(true);
 const motion=useMemo(()=>motions.find(m=>m.id===motionId)||motions[0],[motionId]);
 const angle=Math.round(progress/100*motion.range);
 useEffect(()=>{ if(!playing)return; const timer=setInterval(()=>setProgress(p=>p>=100?0:Math.min(100,p+speed)),45); return ()=>clearInterval(timer); },[playing,speed,motionId]);
 const choose=id=>{setMotionId(id);setProgress(0);setPlaying(false)};
 const reset=()=>{setProgress(0);setPlaying(false)};
 return <main className="motion-page" dir="rtl">
  <div className="motion-heading"><div><span className="eyebrow">مكتبة الحركة · مختبر الكتف</span><h1>شاهد الحركة وهي تحدث</h1><p>استكشف مدى حركة المفصل، وتتبّع العضلات المساهمة خطوة بخطوة.</p></div><span className="motion-heading-icon"><Activity size={26}/></span></div>
  <div className="motion-layout">
   <aside className="motion-picker"><div className="motion-picker-head"><span className="eyebrow">الحركات المتاحة</span><b>مفصل الكتف</b></div>{motions.map((m,i)=><button key={m.id} className={'motion-choice '+(motionId===m.id?'active':'')} onClick={()=>choose(m.id)}><span className="motion-choice-index">{String(i+1).padStart(2,'0')}</span><span><b>{m.name}</b><small>{m.latin}</small></span><span className="motion-choice-arrow">‹</span></button>)}</aside>
   <section className="motion-viewer">
    <div className="motion-viewer-head"><div><span className="eyebrow">عرض تفاعلي مبسّط</span><h2>{motion.name}</h2><small>{motion.plane} · المدى التعليمي المعروض حتى {motion.range}°</small></div><span className="motion-live"><i/> حركة تفاعلية</span></div>
    <div className="motion-canvas">
     <svg viewBox="0 0 520 430" role="img" aria-label={'رسم تعليمي مبسط لحركة '+motion.name}>
      <defs><linearGradient id="bodyShade" x1="0" x2="1"><stop offset="0" stopColor="#82988a"/><stop offset="1" stopColor="#c0cdbf"/></linearGradient></defs>
      <path d="M170 58 Q260 22 350 58 L385 185 Q350 225 345 305 L175 305 Q170 225 135 185 Z" fill="url(#bodyShade)" opacity=".18" stroke="#9eb4a2" strokeWidth="3"/>
      <path d="M170 62 Q260 100 350 62 M260 72 L260 300" fill="none" stroke="#6d8876" strokeWidth="2" strokeDasharray="5 7"/>
      <circle cx="260" cy="135" r="13" fill="#d8c18a" stroke="#f0d99c" strokeWidth="3"/>
      <path d="M260 135 L260 280" stroke="#f0d99c" strokeWidth="22" strokeLinecap="round" opacity=".16"/>
      {overlay && [0.25,0.5,0.75].map((v,i)=><g key={i} transform={`rotate(${(motion.id==='external'?1:-1)*motion.range*v} 260 135)`} opacity=".13"><path d="M260 135 L260 267 L260 370" fill="none" stroke="#c3d6b0" strokeWidth="19" strokeLinecap="round"/><circle cx="260" cy="267" r="11" fill="#c3d6b0"/></g>)}
      <g transform={`rotate(${(motion.id==='external'?-1:1)*angle} 260 135)`}>
       <path d="M260 135 L260 267" stroke="#d7bd85" strokeWidth="28" strokeLinecap="round"/>
       <path d="M260 267 L260 365" stroke="#b6c5b5" strokeWidth="21" strokeLinecap="round"/>
       <circle cx="260" cy="267" r="12" fill="#e1c98e" stroke="#f0d99c" strokeWidth="3"/>
       <path d="M260 365 l-13 30 M260 365 l13 30" stroke="#b6c5b5" strokeWidth="8" strokeLinecap="round"/>
       <path d="M246 150 Q224 164 238 195" stroke="#79c28b" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".9"/>
      </g>
      <path d="M260 135 L260 42" stroke="#f0d99c" strokeDasharray="5 6" opacity=".35"/>
      <path d={motion.id==='external'?'M260 135 A92 92 0 0 0 168 135':'M260 135 A92 92 0 0 1 352 227'} fill="none" stroke="#9bc47b" strokeWidth="3" strokeDasharray="5 5"/>
      <text x="260" y="414" textAnchor="middle" fill="#9eb2a1" fontSize="12">زاوية الحركة الحالية: {angle}°</text>
     </svg>
     <div className="motion-angle"><span>زاوية المفصل</span><b>{angle}°</b></div>
    </div>
    <div className="motion-controls">
     <div className="motion-buttons"><button className="motion-play" onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={17}/>:<Play size={17}/>} {playing?'إيقاف مؤقت':'تشغيل الحركة'}</button><button className="motion-reset" onClick={reset}><RotateCcw size={16}/> إعادة</button><button className={'motion-reset '+(overlay?'selected':'')} onClick={()=>setOverlay(v=>!v)}><Layers size={16}/> آثار الوضعيات</button></div>
     <input className="motion-range" type="range" min="0" max="100" value={progress} onChange={e=>{setProgress(Number(e.target.value));setPlaying(false)}} aria-label="تقدم الحركة"/>
     <div className="motion-range-labels"><span>بداية الحركة</span><b>{progress}%</b><span>نهاية المدى</span></div>
     <div className="motion-speed"><Gauge size={15}/><span>سرعة العرض</span>{[0.5,1,2].map(v=><button key={v} className={speed===v?'active':''} onClick={()=>setSpeed(v)}>{v}×</button>)}</div>
    </div>
   </section>
  </div>
  <div className="motion-bottom-grid"><article className="motion-muscles-card"><div className="motion-card-title"><span className="eyebrow">العضلات المشاركة</span><h3>من المسؤول عن الحركة؟</h3></div>{motion.muscles.map((m,i)=><div className="motion-muscle-row" key={m}><span>{String(i+1).padStart(2,'0')}</span><b>{m}</b></div>)}</article><article className="motion-note-card"><Info size={19}/><span className="eyebrow">معلومة حركية</span><p>{motion.note}</p><small>هذا رسم تخطيطي تعليمي مبسّط، وليس تصويراً حيوياً أو قياساً سريرياً للحركة.</small></article></div>
  <div className="motion-learning-path"><span className="eyebrow">مسار التعلّم</span><div><b>العظم والمفصل</b><i>←</i><b>العضلات</b><i>←</i><b>الوظيفة</b><i>←</i><b>الحركة</b></div></div>
 </main>
}
