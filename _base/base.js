const SQ={tg:document.body.dataset.tg,name:document.body.dataset.name,ru:document.documentElement.lang==='ru',slug:location.pathname.split('/').filter(Boolean).pop()};
SQ.toast=m=>{let t=document.querySelector('.sq-toast');if(!t){t=document.createElement('div');t.className='sq-toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.classList.add('on');clearTimeout(SQ._t);SQ._t=setTimeout(()=>t.classList.remove('on'),3400)};
// Demo mini-CRM: buyurtma shu brauzerda saqlanadi va ../_crm/ panelida ko'rinadi
SQ.store=lines=>{try{const k='sq:'+SQ.slug,a=JSON.parse(localStorage.getItem(k)||'[]');a.unshift({id:'m'+Date.now(),n:SQ.ru?'Клиент с сайта':'Saytdan mijoz',l:lines,st:0,t:Date.now()});localStorage.setItem(k,JSON.stringify(a.slice(0,30)))}catch(e){}};
SQ.send=async lines=>{lines=[...lines,...SQ.$$('.sq-opts input:checked').map(i=>i.value)].filter(Boolean);SQ.store(lines);const txt=[(SQ.ru?'Здравствуйте! Заявка с сайта ':'Assalomu alaykum! Saytdan buyurtma: ')+SQ.name,...lines.map(l=>'— '+l)].join('\n');
 try{await navigator.clipboard.writeText(txt);SQ.toast(SQ.ru?'Текст заявки скопирован. Заявка появилась и в панели владельца.':'Buyurtma matni nusxalandi. U egasi panelida ham paydo bo\'ldi.')}catch(e){SQ.toast(txt)}
 setTimeout(()=>window.open(SQ.tg,'_blank','noopener'),400)};
SQ.$=(s,r=document)=>r.querySelector(s);SQ.$$=(s,r=document)=>[...r.querySelectorAll(s)];
{const d=document.querySelector('.sq-demo');if(d){const a=document.createElement('a');a.className='sq-crm';a.href='../_crm/?s='+SQ.slug;a.textContent=SQ.ru?'Панель владельца (демо) →':'Egasi paneli (demo) →';d.after(a)}}
