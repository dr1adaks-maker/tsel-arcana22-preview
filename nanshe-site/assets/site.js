/* NANSHE frontend preview; strictly no network calls, cookies and no user data persistence. */
(() => {'use strict';
const $=(sel)=>document.querySelector(sel), $$=(sel)=>[...document.querySelectorAll(sel)];
// Consent preference storage is local only. There are NO analytics or advertising scripts in this build.
const KEY='nanshe_cookie_consent_v1', banner=$('#cookie-banner'), cookieOptions=$('#cookie-details');
function getCookiePrefs(){ try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch{return null}}
function setCookiePrefs(p){try{localStorage.setItem(KEY,JSON.stringify({...p,revision:1,recordedAt:new Date().toISOString()}))}catch(e){} hideBanner() }
function showBanner(){if(banner){banner.classList.add('visible');banner.removeAttribute('hidden')}}
function hideBanner(){if(banner){banner.classList.remove('visible');banner.setAttribute('hidden','')}}
if(!getCookiePrefs()) showBanner();
$$('[data-cookie-action]').forEach(b=>b.addEventListener('click',()=>{
const action=b.dataset.cookieAction;
if(action==='settings'){showBanner();if(cookieOptions){cookieOptions.hidden=false};return}
if(action==='necessary')setCookiePrefs({essential:true,analytics:false,marketing:false});
else if(action==='all')setCookiePrefs({essential:true,analytics:true,marketing:true});
else if(action==='save')setCookiePrefs({essential:true,analytics:!!$('#consent-analytics')?.checked,marketing:!!$('#consent-marketing')?.checked});
}));
if(getCookiePrefs()){const p=getCookiePrefs();if($('#consent-analytics'))$('#consent-analytics').checked=!!p.analytics;if($('#consent-marketing'))$('#consent-marketing').checked=!!p.marketing;}
const menu=$('#nav-links'), menuToggle=$('#menu-toggle');if(menu&&menuToggle){menuToggle.addEventListener('click',()=>{const open=!menu.classList.contains('open');menu.classList.toggle('open',open);menuToggle.setAttribute('aria-expanded',String(open))});$$('#nav-links a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}))}
const spheres={ 'Личность':'Как ты раскрываешь свои сильные стороны, особенности характера и внутренние ориентиры.', 'Духовность':'О ценностях, поиске смысла и индивидуальных символических ресурсах.', 'Отношения':'Как ты проявляешь себя в близости, общении и личных границах.', 'Реализация и финансы':'О талантах, профессиональных мотивах и отношении к материальным ресурсам.', 'Совместимость':'Символическое сопоставление двух дат рождения — без обещания предсказать будущее отношений.', 'Родовые программы':'О семейных сценариях как инструменте рефлексии, без утверждений о наследуемой судьбе.', 'Ресурсы и здоровье':'О символических ресурсах и привычках поддержки себя. Не медицинская консультация.'};
const choice=$('#sphere-select'), desc=$('#sphere-description'), pair=$('#partner-field');
function chooseSphere(s){if(choice)choice.value=s;$$('[data-sphere]').forEach(el=>{const selected=el.dataset.sphere===s;el.classList.toggle('active',selected);el.setAttribute('aria-pressed',String(selected))});if(desc)desc.innerHTML='<strong>'+s+'</strong> · '+(spheres[s]||'');if(pair)pair.hidden=s!=='Совместимость'}
$$('[data-sphere]').forEach(btn=>btn.addEventListener('click',()=>chooseSphere(btn.dataset.sphere)));
if(choice)choice.addEventListener('change',()=>{if(choice.value)chooseSphere(choice.value);else{if(pair)pair.hidden=true;$$('[data-sphere]').forEach(x=>x.classList.remove('active'))}});
const form=$('#consultation-form'), modal=$('#dialog-backdrop');function closeModal(){if(!modal)return;modal.classList.remove('visible');document.body.classList.remove('modal-open')}
if(form){form.addEventListener('submit',e=>{e.preventDefault();const feedback=$('#form-feedback');if(!form.reportValidity())return;
const dob=$('#dob'), partnerDob=$('#partner-dob');const today=new Date();const years18=new Date(today.getFullYear()-18,today.getMonth(),today.getDate());const chosen=new Date(dob.value+'T12:00:00');
if(Number.isNaN(chosen.getTime())||chosen>years18){feedback.textContent='Услуга доступна с 18 лет. Проверь дату рождения.';return}
if(pair&&!pair.hidden&&partnerDob&&(!partnerDob.value||new Date(partnerDob.value+'T12:00:00')>today)){feedback.textContent='Проверь вторую дату рождения.';return}
feedback.textContent='';if(modal){modal.classList.add('visible');document.body.classList.add('modal-open');$('#dialog-close')?.focus();}
// Deliberate: NO storage or network transmission of DOB, questions, or consents in the preview.
});}
$('#dialog-close')?.addEventListener('click',closeModal);$('#dialog-done')?.addEventListener('click',closeModal);modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
// Small decor, no random network or trackers, no repeating GPU-heavy canvas.
const particles=$('#star-particles');if(particles){for(let i=0;i<24;i++){let el=document.createElement('i');let x=((i*43+17)%96)+2;let y=((i*29+13)%86)+6;let size=(i%5===0?3.5:1.3+(i%3)*.65);el.style.cssText=`--x:${x}%;--y:${y}%;--s:${size}px;--o:${.17+(i%6)*.1};--d:${3+(i%6)}s;--delay:-${i%7}s;`;particles.appendChild(el)}}
const reveal=$$('.reveal');if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(v=>{if(v.isIntersecting){v.target.classList.add('in-view');observer.unobserve(v.target)}}),{threshold:.09});reveal.forEach(x=>observer.observe(x))}else reveal.forEach(x=>x.classList.add('in-view'));
})();