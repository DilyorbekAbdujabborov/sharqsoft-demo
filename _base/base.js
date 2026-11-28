const SQ={tg:document.body.dataset.tg,name:document.body.dataset.name,ru:document.documentElement.lang==='ru'};
SQ.toast=m=>{let t=document.querySelector('.sq-toast');if(!t){t=document.createElement('div');t.className='sq-toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.classList.add('on');clearTimeout(SQ._t);SQ._t=setTimeout(()=>t.classList.remove('on'),3400)};
SQ.send=async lines=>{const txt=[(SQ.ru?'Здравствуйте! Заявка с сайта ':'Assalomu alaykum! Saytdan buyurtma: ')+SQ.name,...lines.filter(Boolean).map(l=>'— '+l)].join('\n');
 try{await navigator.clipboard.writeText(txt);SQ.toast(SQ.ru?'Текст заявки скопирован. Вставьте его в чат.':'Buyurtma matni nusxalandi. Chatga joylang.')}catch(e){SQ.toast(txt)}
 setTimeout(()=>window.open(SQ.tg,'_blank','noopener'),400)};
SQ.$=(s,r=document)=>r.querySelector(s);SQ.$$=(s,r=document)=>[...r.querySelectorAll(s)];
