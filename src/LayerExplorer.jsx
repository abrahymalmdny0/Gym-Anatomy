import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Layers3, RotateCcw, Info, Bone, Dumbbell } from 'lucide-react';

const structures = {
  clavicle: {name:'الترقوة',en:'Clavicle',kind:'عظم',desc:'عظم طويل مقوّس يصل الطرف العلوي بالهيكل المحوري عبر المفصل القصي الترقوي، ويعمل كدعامة تُبعد الكتف عن القفص الصدري.'},
  sternum: {name:'عظم القص',en:'Sternum',kind:'عظم',desc:'عظم مسطح في منتصف جدار الصدر الأمامي، ترتبط به غضاريف الأضلاع العلوية مباشرة أو بصورة غير مباشرة.'},
  scapula: {name:'لوح الكتف',en:'Scapula',kind:'عظم',desc:'عظم مسطح مثلثي على الجدار الخلفي الوحشي للصدر، ويوفر سطحاً واتصالات لعدد كبير من عضلات الكتف.'},
  humerus: {name:'عظم العضد',en:'Humerus',kind:'عظم',desc:'العظم الطويل للذراع؛ يتصل بلوح الكتف عند المفصل الحقاني العضدي وتثبت عليه عضلات الكتف.'},
  pectoralis: {name:'العضلة الصدرية الكبرى',en:'Pectoralis major',kind:'عضلة سطحية',desc:'عضلة سطحية واسعة من جدار الصدر الأمامي، وتساهم في تقريب العضد وثنيه ودورانه الإنسي بحسب أليافها ووضع الذراع.'},
  deltoid: {name:'العضلة الدالية',en:'Deltoid',kind:'عضلة سطحية',desc:'تغطي مفصل الكتف؛ أليافها الأمامية والوسطى والخلفية تتشارك في ثني الذراع وتبعيده وبسطه.'},
  pecMinor: {name:'العضلة الصدرية الصغرى',en:'Pectoralis minor',kind:'عضلة عميقة',desc:'تقع عميقاً للصدرية الكبرى، وتمتد من الأضلاع إلى الناتئ الغرابي، وتساعد على تثبيت لوح الكتف وتحريكه.'},
  serratus: {name:'العضلة المنشارية الأمامية',en:'Serratus anterior',kind:'عضلة عميقة',desc:'تثبت الحافة الإنسية للوح الكتف على جدار الصدر، وتساهم في تقديمه ودورانه للأعلى.'},
  trapezius: {name:'العضلة شبه المنحرفة',en:'Trapezius',kind:'عضلة سطحية',desc:'عضلة سطحية كبيرة في أعلى الظهر؛ أجزاؤها ترفع لوح الكتف وتخفضه وتقرّبه وتساهم في تدويره للأعلى.'},
  infraspinatus: {name:'العضلة تحت الشوكة',en:'Infraspinatus',kind:'عضلة عميقة',desc:'تنشأ من الحفرة تحت الشوكة وتساهم في الدوران الوحشي للعضد وتثبيت رأسه في الحُقّ.'},
  rhomboid: {name:'المعينيتان',en:'Rhomboids',kind:'عضلات عميقة',desc:'تصلان العمود الفقري بالحافة الإنسية للوح الكتف، وتساهمان في سحبه نحو العمود الفقري وتثبيته.'},
  latissimus: {name:'الظهرية العريضة',en:'Latissimus dorsi',kind:'عضلة سطحية',desc:'عضلة واسعة من الظهر تصل إلى العضد، وتساهم في بسطه وتقريبه ودورانه الإنسي.'}
};

const layerDefs = [
  {id:'surface',label:'العضلات السطحية',color:'#d47c68'},
  {id:'deep',label:'العضلات العميقة',color:'#d5a45e'},
  {id:'bones',label:'العظام',color:'#d8cfb8'},
  {id:'outline',label:'حدود الجسم',color:'#91a99a'}
];

