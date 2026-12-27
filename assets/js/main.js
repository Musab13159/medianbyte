document.addEventListener('DOMContentLoaded',()=>{
  const header=document.querySelector('.site-header');
  const onScroll=()=>header?.classList.toggle('scrolled',window.scrollY>18);
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  const heroVideo=document.querySelector('.hero-background-video');
  if(heroVideo&&!matchMedia('(prefers-reduced-motion: reduce)').matches){heroVideo.play().catch(()=>{})}
  const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.primary-nav');
  toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');nav?.classList.toggle('open',open)});
  const closeNav=()=>{toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Menu openen');nav?.classList.remove('open');
    const languageMenu=nav?.querySelector('.language-menu');
    if(languageMenu)languageMenu.hidden=true;
    nav?.querySelector('.language-current')?.setAttribute('aria-expanded','false');
  };
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
  document.addEventListener('click',event=>{if(nav?.classList.contains('open')&&!event.target.closest('.nav-wrap'))closeNav()});
  window.matchMedia('(min-width: 701px)').addEventListener('change',event=>{if(event.matches)closeNav()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav?.classList.contains('open')){closeNav();toggle?.focus()}});
  const languageButton=document.querySelector('.language-current');const languageMenu=document.querySelector('.language-menu');
  const activeLanguage=localStorage.getItem('nyvex-language')==='en'?'EN':'NL';
  document.documentElement.lang=activeLanguage==='EN'?'en':'nl';
  if(languageButton)languageButton.innerHTML=`${activeLanguage} <span aria-hidden="true">⌄</span>`;
  if(activeLanguage==='EN')window.nyvexApplyEnglish?.();
  const consentKey='nyvex-cookie-consent-v3';
  const cookieCopy=activeLanguage==='EN'?{
    title:'Your cookie choice',text:'We use browser storage for your language and cookie preferences. This site currently does not use analytics or advertising cookies. Your choice is saved in this browser.',accept:'Accept',reject:'Refuse',settings:'Cookie settings',policy:'Cookie policy'
  }:{
    title:'Jouw cookiekeuze',text:'We gebruiken browseropslag voor je taal- en cookievoorkeur. Deze website gebruikt op dit moment geen analytics- of advertentiecookies. Je keuze wordt in deze browser bewaard.',accept:'Accepteren',reject:'Weigeren',settings:'Cookie-instellingen',policy:'Cookiebeleid'
  };
  const cookieBanner=document.createElement('section');
  cookieBanner.className='cookie-consent';cookieBanner.setAttribute('aria-label',cookieCopy.title);cookieBanner.setAttribute('aria-live','polite');
  cookieBanner.innerHTML=`<div class="cookie-consent-copy"><strong>${cookieCopy.title}</strong><p>${cookieCopy.text} <a href="${location.pathname.includes('/projects/')?'../':''}cookies.html">${cookieCopy.policy}</a></p></div><div class="cookie-consent-actions"><button type="button" class="cookie-reject">${cookieCopy.reject}</button><button type="button" class="cookie-accept">${cookieCopy.accept}</button></div>`;
  document.body.append(cookieBanner);
  const saveCookieChoice=choice=>{try{localStorage.setItem(consentKey,JSON.stringify({choice,updatedAt:new Date().toISOString()}))}catch{}cookieBanner.hidden=true};
  try{const saved=JSON.parse(localStorage.getItem(consentKey)||'null');if(saved?.choice==='accepted'||saved?.choice==='rejected'){cookieBanner.hidden=true}else{cookieBanner.hidden=false}}catch{cookieBanner.hidden=false}
  cookieBanner.querySelector('.cookie-accept').addEventListener('click',()=>saveCookieChoice('accepted'));
  cookieBanner.querySelector('.cookie-reject').addEventListener('click',()=>saveCookieChoice('rejected'));
  languageButton?.addEventListener('click',()=>{const open=languageButton.getAttribute('aria-expanded')!=='true';languageButton.setAttribute('aria-expanded',String(open));if(languageMenu)languageMenu.hidden=!open});
  const setLanguage=code=>{localStorage.setItem('nyvex-language',code);location.reload()};
  languageMenu?.querySelectorAll('[data-language]').forEach(option=>option.addEventListener('click',()=>setLanguage(option.dataset.language)));
  document.addEventListener('click',event=>{if(languageMenu&&!event.target.closest('.language-switch')){languageMenu.hidden=true;languageButton?.setAttribute('aria-expanded','false')}});
  languageButton?.addEventListener('keydown',event=>{if(event.key==='Escape'){languageMenu.hidden=true;languageButton.setAttribute('aria-expanded','false')}});
  document.querySelectorAll('.faq-question').forEach(button=>button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded))}));
  const reveals=document.querySelectorAll('main section:not(.hero),.service-item,.why-grid article,.steps article,.work-card,.service-costs article,.about-info-card');
  document.querySelectorAll('.home-page .portfolio .work-grid').forEach(grid=>{
    let wheelTarget=grid.scrollLeft;let wheelFrame=0;
    grid.addEventListener('wheel',event=>{
      if(Math.abs(event.deltaY)<=Math.abs(event.deltaX))return;
      if(!wheelFrame)wheelTarget=grid.scrollLeft;
      const multiplier=event.deltaMode===1?16:event.deltaMode===2?grid.clientWidth:1;
      const next=Math.max(0,Math.min(grid.scrollWidth-grid.clientWidth,wheelTarget+event.deltaY*multiplier));
      if(next===wheelTarget)return;
      event.preventDefault();wheelTarget=next;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){grid.scrollLeft=wheelTarget;return}
      if(!wheelFrame){
        const animateWheel=()=>{
          const remaining=wheelTarget-grid.scrollLeft;
          if(Math.abs(remaining)<0.6){grid.scrollLeft=wheelTarget;wheelFrame=0;return}
          grid.scrollLeft+=remaining*.18;wheelFrame=requestAnimationFrame(animateWheel)
        };
        wheelFrame=requestAnimationFrame(animateWheel)
      }
    },{passive:false});
  });
  const revealGroups=new Map();
  reveals.forEach(el=>{el.setAttribute('data-reveal','');const group=el.parentElement;const index=revealGroups.get(group)||0;el.style.setProperty('--reveal-delay',`${index*85}ms`);revealGroups.set(group,index+1)});
  if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12});reveals.forEach(el=>observer.observe(el))}else reveals.forEach(el=>el.classList.add('is-visible'));
  const form=document.querySelector('.contact-form');
  if(form){
    const status=form.querySelector('.form-status');
    const english=()=>document.documentElement.lang==='en';
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      const submit=form.querySelector('[type=submit]');
      submit.disabled=true;
      status.className='form-status';
      status.textContent=english()?'Sending your message…':'Bericht wordt verstuurd…';
      try{
        const values=Object.fromEntries(new FormData(form));
        if(values.website)throw new Error('Invalid submission');
        const endpoint=new URL(form.action);
        endpoint.pathname='/ajax'+endpoint.pathname;
        const response=await fetch(endpoint,{
          method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
          body:JSON.stringify(values)
        });
        const result=await response.json();
        if(!response.ok || String(result.success)!=='true'){
          if(/activat|confirm/i.test(result.message||'')){
            status.className='form-status error';
            status.textContent=english()?'The form is awaiting activation by the site owner.':'Het formulier wacht op activering door de website-eigenaar.';
            return;
          }
          throw new Error('Submission failed');
        }
        status.className='form-status success';
        status.textContent=english()?'Thank you! Your message has been received.':'Bedankt! Je bericht is ontvangen.';
        form.reset();
      }catch{
        status.className='form-status error';
        status.textContent=english()?'Your message could not be sent. Please try again or email us directly.':'Je bericht kon niet worden verstuurd. Probeer het opnieuw of mail ons direct.';
      }finally{submit.disabled=false}
    });
  }
});
