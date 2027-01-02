'use strict';
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#main-nav');
function closeMenu(returnFocus=false){if(!menuButton)return;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Menü öffnen');navigation.classList.remove('is-open');if(returnFocus)menuButton.focus();}
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Menü schliessen':'Menü öffnen');navigation.classList.toggle('is-open',open);});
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
  const focusNames={local:'Local SEO',geo:'GEO',both:'Local SEO + GEO','not-sure':'Noch nicht sicher'};
  function requestDetails(){
    const fields=new FormData(form),get=key=>String(fields.get(key)||'').trim();
    return {name:get('name'),email:get('email'),business:get('business'),website:get('website'),area:get('area'),focus:focusNames[get('focus')]||'Noch nicht sicher'};
  }
  function validDetails(details){
    if(!form.reportValidity())return false;
    if(!details.name||!details.business||!details.area||!details.website||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)){
      status.hidden=false;status.textContent='Bitte geben Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Firmendaten ein.';
      return false;
    }
    return true;
  }
  function requestMessage(details){
    return `Bitte vereinbaren Sie einen kostenlosen 20-Minuten-Check für meinen Betrieb und einen relevanten Konkurrenten.\n\nFirma: ${details.business}\nWebsite: ${details.website}\nOrt / Einzugsgebiet: ${details.area}\nInteresse an: ${details.focus}\nName: ${details.name}\nAntwortadresse: ${details.email}\n\nBitte schlagen Sie einen passenden Termin vor.\n\n${details.name}`;
  }
  function prepareDraft(details){
    const subject=`Kostenloser 20-Minuten-Check - ${details.business}`,message=requestMessage(details);
    const text=document.querySelector('#draft-text');
    text.value=`An: contact@imperialinkconsulting.com\nBetreff: ${subject}\n\n${message}`;text.readOnly=true;
    document.querySelector('#open-email').href=`mailto:contact@imperialinkconsulting.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    status.hidden=false;status.textContent=unconfirmed?'Ihr ungesendeter Entwurf ist bereit. Die frühere Übermittlung konnte nicht bestätigt werden. Fragen Sie bei uns nach, bevor Sie die Anfrage erneut senden.':'Ihr ungesendeter Entwurf steht unten. Sie entscheiden, ob Sie ihn aus Ihrem E-Mail-Programm senden.';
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
      status.hidden=false;status.textContent='Online-Anfragen sind hier nicht verfügbar. Sie können stattdessen einen E-Mail-Entwurf erstellen.';
      return;
    }
    inFlight=true;unconfirmed=false;draft.hidden=true;submitButton.disabled=true;draftButton.disabled=true;
    form.setAttribute('aria-busy','true');submitButton.textContent='Ihre Anfrage wird gesendet …';
    status.hidden=false;status.textContent='Ihre Anfrage wird gesendet …';
    const controller=typeof AbortController==='function'?new AbortController():null;
    const timer=controller?setTimeout(()=>controller.abort(),20000):null;
    let rejected=false;
    try{
      const response=await fetch('https://api.emailjs.com/api/v1.0/email/send',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({service_id:config.SERVICE_ID,template_id:config.TEMPLATE_ID,user_id:config.PUBLIC_KEY,template_params:{
          to_email:config.TO_EMAIL,from_name:details.name,from_email:details.email,message:requestMessage(details),
          company_name:details.business,phone:'N/A',source:'Imperial Ink website / free 20-minute review',ad_spend:'N/A',website:details.website,question:`Kostenloser 20-Minuten-Check: ${details.focus}`
        }}),...(controller?{signal:controller.signal}:{})
      });
      if(response.status!==200){rejected=true;throw Error('Provider did not accept the request');}
      accepted=true;status.textContent='Anfrage gesendet. Der Termin für Ihren Check muss noch bestätigt werden.';
      submitButton.textContent='Anfrage gesendet';
    }catch{
      unconfirmed=!rejected;
      status.textContent=rejected?'Ihre Anfrage wurde nicht gesendet. Versuchen Sie es erneut oder erstellen Sie einen E-Mail-Entwurf.':'Wir konnten die Übermittlung nicht bestätigen. Ihre Angaben stehen noch hier. Fragen Sie bei uns nach, bevor Sie die Anfrage erneut senden.';
      submitButton.textContent='Anfrage erneut senden';
    }finally{
      if(timer!==null)clearTimeout(timer);
      inFlight=false;form.setAttribute('aria-busy','false');submitButton.disabled=accepted;draftButton.disabled=accepted;
    }
  });
}
document.querySelector('#copy-draft')?.addEventListener('click',async()=>{
  const text=document.querySelector('#draft-text'),status=document.querySelector('#draft-status');
  try{await navigator.clipboard.writeText(text.value);status.textContent='Entwurf kopiert, nicht gesendet. Fügen Sie ihn in Ihr E-Mail-Programm ein und prüfen Sie ihn vor dem Versand.';}
  catch{text.focus();text.select();status.textContent='Der ungesendete Entwurf ist markiert. Kopieren Sie ihn in Ihr E-Mail-Programm und prüfen Sie ihn vor dem Versand.';}
});
