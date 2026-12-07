'use strict';
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#main-nav');
function closeMenu(returnFocus=false){if(!menuButton)return;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');navigation.classList.remove('is-open');if(returnFocus)menuButton.focus();}
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');navigation.classList.toggle('is-open',open);});
navigation?.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuButton?.getAttribute('aria-expanded')==='true')closeMenu(true);});

document.querySelectorAll('[role="tablist"]').forEach(group=>{
  const tabs=[...group.querySelectorAll('[role="tab"]')];
  function activate(tab,focus=false){tabs.forEach(item=>{const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;document.getElementById(item.getAttribute('aria-controls')).hidden=!selected;});if(focus)tab.focus();}
  tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',event=>{let target;if(event.key==='ArrowRight')target=tabs[(index+1)%tabs.length];if(event.key==='ArrowLeft')target=tabs[(index-1+tabs.length)%tabs.length];if(event.key==='Home')target=tabs[0];if(event.key==='End')target=tabs[tabs.length-1];if(target){event.preventDefault();activate(target,true);}});});
});

const focusChoices=[...document.querySelectorAll('input[name="focus"]')];
const requestedFocus=new URLSearchParams(location.search).get('focus');
const requestedChoice=focusChoices.find(choice=>choice.value===requestedFocus);
if(requestedChoice)focusChoices.forEach(choice=>{choice.checked=choice===requestedChoice;});
const form=document.querySelector('#review-form');
if(form){
  const submitButton=document.querySelector('#send-request');
  const draftButton=document.querySelector('#prepare-draft');
  const status=document.querySelector('#request-status');
  const draft=document.querySelector('#email-draft');
  let inFlight=false,accepted=false,unconfirmed=false;
  const focusNames={local:'Local SEO',geo:'GEO',both:'Local SEO + GEO','not-sure':'Not sure yet'};
  const heardNames={google:'Google',ai:'ChatGPT or another AI tool',linkedin:'LinkedIn',email:'An email from us',referral:'A friend or client',other:'Somewhere else'};
  function requestDetails(){
    const fields=new FormData(form),get=key=>String(fields.get(key)||'').trim();
    return {name:get('name'),email:get('email'),business:get('business'),website:get('website'),area:get('area'),focus:focusNames[get('focus')]||'Not sure yet',heard:heardNames[get('heard')]||''};
  }
  function validDetails(details){
    if(!form.reportValidity())return false;
    if(!details.name||!details.business||!details.area||!details.website||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)){
      status.hidden=false;status.textContent='Please enter your name, reply email and business details before continuing.';
      return false;
    }
    return true;
  }
  function requestMessage(details){
    return `Please arrange a free 20-minute review of my business and one relevant competitor.\n\nBusiness: ${details.business}\nWebsite: ${details.website}\nTown / service area: ${details.area}\nInterested in: ${details.focus}\n${details.heard?`How you heard about us: ${details.heard}\n`:''}Name: ${details.name}\nReply email: ${details.email}\n\nPlease suggest a suitable time.\n\n${details.name}`;
  }
  function prepareDraft(details){
    const subject=`Free 20-minute review - ${details.business}`,message=requestMessage(details);
    const text=document.querySelector('#draft-text');
    text.value=`To: contact@imperialinkconsulting.com\nSubject: ${subject}\n\n${message}`;text.readOnly=true;
    document.querySelector('#open-email').href=`mailto:contact@imperialinkconsulting.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    status.hidden=false;status.textContent=unconfirmed?'Your unsent draft is ready. The earlier submission could not be confirmed. Check with us before sending again to avoid duplicate requests.':'Your unsent draft is ready below. You decide whether to send it from your email app.';
    draft.hidden=false;draft.focus();draft.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  draftButton?.addEventListener('click',()=>{
    if(inFlight||accepted)return;
    const details=requestDetails();if(validDetails(details))prepareDraft(details);
  });
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(inFlight||accepted)return;
    const details=requestDetails();if(!validDetails(details))return;
    const config=typeof window!=='undefined'?window.IIC_EMAIL_CONFIG:null;
    if(!config||!['SERVICE_ID','TEMPLATE_ID','PUBLIC_KEY','TO_EMAIL'].every(key=>typeof config[key]==='string'&&config[key].trim())){
      status.hidden=false;status.textContent='Online requests are unavailable here. You can prepare an email draft instead.';
      return;
    }
    inFlight=true;unconfirmed=false;draft.hidden=true;submitButton.disabled=true;draftButton.disabled=true;
    form.setAttribute('aria-busy','true');submitButton.textContent='Sending your request…';
    status.hidden=false;status.textContent='Sending your request…';
    const controller=typeof AbortController==='function'?new AbortController():null;
    const timer=controller?setTimeout(()=>controller.abort(),20000):null;
    let rejected=false;
    try{
      const response=await fetch('https://api.emailjs.com/api/v1.0/email/send',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({service_id:config.SERVICE_ID,template_id:config.TEMPLATE_ID,user_id:config.PUBLIC_KEY,template_params:{
          to_email:config.TO_EMAIL,from_name:details.name,from_email:details.email,message:requestMessage(details),
          company_name:details.business,phone:'N/A',source:'Imperial Ink website / free 20-minute review',ad_spend:'N/A',website:details.website,question:`Free 20-minute review: ${details.focus}`,how_heard:details.heard||'N/A'
        }}),...(controller?{signal:controller.signal}:{})
      });
      if(response.status!==200){rejected=true;throw Error('Provider did not accept the request');}
      accepted=true;status.textContent='Request submitted. Your review time still needs to be confirmed.';
      submitButton.textContent='Request submitted';
    }catch{
      unconfirmed=!rejected;
      status.textContent=rejected?'Your request wasn’t submitted. Try again or prepare an email draft.':'We couldn’t confirm submission. Your details are still here. Check with us before sending again to avoid duplicate requests.';
      submitButton.textContent='Try sending my request again';
    }finally{
      if(timer!==null)clearTimeout(timer);
      inFlight=false;form.setAttribute('aria-busy','false');submitButton.disabled=accepted;draftButton.disabled=accepted;
    }
  });
}
document.querySelector('#copy-draft')?.addEventListener('click',async()=>{
  const text=document.querySelector('#draft-text'),status=document.querySelector('#draft-status');
  try{await navigator.clipboard.writeText(text.value);status.textContent='Unsent draft copied. Paste it into your email service, review it and decide whether to send it.';}
  catch{text.focus();text.select();status.textContent='The unsent draft is selected. Use your device’s copy command and paste it into your email service. Review it before sending.';}
});
