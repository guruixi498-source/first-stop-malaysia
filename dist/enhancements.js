// Travel tools share the existing page router and preserve its converter/demo.
const stages = {
  before: { title: '出发前，准备得从容一点', items: [
    ['查看文化提醒','先了解参访、用餐与交流中的小细节。','culture'],
    ['准备交流短句','把打车、点餐和问路常用表达复制保存。','chat'],
    ['熟悉马币换算','填入你准备使用的参考汇率，估算旅行花费。','money']] },
  arrival: { title: '刚落地，先安顿好自己', items: [
    ['和司机说清需求','目的地、停车位置、开窗，先用一句话沟通。','chat'],
    ['核对手边的花费','把马币金额换算成人民币，心里有数。','money'],
    ['看看附近有什么','按城市浏览目的地，再从地图确认位置。','places']] },
  local: { title: '在当地，让每一次相遇更轻松', items: [
    ['找一份当地滋味','按城市挑美食，点餐前表达口味偏好。','food'],
    ['安排一次城市漫步','看看推荐理由与参访提醒，再打开地图。','places'],
    ['了解日常礼仪','尊重个人与场所的差异，不确定就先问。','culture']] }
};
let travelStage='before', foodCity='all', placeCity='all', phraseCategory='all';
const stagePanel=()=>`<h3>${stages[travelStage].title}</h3><div class="stage-grid">${stages[travelStage].items.map(x=>`<a class="stage-link" href="#${x[2]}"><strong>${x[0]}</strong><span>${x[1]}</span></a>`).join('')}</div>`;
const originalHome=home;
home=()=>originalHome().replace('<div class="facts">',`<section class="journey" aria-label="按旅行阶段查找"><div class="section-head"><div><div class="eyebrow">YOUR NEXT STEP</div><h2>你现在，在哪一步？</h2></div></div><div class="filter-bar" role="group" aria-label="旅行阶段">${[['before','出发前'],['arrival','刚落地'],['local','在当地']].map(([key,label])=>`<button type="button" data-stage="${key}" aria-pressed="${travelStage===key}">${label}</button>`).join('')}</div><div id="stage-panel" aria-live="polite">${stagePanel()}</div></section><div class="facts">`);

const comparisons=[
 ['冷气车里，开窗前问一句','在一些乘车场景里，你可能习惯直接开窗。','车内可能开着冷气，司机与同乘者各有偏好。','先问“May I open the window?”，得到同意再开窗。'],
 ['参访宗教场所，先看现场指引','不同宗教场所的着装与拍摄要求并不一样。','进入参访区域前，可能需要调整着装或脱鞋。','查看入口标识；拍照、进入礼拜区域前询问工作人员。'],
 ['递接物品，留意对方习惯','你可能习惯用离物品较近的一只手递接。','部分当地社群的交往中，会更注重右手递接。','可以优先用右手或双手，留意对方示意。'],
 ['一起吃饭，先问饮食偏好','聚餐时，你可能习惯直接点菜或分享食物。','同桌的人可能有清真、素食或其他饮食要求。','先问能吃什么、是否介意共用餐具；不替别人判断。'],
 ['到别人家，先问是否脱鞋','你熟悉的家庭习惯未必适用于每一位主人。','不同家庭对鞋子、座位与室内空间有不同安排。','在门口停一下，问“Should I take off my shoes?”。'],
 ['打招呼，给对方选择空间','握手可能是你熟悉的初次见面方式。','有人偏好握手，也有人更习惯点头致意。','微笑、点头开场，等对方示意后再握手。']
];
const originalCulture=culture;
culture=()=>originalCulture().split('<div class="section-head">')[0]+`<div class="section-head"><div><h2>熟悉的习惯，换个场景再看</h2><p>以下是可能遇到的差异，不代表所有中国人或马来西亚人的习惯。</p></div></div><div class="comparison-list">${comparisons.map(c=>`<article class="card comparison"><h3>${c[0]}</h3><dl><div><dt>你可能熟悉</dt><dd>${c[1]}</dd></div><div><dt>当地可能不同</dt><dd>${c[2]}</dd></div><div class="suggestion"><dt>建议这样做</dt><dd>${c[3]}</dd></div></dl></article>`).join('')}</div>`;

