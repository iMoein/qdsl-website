export type MembershipPlan='student'|'friend';
export const membershipPlans={
 student:{title:'عضویت دانشجو',price:4000000,monthly:1000000,original:4000000,discount:0,description:'یک ترم کامل برای مطالعه منظم و هدفمند',features:['فضای شخصی درس‌ها و یادداشت‌ها','آرشیو منابع مشمول عضویت','مدیریت زمان، تقویم و آزمون‌ها','آزمایشگاه‌های مجاز هر درس']},
 friend:{title:'عضویت با دوست',price:3600000,monthly:900000,original:4000000,discount:10,description:'با هم شروع کنید، هر نفر کمتر هزینه کند',features:['تمام امکانات طرح دانشجو','حساب مستقل برای هر دانشجو','۴۰۰ هزار تومان صرفه‌جویی برای هر نفر','۸۰۰ هزار تومان صرفه‌جویی برای دو نفر']}
} as const;
export const money=(n:number)=>n.toLocaleString('fa-IR');
