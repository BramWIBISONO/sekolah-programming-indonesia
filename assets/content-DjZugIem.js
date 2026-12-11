const k=["utm_source","utm_medium","utm_campaign","utm_content","utm_term"],p="spi-holiday-attribution",m=(a,e=200)=>a.replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,e),P=()=>{try{const a=sessionStorage.getItem(p);return a?JSON.parse(a):null}catch{return null}},I=()=>{const a=P(),e=new URLSearchParams(window.location.search),n=k.some(i=>e.get(i));if(a&&!n||a&&n&&a.utm_source)return a;let r="";try{if(document.referrer){const i=new URL(document.referrer);i.origin!==window.location.origin&&(r=`${i.origin}${i.pathname}`)}}catch{r=""}const t={utm_source:m(e.get("utm_source")||""),utm_medium:m(e.get("utm_medium")||""),utm_campaign:m(e.get("utm_campaign")||""),utm_content:m(e.get("utm_content")||""),utm_term:m(e.get("utm_term")||""),landing_page:m(window.location.pathname.replace("/sekolah-programming-indonesia/".replace(/\/$/,""),"")||"/",200),referrer:m(r,200)};try{sessionStorage.setItem(p,JSON.stringify(t))}catch{}return t},S=(a,e={})=>{const n={campaign_id:"spi_holiday_2026",...e};try{typeof window.gtag=="function"?window.gtag("event",a,n):Array.isArray(window.dataLayer)&&window.dataLayer.push({event:a,...n})}catch{}};let h=null;const f=a=>{h=a},b=()=>h,u={campaign:"spi_holiday_2026",name:"SPI Holiday Program 2026",tagline:"Empowering Imagination. Inspiring Innovation.",headline:"Make Your Holiday More Meaningful with Technology!",subheadline:"Explore Python and Artificial Intelligence in an exciting 3-day learning experience.",description:"Sekolah Programming Indonesia menghadirkan Holiday Program 2026 untuk membantu anak-anak dan remaja mengembangkan kreativitas, computational thinking, dan keterampilan teknologi melalui pembelajaran interaktif berbasis project selama tiga hari.",schedule:{displayDate:"21–23 Desember 2026",displayTime:"13.00 WIB",totalDays:3},consentVersion:"holiday-2026-v1",contactName:"Official SPI Indonesia",whatsappNumber:"6281246906335",whatsappDisplay:"+62 812-4690-6335",earlyBirdNotice:"Harga Early Bird berlaku untuk 10 peserta pertama pada masing-masing program, mengikuti ketersediaan kuota dan konfirmasi pembayaran oleh tim SPI.",pricingNotice:"Harga final dan ketersediaan Early Bird akan dikonfirmasi oleh tim SPI."},A={PYTHON:{id:"PYTHON",slug:"python",name:"Python Bootcamp",shortName:"Python",idPrefix:"PY",headline:"Turn Ideas into Real Python Projects in Just 3 Days!",description:"Belajar Python dari dasar, membuat project, serta mengembangkan kemampuan problem-solving dan computational thinking.",outcomes:["Learn Python from Zero","Build Your Own Project","Develop Problem-Solving Skills","Develop Computational Thinking"],earlyBird:199e3,normal:229e3,earlyBirdQuota:10},AI:{id:"AI",slug:"ai",name:"AI Bootcamp",shortName:"AI",idPrefix:"AI",headline:"Create, Explore, and Build with Artificial Intelligence in Just 3 Days!",description:"Mengenal cara kerja AI, membuat project dengan AI, serta menggunakan AI secara kreatif dan bertanggung jawab.",outcomes:["Understand How AI Works in Everyday Life","Try and Create Your Own AI Project","Generate Images with AI","Write with AI","Create Content with AI","Use AI Creatively and Responsibly"],earlyBird:199e3,normal:229e3,earlyBirdQuota:10}},T=["PYTHON","AI"],_={learningMode:null,venue:null,ageRange:null,laptopRequirement:null,certificate:null,learningMaterials:null,refundPolicy:null,reschedulePolicy:null},w=()=>Object.entries(_).filter(a=>typeof a[1]=="string"&&a[1].trim()!==""),E=a=>`Rp${Math.round(a).toLocaleString("id-ID")}`,D=[{title:"Learn by Doing",description:"Belajar melalui praktik langsung dan eksplorasi teknologi."},{title:"Build Real Projects",description:"Mengembangkan ide menjadi project nyata."},{title:"Develop Computational Thinking",description:"Melatih kemampuan berpikir logis, sistematis, dan kreatif."},{title:"Explore Future Skills",description:"Mengenal keterampilan teknologi yang relevan dengan perkembangan dunia."}],R=[{question:"Bagaimana cara mendaftar?",answer:"Isi formulir pendaftaran dan tunggu konfirmasi dari tim SPI melalui WhatsApp."},{question:"Bagaimana cara mendapatkan harga Early Bird?",answer:"Harga Early Bird mengikuti ketersediaan kuota dan konfirmasi pembayaran oleh tim SPI."},{question:"Apakah saya bisa mengikuti kedua program?",answer:"Saat ini peserta hanya dapat memilih satu program karena kedua program memiliki jadwal yang sama."},{question:"Kapan pendaftaran dinyatakan resmi?",answer:"Pendaftaran dinyatakan resmi setelah pembayaran berhasil diverifikasi oleh tim SPI."},{question:"Bagaimana jika saya membutuhkan informasi tambahan?",answer:"Silakan menghubungi Official SPI Indonesia melalui WhatsApp."}],N=["TK","SD Kelas 1","SD Kelas 2","SD Kelas 3","SD Kelas 4","SD Kelas 5","SD Kelas 6","SMP Kelas 7","SMP Kelas 8","SMP Kelas 9","SMA Kelas 10","SMA Kelas 11","SMA Kelas 12","Mahasiswa","Lainnya"],j=[{label:"Siswa aktif SPI",value:"ACTIVE"},{label:"Pernah menjadi siswa SPI",value:"FORMER"},{label:"Belum pernah menjadi siswa SPI",value:"NEW"}],B=["Belum pernah belajar programming","Pernah belajar Scratch / mBlock","Pernah belajar Python","Pernah belajar bahasa pemrograman lainnya"],M=["Belum pernah menggunakan AI","Pernah menggunakan ChatGPT, Gemini, atau AI sejenisnya","Pernah membuat konten menggunakan AI","Pernah membuat project menggunakan AI"],H=["Instagram","Facebook","TikTok","WhatsApp","Website SPI","Google Search","Google Maps","Informasi dari sekolah","Rekomendasi teman atau keluarga","Teacher atau Staff SPI","Lainnya"],O=/^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,q=a=>{const n=String(a||"").replace(/[\s\-().]/g,"").match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);return n?`+62${n[1]}`:""},C=(a,e=new Date)=>{const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(a);if(!n)return!1;const[r,t,i]=[Number(n[1]),Number(n[2]),Number(n[3])],s=new Date(Date.UTC(r,t-1,i));if(s.getUTCFullYear()!==r||s.getUTCMonth()!==t-1||s.getUTCDate()!==i||r<1950)return!1;const g=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return s.getTime()<=g},d={registration_received:{required:["registration_id","student_name","parent_name","program_name"],message:`Halo Tim Sekolah Programming Indonesia! 👋

Saya telah melakukan pendaftaran SPI Holiday Program 2026 melalui website SPI.

*DETAIL PENDAFTARAN*
Registration ID: {{registration_id}}
Nama Peserta: {{student_name}}
Nama Orang Tua: {{parent_name}}
Program: {{program_name}}
Jadwal: {{program_schedule}}
Waktu: {{program_time}}

Mohon informasi mengenai ketersediaan kuota, harga Early Bird, dan prosedur pembayaran selanjutnya.

Terima kasih.`},payment_instruction:{required:["registration_id","student_name","program_name","price_category","formatted_amount_due"],message:`Halo Tim SPI! 👋

Saya telah menerima informasi pembayaran SPI Holiday Program 2026.

*DETAIL PENDAFTARAN*
Registration ID: {{registration_id}}
Nama Peserta: {{student_name}}
Program: {{program_name}}
Kategori Harga: {{price_category}}
Nominal Pembayaran: {{formatted_amount_due}}

Saya ingin melakukan konfirmasi mengenai pembayaran program tersebut.

Terima kasih.`},payment_confirmed:{required:["registration_id","student_name","program_name"],message:`Halo Tim SPI! 👋

Saya telah menerima konfirmasi resmi pendaftaran SPI Holiday Program 2026.

*DETAIL PESERTA*
Registration ID: {{registration_id}}
Nama Peserta: {{student_name}}
Program: {{program_name}}
Status Pembayaran: Lunas

Mohon informasi mengenai persiapan sebelum mengikuti Bootcamp.

Terima kasih.`},bootcamp_reminder:{required:["registration_id","student_name","program_name"],message:`Halo Tim SPI! 👋

Saya telah menerima reminder SPI Holiday Program 2026.

Registration ID: {{registration_id}}
Nama Peserta: {{student_name}}
Program: {{program_name}}

Saya ingin menanyakan informasi mengenai persiapan dan pelaksanaan Bootcamp.

Terima kasih.`},program_completion:{required:["registration_id","student_name","program_name"],message:`Halo Tim SPI! 👋

Terima kasih atas pelaksanaan SPI Holiday Program 2026.

Registration ID: {{registration_id}}
Nama Peserta: {{student_name}}
Program: {{program_name}}

Saya ingin mengetahui informasi mengenai program pembelajaran SPI selanjutnya.

Terima kasih.`},general_inquiry:{required:[],message:`Halo Tim Sekolah Programming Indonesia! 👋

Saya mendapatkan informasi mengenai SPI Holiday Program 2026 melalui website SPI.

Saya tertarik untuk mengetahui lebih lanjut mengenai Python Bootcamp dan AI Bootcamp.

Mohon informasi mengenai program, jadwal, harga, dan prosedur pendaftaran.

Terima kasih.`}},L=(a,e={})=>{const n=d[a]||d.general_inquiry,r=o=>String(o??"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"").replace(/\s+/g," ").trim().slice(0,150),t={program_schedule:u.schedule.displayDate,program_time:u.schedule.displayTime};Object.keys(e).forEach(o=>{const l=r(e[o]);l&&(t[o]=l)});const g=(n.required.every(o=>t[o])?n:d.general_inquiry).message.replace(/\{\{(\w+)\}\}/g,(o,l)=>t[l]||"").replace(/[ \t]+\n/g,`
`);return`https://wa.me/${u.whatsappNumber}?text=${encodeURIComponent(g)}`},y="https://www.sekolahprogrammingindonesia.com",c=(a,e)=>{const n={utm_source:e.utm_source,utm_medium:e.utm_medium,utm_campaign:u.campaign};Object.keys(e).forEach(t=>{t in n||(n[t]=e[t])});const r=Object.entries(n).filter(([,t])=>t).map(([t,i])=>`${encodeURIComponent(t)}=${encodeURIComponent(i)}`).join("&");return`${y}${a}?${r}`};`${y}`,c("/holiday/python",{utm_source:"poster",utm_medium:"qr",utm_content:"python_bootcamp"}),c("/holiday/ai",{utm_source:"poster",utm_medium:"qr",utm_content:"ai_bootcamp"});export{M as A,D as B,O as E,R as F,N as G,u as H,H as M,A as P,j as S,T as a,B as b,L as c,I as d,w as e,E as f,b as g,C as i,q as n,f as s,S as t};
