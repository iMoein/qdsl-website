import React from 'react';
import {ArrowLeft,CheckCircle2,GraduationCap,MessageCircle,Send,ShieldCheck} from 'lucide-react';
import {membershipPlans,money,type MembershipPlan} from './membershipPlans';
export function MembershipContact({plan,onPlan}:{plan:MembershipPlan,onPlan:(p:MembershipPlan)=>void}){
 const selected=membershipPlans[plan],bot='https://t.me/QdslBot?start=membership_'+plan;
 return <><section id="membership-contact" className="membership-contact" aria-labelledby="membership-contact-title">
  <div className="contact-intro"><span className="contact-symbol"><MessageCircle size={28}/></span><div className="kicker">شروع عضویت</div><h3 id="membership-contact-title">اشتراکت را از طریق تلگرام فعال کن.</h3><p>طرح عضویت را انتخاب کن و در گفت‌وگوی خصوصی با بات QDSL مراحل ثبت اطلاعات و پرداخت را ادامه بده. نیازی به وارد کردن اطلاعات بانکی در سایت نیست.</p><a className="contact-telegram" href="https://t.me/QdslBot" target="_blank" rel="noopener noreferrer"><Send size={17}/> ارتباط در تلگرام <bdi>@QdslBot</bdi></a>
  </div>
  <div className="contact-form">
   <div className="contact-coverage"><GraduationCap size={17} strokeWidth={1.8}/><div><small>عضویت فعلی ویژه</small><strong>مهندسی نرم‌افزار · کارشناسی ناپیوسته</strong></div></div><fieldset><legend>طرح عضویت</legend><div className="contact-plans">{(['student','friend'] as const).map(p=><label key={p} className={p===plan?'selected':''}><input type="radio" name="plan" value={p} checked={p===plan} onChange={()=>onPlan(p)}/><span>{membershipPlans[p].title}<small>{money(membershipPlans[p].price)} تومان{p==='friend'?' / نفر':' / ترم'}</small></span></label>)}</div></fieldset>
   <div className="contact-order-summary"><div><small>طرح انتخابی</small><strong>{selected.title}</strong></div><div><small>{plan==='friend'?'مبلغ هر نفر با ۱۰٪ تخفیف':'مبلغ یک ترم'}</small><strong>{money(selected.price)} تومان</strong></div></div>
   {plan==='friend'&&<div className="contact-result"><CheckCircle2 size={18}/><p>در بات لینک معرفی اختصاصی دریافت می‌کنی. هر نفر جداگانه ثبت‌نام و واریز می‌کند؛ تأیید پس از تکمیل درخواست هر دو نفر انجام می‌شود.</p></div>}
   <div className="contact-payment-info"><span><ShieldCheck size={19}/> پرداخت با انتقال بانکی</span><p>پرداخت آنلاین درگاه بانکی نداریم. فقط پس از نمایش اطلاعات معتبر حساب مقصد در بات واریز کن. رسید به معنی تأیید خودکار پرداخت نیست.</p></div>
   <a className="btn primary" href={bot} target="_blank" rel="noopener noreferrer"><Send size={18}/> ادامه خرید در تلگرام <ArrowLeft size={17}/></a>
   <p className="contact-privacy">برای حفظ امنیت، شماره کامل کارت مبدأ، رمز کارت، CVV2 و گذرواژه خود را ارسال نکن. اگر فروش هنوز فعال نشده باشد، بات از تو درخواست واریز نمی‌کند.</p>
  </div>
 </section>
  <section className="contact-steps" aria-labelledby="membership-steps-title"><div className="contact-steps-heading"><div className="kicker">راهنمای عضویت</div><h3 id="membership-steps-title">مراحل خرید اشتراک</h3></div><ol><li><span>۱</span><div><b>ثبت مشخصات و طرح</b><small>نام، شماره دانشجویی یا موبایل و مشخصات ورود را در بات وارد کن.</small></div></li><li><span>۲</span><div><b>واریز و ارسال رسید</b><small>کارت به کارت یا پل، طبق اطلاعات حساب مقصدی که بات نمایش می‌دهد.</small></div></li><li><span>۳</span><div><b>بررسی واریز توسط مدیریت</b><small>رسید، بانک مبدأ، چهار رقم آخر و شماره مرجع با واریز واقعی تطبیق داده می‌شوند.</small></div></li><li><span>۴</span><div><b>دریافت اطلاعات ورود</b><small>پس از تأیید، شناسه و لینک پنل در بات ارسال می‌شود و رمز اولیه از طریق مدیریت تحویل داده می‌شود.</small></div></li></ol></section>
 </>;
}