export default function LayerExplorer(){
  const [view,setView]=useState('front');
  const [visible,setVisible]=useState({surface:true,deep:true,bones:true,outline:true});
  const [selected,setSelected]=useState('clavicle');
  const item=structures[selected];
  const shown=useMemo(()=>Object.keys(visible).filter(k=>visible[k]),[visible]);
  const toggle=id=>setVisible(v=>({...v,[id]:!v[id]}));
  const reset=()=>{setVisible({surface:true,deep:true,bones:true,outline:true});setView('front');setSelected('clavicle')};
  const pick=(id)=>setSelected(id);
  return <main className="layer-explorer" dir="rtl">
    <header className="layer-heading">
      <div><span className="eyebrow">GYM ANATOMY · مستكشف الطبقات</span><h1>من السطح إلى العمق</h1><p>استكشف طبقات منطقة الكتف والصدر، وأخفِ أو أظهر المجموعات لفهم مواقعها وعلاقاتها.</p></div>
      <span className="layer-heading-mark"><Layers3 size={27}/></span>
    </header>
    <div className="layer-workspace">
      <section className="layer-visual-panel">
        <div className="layer-panel-top"><div><span className="eyebrow">رسم تشريحي تفاعلي</span><h2>{view==='front'?'منظر أمامي':'منظر خلفي'}</h2></div><div className="layer-view-switch"><button className={view==='front'?'active':''} onClick={()=>setView('front')}>أمامي</button><button className={view==='back'?'active':''} onClick={()=>setView('back')}>خلفي</button></div></div>
        <div className="layer-svg-wrap">
          <svg viewBox="0 0 600 570" role="img" aria-label={'مخطط تعليمي لطبقات الكتف والصدر، منظر '+(view==='front'?'أمامي':'خلفي')}>
            <defs>
              <linearGradient id="layerBody" x1="0" x2="1"><stop offset="0" stopColor="#82998a" stopOpacity=".14"/><stop offset="1" stopColor="#b8c8b7" stopOpacity=".28"/></linearGradient>
              <linearGradient id="layerMuscle" x1="0" x2="1"><stop offset="0" stopColor="#a94f48"/><stop offset="1" stopColor="#d98570"/></linearGradient>
            </defs>
            {visible.outline&&<g fill="url(#layerBody)" stroke="#91a99a" strokeWidth="3" opacity=".8">
              <path d="M206 54 Q300 22 394 54 L448 118 Q470 164 455 232 L430 300 L414 505 Q300 530 186 505 L170 300 L145 232 Q130 164 152 118 Z"/>
              <path d="M205 66 Q172 72 140 118 L103 220 Q91 248 112 260 Q132 268 146 239 L193 166 M395 66 Q428 72 460 118 L497 220 Q509 248 488 260 Q468 268 454 239 L407 166" fill="none"/>
            </g>}
            {view==='front' ? <>
              {visible.bones&&<g fill="none" stroke="#d8cfb8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity=".92">
                <path d="M300 104 Q255 91 207 113 Q177 127 151 151 M300 104 Q345 91 393 113 Q423 127 449 151"/>
                <path d="M300 100 L300 355" strokeWidth="13"/>
                <path d="M300 165 Q248 164 213 193 Q190 220 204 253 M300 165 Q352 164 387 193 Q410 220 396 253" strokeWidth="5"/>
                <path d="M300 195 Q238 191 212 231 M300 195 Q362 191 388 231 M300 229 Q239 225 219 265 M300 229 Q361 225 381 265 M300 264 Q247 259 228 294 M300 264 Q353 259 372 294" strokeWidth="4"/>
                <path d="M145 151 Q126 202 154 250 Q176 278 201 275 M455 151 Q474 202 446 250 Q424 278 399 275" strokeWidth="5"/>
                <path d="M449 151 Q465 184 467 224 L472 356" strokeWidth="13"/>
                <path d="M151 151 Q135 184 133 224 L128 356" strokeWidth="13"/>
              </g>}
              {visible.deep&&<g fill="#c68b4f" stroke="#e0b16d" strokeWidth="2" opacity=".9">
                <path d="M215 165 Q250 147 286 171 L281 226 Q255 214 231 244 L207 224 Z"/>
                <path d="M385 165 Q350 147 314 171 L319 226 Q345 214 369 244 L393 224 Z"/>
                <path d="M183 231 Q205 218 222 239 L208 303 Q183 290 174 267 Z"/>
                <path d="M417 231 Q395 218 378 239 L392 303 Q417 290 426 267 Z"/>
                <path d="M182 276 Q203 267 218 287 L207 330 Q187 321 177 304 Z"/>
                <path d="M418 276 Q397 267 382 287 L393 330 Q413 321 423 304 Z"/>
              </g>}
              {visible.surface&&<g fill="url(#layerMuscle)" stroke="#e29a82" strokeWidth="2" opacity=".92">
                <path d="M205 118 Q244 94 293 119 L292 179 Q272 205 256 255 Q228 241 204 212 Q188 170 205 118 Z"/>
                <path d="M395 118 Q356 94 307 119 L308 179 Q328 205 344 255 Q372 241 396 212 Q412 170 395 118 Z"/>
                <path d="M154 147 Q179 119 207 127 Q224 151 209 198 L181 244 Q151 221 144 190 Z"/>
                <path d="M446 147 Q421 119 393 127 Q376 151 391 198 L419 244 Q449 221 456 190 Z"/>
              </g>}
            </> : <>
              {visible.bones&&<g fill="none" stroke="#d8cfb8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity=".92">
                <path d="M300 92 L300 410" strokeWidth="13"/>
                <path d="M300 150 Q250 124 196 143 L151 177 M300 150 Q350 124 404 143 L449 177"/>
                <path d="M300 166 L219 195 L181 273 L222 316 L300 273 L378 316 L419 273 L381 195 Z" strokeWidth="5"/>
                <path d="M300 166 L300 273" strokeWidth="5"/>
                <path d="M449 177 L467 356 M151 177 L133 356" strokeWidth="13"/>
                <path d="M300 273 Q245 303 219 355 M300 273 Q355 303 381 355" strokeWidth="5"/>
              </g>}
              {visible.deep&&<g fill="#c68b4f" stroke="#e0b16d" strokeWidth="2" opacity=".9">
                <path d="M210 186 Q250 168 292 188 L287 260 Q249 242 219 274 L192 241 Z"/>
                <path d="M390 186 Q350 168 308 188 L313 260 Q351 242 381 274 L408 241 Z"/>
                <path d="M211 277 Q248 260 290 282 L280 329 Q245 313 218 346 Z"/>
                <path d="M389 277 Q352 260 310 282 L320 329 Q355 313 382 346 Z"/>
              </g>}
              {visible.surface&&<g fill="url(#layerMuscle)" stroke="#e29a82" strokeWidth="2" opacity=".92">
                <path d="M152 121 Q217 91 294 132 L282 254 Q249 281 219 310 Q170 262 152 121 Z"/>
                <path d="M448 121 Q383 91 306 132 L318 254 Q351 281 381 310 Q430 262 448 121 Z"/>
                <path d="M205 285 Q248 260 293 286 L276 375 Q235 389 200 354 Z"/>
                <path d="M395 285 Q352 260 307 286 L324 375 Q365 389 400 354 Z"/>
              </g>}
            </>}
            <g fill="#dbe6dc" fontSize="13" fontWeight="600">
              <text x="300" y="38" textAnchor="middle">{view==='front'?'الصدر والكتف':'الظهر ولوح الكتف'}</text>
              <text x="300" y="548" textAnchor="middle" fill="#9caf9f" fontSize="10">مخطط طبقي تعليمي مبسّط — ليس تصويراً تشريحياً حقيقياً</text>
            </g>
          </svg>
        </div>
        <div className="layer-legend">{layerDefs.map(l=><span key={l.id}><i style={{background:l.color}}/>{l.label}</span>)}</div>
        <div className="layer-note"><Info size={15}/> هذا مخطط SVG تعليمي مبسّط يوضح فكرة تراكب الطبقات، وليس نموذجاً بشرياً مصوّراً أو مرجعاً للقياسات التشريحية الدقيقة.</div>
      </section>
      <aside className="layer-controls-panel">
        <div className="layer-controls-title"><div><span className="eyebrow">التحكم بالطبقات</span><h2>إظهار وإخفاء</h2></div><button onClick={reset} title="إعادة الضبط"><RotateCcw size={16}/></button></div>
        <div className="layer-toggle-list">{layerDefs.map(l=><button key={l.id} className={visible[l.id]?'enabled':''} onClick={()=>toggle(l.id)}><i style={{background:l.color}}/><span>{l.label}</span>{visible[l.id]?<Eye size={16}/>:<EyeOff size={16}/>}</button>)}</div>
        <div className="layer-structure-list"><span className="eyebrow">تعرّف على البنى</span><div className="layer-structure-buttons">
          {(view==='front'?['clavicle','sternum','humerus','pectoralis','deltoid','pecMinor','serratus']:['scapula','humerus','trapezius','infraspinatus','rhomboid','latissimus']).map(id=><button key={id} className={selected===id?'active':''} onClick={()=>pick(id)}>{structures[id].name}<small>{structures[id].en}</small></button>)}
        </div></div>
        <article className="layer-selected-card"><div className="layer-selected-head"><span>{item.kind}</span><Dumbbell size={17}/></div><h3>{item.name}</h3><small>{item.en}</small><p>{item.desc}</p></article>
        <div className="layer-visible-count"><Layers3 size={15}/> {shown.length} من 4 طبقات ظاهرة</div>
      </aside>
    </div>
  </main>;
}
