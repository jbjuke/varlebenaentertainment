// Add approved MP3 clips here. Example: {title:"Historical fiction", file:"assets/historical.mp3"}
const demos = [];
const byId=id=>document.getElementById(id);
if(byId('demos')) for(const demo of demos){
 const box=document.createElement('figure'),label=document.createElement('figcaption'),player=document.createElement('audio');
 label.textContent=demo.title;player.controls=true;player.preload='none';player.src=demo.file;
 player.setAttribute('aria-label',demo.title);box.append(label,player);byId('demos').append(box);
}
const project=new URLSearchParams(location.search).get('project');
if(project && byId('message'))byId('message').value='Please send information about '+project+'.\n\nGenre and project details: ';
if(byId('plan')){
 const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
 const plan=byId('plan'), words=byId('words'),platform=byId('platform'),extra=byId('extra'),request=byId('request');
 function estimate(){
  const full=platform && plan.value==='250',many=full && platform.selectedIndex===3;
  if(platform){byId('up').hidden=!full;byId('more').hidden=!many}
  const n=words.valueAsNumber,rate=Number(plan.value);
  if(!words.validity.valid || n>100000000 || (many && (!extra.validity.valid||extra.valueAsNumber>100))){
   byId('sum').textContent='—';byId('math').textContent='Enter a positive whole word count and a valid number of platforms.';request.hidden=true;return;
  }
  request.hidden=false;
  const fee=full?[0,105,105,175+(many?70*extra.valueAsNumber:0)][platform.selectedIndex]:0;
  const hours=n/9300,over=Math.max(0,n-80000)*.004;
  const amount=platform?Math.max(1,hours)*rate+fee:rate+over;
  const detail=platform?'About '+hours.toFixed(2)+' finished hours at '+money(rate)+'/hour'+(hours<1?' (one-hour minimum)':'')+(fee?' + '+money(fee)+' for '+platform.selectedOptions[0].text+(many?' ('+(2+extra.valueAsNumber)+' total)':''):''):money(rate)+' package + '+money(over)+' for extra words';
  byId('sum').textContent=money(amount);byId('math').textContent=detail;
  request.href='contact.html?'+new URLSearchParams({service:platform?'Audiobook production':'Publication planning',project:plan.selectedOptions[0].text+' for '+n+' words. Estimated total '+money(amount)+' ('+detail+')'})+'#inquiry';
 }
 byId('estimate').addEventListener('input',estimate);estimate();window.addEventListener('pageshow',estimate)
}
