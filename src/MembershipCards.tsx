import React from 'react';
import {ArrowLeft,Check,GraduationCap,Users,Tag} from 'lucide-react';
import {membershipPlans,money,type MembershipPlan} from './membershipPlans';
export function MembershipCards({plan,onPlan}:{plan:MembershipPlan,onPlan:(p:MembershipPlan)=>void}){
 return <div className="pricing">{(['student','friend'] as const).map(key=>{
  const p=membershipPlans[key],selected=plan===key,friend=key==='friend',Icon=friend?Users:GraduationCap;
  return <article key={key} onClick={e=>{if((e.target as HTMLElement).closest('a'))return;onPlan(key);document.getElementById('membership-contact')?.scrollIntoView({block:'start'});}} className={'price-card membership-option '+(friend?'friend-option ':'')+(selected?'is-selected':'')}>
   <div className="plan-top"><span className="price-icon"><Icon size={25}/></span><span className={'plan-choice '+(selected?'chosen':'')}><span className="plan-radio">{selected&&<Check size={12}/>}</span>{selected?'انتخاب شما':'انتخاب طرح'}</span></div>
   <div className="plan-heading"><h3>{p.title}</h3>{friend&&<span className="discount-tag"><Tag size={13}/> ۱۰٪ تخفیف</span>}</div>
   <p>{p.description}</p>
   <div className="plan-price-area"><div className="plan-original">{friend?<><del>{money(p.original)} تومان</del><span>قیمت اصلی هر نفر</span></>:<span>تعرفه عضویت فردی</span>}</div><div className="price">{money(p.price)} <small>تومان{friend?' / نفر':''}</small></div><div className="period">یک ترم · معادل ماهانه {money(p.monthly)} تومان*</div></div>
   <div className="plan-saving">{friend?<><strong>۴۰۰٬۰۰۰ تومان کمتر برای هر نفر</strong><small>در مجموع ۸۰۰٬۰۰۰ تومان تخفیف برای دو نفر</small></>:<><strong>با معرفی دوست، ۱۰٪ کمتر پرداخت کن</strong><small>قیمت هر نفر با طرح دونفره: ۳٬۶۰۰٬۰۰۰ تومان</small></>}</div>
   <hr/><ul>{p.features.map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul>
   <a className={'btn plan-select '+(selected?'primary':'secondary')} href="#membership-contact" aria-current={selected?'true':undefined} onClick={()=>onPlan(key)}>{friend?'انتخاب عضویت با دوست':'انتخاب عضویت دانشجو'} <ArrowLeft size={17}/></a>
  </article>
 })}</div>
}
