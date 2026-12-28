const langToggle=document.getElementById('langToggle');
let currentLang='ar';
function setLanguage(lang){currentLang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-ar][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});langToggle.textContent=lang==='ar'?'EN':'عربي';}
langToggle.addEventListener('click',()=>setLanguage(currentLang==='ar'?'en':'ar'));
const toast=document.getElementById('toast');let toastTimer;
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{const value=button.dataset.copy;try{await navigator.clipboard.writeText(value);toast.textContent=currentLang==='ar'?'تم نسخ الأمر':'Command copied';}catch{const area=document.createElement('textarea');area.value=value;document.body.appendChild(area);area.select();document.execCommand('copy');area.remove();toast.textContent=currentLang==='ar'?'تم نسخ الأمر':'Command copied';}toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1900);}));

const verifyChecks=[...document.querySelectorAll('.verify-check')];
const verifyPercent=document.getElementById('verifyPercent');
const verifyProgress=document.getElementById('verifyProgress');
function updateVerify(){const done=verifyChecks.filter(item=>item.checked).length;const percent=Math.round(done/verifyChecks.length*100);verifyPercent.textContent=percent+'%';verifyProgress.style.width=percent+'%';}
verifyChecks.forEach(item=>item.addEventListener('change',updateVerify));