const cities=[['all','全部城市'],['kl','吉隆坡'],['selangor','雪兰莪'],['penang','槟城']];
const filters=(kind,current)=>`<div class="filter-bar" role="group" aria-label="${kind==='food'?'美食':'景点'}城市筛选">${cities.map(([key,label])=>`<button type="button" data-${kind}-city="${key}" aria-pressed="${current===key}">${label}</button>`).join('')}</div>`;
const mapLink=(query,label)=>`<a class="secondary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}" target="_blank" rel="noopener noreferrer" aria-label="在地图中查找${label}（新窗口）">打开地图</a>`;
const foodItems=[
 {city:'selangor',name:'椰浆饭',en:'Nasi Lemak',emoji:'🍚',reason:'从椰香米饭和参巴酱，认识当地早餐风味。',tip:'点餐时可请店家把参巴酱分开；过敏或饮食要求请单独确认。',where:'Village Park Restaurant · 八打灵再也',map:'Village Park Restaurant Petaling Jaya',url:'https://villageparkofficial.com/'},
 {city:'kl',name:'印度煎饼',en:'Roti Canai',emoji:'🫓',reason:'一份煎饼配酱汁，适合作为认识当地早餐的起点。',tip:'想先试原味，可询问 roti kosong；酱汁口味与配料以店家为准。',where:'吉隆坡 · 查找附近餐馆',map:'roti canai Kuala Lumpur',url:'https://www.malaysia.travel/explore/20-awesome-and-true-malaysian-breakfast'},
 {city:'penang',name:'亚参叻沙',en:'Asam Laksa',emoji:'🍜',reason:'用一碗酸香汤面，探索槟城的街头滋味。',tip:'不同店家的配料与辣度不同，先询问再点餐。',where:'槟城 · 查找当地叻沙',map:'asam laksa George Town Penang',url:'https://www.mypenang.gov.my/'}
];
food=()=>heading('A TASTE OF MALAYSIA','这一站，想吃点什么？','按城市找一份当地滋味，再到地图里确认位置。')+filters('food',foodCity)+`<p class="result-count" role="status">找到 ${foodItems.filter(x=>foodCity==='all'||x.city===foodCity).length} 个美食探索起点</p><div class="large-grid">${foodItems.filter(x=>foodCity==='all'||x.city===foodCity).map(x=>`<article class="card discovery"><div class="food-badge" aria-hidden="true">${x.emoji}</div><span class="tag">${cities.find(c=>c[0]===x.city)[1]}</span><h2>${x.name}</h2><div class="food-title">${x.en}</div><h3>为什么试试</h3><p>${x.reason}</p><div class="visit-note"><strong>点餐提醒</strong><p>${x.tip}</p></div><p class="location-label">${x.where}</p><div class="card-actions">${mapLink(x.map,x.name)}<a class="text-link" href="${x.url}" target="_blank" rel="noopener noreferrer">查看参考信息</a></div></article>`).join('')}</div><p class="note">地图搜索结果由地图服务提供；营业时间、菜单、价格及饮食认证请向店家确认。</p>`;
const placeItems=[
 {city:'kl',name:'双子塔与 KLCC',type:'城市地标',reason:'从城市地标开始，把周边漫步放进吉隆坡的第一站。',tip:'如计划登塔，先查看官方票务与开放安排；地图搜索不代表已预约。',map:'Petronas Twin Towers Kuala Lumpur',url:'https://www.petronastwintowers.com.my/'},
 {city:'selangor',name:'黑风洞 Batu Caves',type:'文化参访',reason:'把洞穴景观与宗教文化放进同一次参访。',tip:'台阶较多，穿舒适鞋；遵守现场着装、拍摄与参访指引。',map:'Batu Caves Selangor',url:'https://ebrochures.malaysia.travel/en/kuala-lumpur/52-55-beyond-the-city/'},
 {city:'penang',name:'乔治市 George Town',type:'街区漫步',reason:'从街道、建筑和美食，慢慢认识槟城的多元文化。',tip:'从吉隆坡出发需另行安排城际交通；户外行程注意天气和休息。',map:'George Town Penang',url:'https://www.mypenang.gov.my/'}
];
places=()=>heading('PLACES TO EXPLORE','选一座城，慢慢认识','先看推荐理由与参访提醒，再打开地图规划自己的路线。')+filters('place',placeCity)+`<p class="result-count" role="status">找到 ${placeItems.filter(x=>placeCity==='all'||x.city===placeCity).length} 个目的地</p><div class="large-grid">${placeItems.filter(x=>placeCity==='all'||x.city===placeCity).map(x=>`<article class="card discovery"><div class="destination-icon">${icon('places')}</div><span class="tag">${cities.find(c=>c[0]===x.city)[1]} · ${x.type}</span><h2>${x.name}</h2><h3>为什么去</h3><p>${x.reason}</p><div class="visit-note"><strong>参访提醒</strong><p>${x.tip}</p></div><div class="card-actions">${mapLink(x.map,x.name)}<a class="text-link" href="${x.url}" target="_blank" rel="noopener noreferrer">查看官方信息</a></div></article>`).join('')}</div>`;

