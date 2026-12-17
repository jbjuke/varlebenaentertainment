const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});document.getElementById('year').textContent=new Date().getFullYear(); 
const form=document.getElementById('inquiry');
if(form){
 const service=document.getElementById('service');
 const recipient=document.getElementById('recipient');
 const statusLine=document.getElementById('status');
 const requested=new URLSearchParams(location.search).get('service');
 if([...service.options].some(o=>o.value===requested))service.value=requested;
 function updateRecipient(){
  const address=service.selectedOptions[0].dataset.inbox;
  recipient.href='mailto:'+address;
  recipient.textContent=address;
  statusLine.textContent='';
  return address;
 }
 updateRecipient();
 service.addEventListener('change',updateRecipient);
 window.addEventListener('pageshow',updateRecipient);
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const address=updateRecipient();
  const subject='Varlebena | '+service.value;
  const body='Name: '+document.getElementById('name').value+'\nEmail: '+document.getElementById('email').value+'\n\n'+document.getElementById('message').value;
  location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  statusLine.textContent='If your email application did not open, email '+address+' directly.';
 });
}