const phraseItems=[
 ['general','你好','Hello.','Hai.'],['general','谢谢','Thank you.','Terima kasih.'],
 ['taxi','请送我到这个地址','Please take me to this address.','Tolong hantar saya ke alamat ini.'],
 ['taxi','可以开一下车窗吗？','May I open the window?','Boleh saya buka tingkap?'],
 ['taxi','可以在这里停车吗？','Could you stop here, please?','Boleh berhenti di sini?'],
 ['order','可以少辣吗？','Could you make it less spicy?','Kurang pedas, boleh?'],
 ['order','请少糖','Less sugar, please.','Kurang manis, ya.'],
 ['order','请问多少钱？','How much is this?','Berapa harganya?'],
 ['directions','请问洗手间在哪里？','Where is the toilet?','Di mana tandas?'],
 ['directions','请问车站在哪里？','Where is the station?','Di mana stesen?'],
 ['directions','请问你会说英语吗？','Do you speak English?','Boleh bercakap bahasa Inggeris?']
];
const phraseCategories=[['all','全部'],['taxi','打车'],['order','点餐'],['directions','问路'],['general','日常礼貌']];
chat=()=>heading('CONNECT WITH PEOPLE','一句话，也能自在交流','选择场景，复制英语或马来语短句，也可以直接展示给对方看。')+`<div class="filter-bar" role="group" aria-label="交流场景">${phraseCategories.map(([key,label])=>`<button type="button" data-category="${key}" aria-pressed="${phraseCategory===key}">${label}</button>`).join('')}</div><p class="result-count" role="status">${phraseItems.filter(x=>phraseCategory==='all'||x[0]===phraseCategory).length} 条常用表达</p><div class="large-grid">${phraseItems.map((x,i)=>({x,i})).filter(({x})=>phraseCategory==='all'||x[0]===phraseCategory).map(({x,i})=>`<article class="card phrase-tool"><span class="tag">${phraseCategories.find(c=>c[0]===x[0])[1]}</span><h3>${x[1]}</h3><div class="phrase-line"><span class="phrase-language">English</span><p>${x[2]}</p><button class="copy-button" type="button" data-copy="${i}:2" aria-label="复制英语：${x[1]}">复制英语</button></div><div class="phrase-line"><span class="phrase-language">Bahasa Melayu · 马来语</span><p>${x[3]}</p><button class="copy-button" type="button" data-copy="${i}:3" aria-label="复制马来语：${x[1]}">复制马来语</button></div></article>`).join('')}</div><p class="note">短句是沟通起点。搭配地址、地图与手势，礼貌确认对方是否理解。</p><section class="card copy-fallback" id="copy-fallback" hidden><label for="manual-copy">无法自动复制，请选择下面的文字后复制</label><textarea id="manual-copy" readonly rows="3"></textarea></section>`;

let toastTimer;
function notifyCopy(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
document.getElementById('app').addEventListener('click',async event=>{
 const button=event.target.closest('button');if(!button)return;
 if(button.dataset.stage){travelStage=button.dataset.stage;document.getElementById('stage-panel').innerHTML=stagePanel();document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===travelStage)));return}
 for(const [key,set] of [['foodCity',v=>foodCity=v],['placeCity',v=>placeCity=v],['category',v=>phraseCategory=v]])if(button.dataset[key]){const y=window.scrollY;set(button.dataset[key]);render();window.scrollTo(0,y);document.querySelector(`[data-${key.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${button.dataset[key]}"]`)?.focus({preventScroll:true});return}
 if(button.dataset.copy){const [i,lang]=button.dataset.copy.split(':').map(Number);const text=phraseItems[i][lang];try{await navigator.clipboard.writeText(text);notifyCopy('已复制，可粘贴给对方');button.textContent='已复制';}catch{const panel=document.getElementById('copy-fallback');panel.hidden=false;const field=document.getElementById('manual-copy');field.value=text;field.focus();field.select();notifyCopy('请选中文字后手动复制');}}
});
document.querySelector('.skip-link').addEventListener('click',event=>{event.preventDefault();const main=document.getElementById('app');main.focus();main.scrollIntoView({block:'start'});});
window.addEventListener('hashchange',render);
render();
