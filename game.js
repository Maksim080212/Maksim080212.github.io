var TEAMS=[
 {id:'zenit',name:'Зенит',city:'СПб',color:'#0072ff',p:[
  ['Адамов','ВРТ',79],['Караваев','ЗАЩ',78],['Дивеев','ЗАЩ',81],['Алип','ЗАЩ',80],['Дуглас Сантос','ЗАЩ',82],
  ['Барриос','ПЗЩ',82],['Вендел','ПЗЩ',84],['Глушенков','ПЗЩ',83],['Мантуан','ПЗЩ',79],['Соболев','НАП',83],['Луис Энрике','НАП',81]]},
 {id:'spartak',name:'Спартак',city:'Москва',color:'#dc2626',p:[
  ['Максименко','ВРТ',78],['Денисов','ЗАЩ',76],['Бабич','ЗАЩ',80],['Литвинов','ЗАЩ',77],['Рябчук','ЗАЩ',75],
  ['Зобнин','ПЗЩ',78],['Мартинс','ПЗЩ',79],['Умяров','ПЗЩ',76],['Барко','ПЗЩ',81],['Угальде','НАП',80],['Даку','НАП',82]]},
 {id:'cska',name:'ЦСКА',city:'Москва',color:'#1e40af',p:[
  ['Тороп','ВРТ',77],['Данилов','ЗАЩ',76],['Виктор','ЗАЩ',78],['Мойзес','ЗАЩ',77],['Круговой','ЗАЩ',78],
  ['Обляков','ПЗЩ',81],['Глебов','ПЗЩ',79],['Кисляк','ПЗЩ',76],['Попович','ПЗЩ',77],['Гонду','НАП',78],['Чалов','НАП',79]]},
 {id:'dynamo',name:'Динамо',city:'Москва',color:'#0369a1',p:[
  ['Лунёв','ВРТ',78],['Маричаль','ЗАЩ',77],['Фернандес','ЗАЩ',76],['Скопинцев','ЗАЩ',77],['Зайнутдинов','ЗАЩ',78],
  ['Фомин','ПЗЩ',79],['Миранчук','ПЗЩ',80],['Бителло','ПЗЩ',78],['Карраскаль','ПЗЩ',79],['Тюкавин','НАП',82],['Гладышев','НАП',76]]},
 {id:'krasnodar',name:'Краснодар',city:'Краснодар',color:'#16a34a',p:[
  ['Агкацев','ВРТ',77],['Вахания','ЗАЩ',75],['Тормена','ЗАЩ',79],['Жубал','ЗАЩ',77],['Оласа','ЗАЩ',76],
  ['Черников','ПЗЩ',78],['Кривцов','ПЗЩ',77],['Аугусто','ПЗЩ',76],['Сперцян','ПЗЩ',82],['Кордоба','НАП',81],['Воробьёв','НАП',78]]},
 {id:'lokomotiv',name:'Локомотив',city:'Москва',color:'#dc2626',p:[
  ['Митрюшкин','ВРТ',76],['Ненахов','ЗАЩ',74],['Морозов','ЗАЩ',75],['Сильянов','ЗАЩ',77],['Самошников','ЗАЩ',75],
  ['Баринов','ПЗЩ',79],['Карпукас','ПЗЩ',78],['Батраков','ПЗЩ',80],['Бакаев','ПЗЩ',77],['Воробьёв','НАП',78],['Комличенко','НАП',75]]},
 {id:'rostov',name:'Ростов',city:'Ростов',color:'#eab308',p:[
  ['Песьяков','ВРТ',74],['Лангович','ЗАЩ',72],['Осипенко','ЗАЩ',76],['Прохин','ЗАЩ',73],['Круговой','ЗАЩ',74],
  ['Глебов','ПЗЩ',77],['Уткин','ПЗЩ',74],['Иванов','ПЗЩ',72],['Щетинин','ПЗЩ',73],['Комличенко','НАП',76],['Мелёхин','НАП',72]]},
 {id:'rubin',name:'Рубин',city:'Казань',color:'#7c3aed',p:[
  ['Дюпин','ВРТ',75],['Тесленко','ЗАЩ',72],['Вуячич','ЗАЩ',74],['Грицаенко','ЗАЩ',73],['Кабутов','ЗАЩ',73],
  ['Иву','ПЗЩ',74],['Зотов','ПЗЩ',72],['Чумич','ПЗЩ',71],['Рожков','ПЗЩ',72],['Даку','НАП',75],['Фамейе','НАП',72]]}
];

var POOL=[
 ['Малком','НАП',88,'legend','Зенит'],['Кассьерра','НАП',84,'legend','Зенит'],['Промес','НАП',84,'legend','Спартак'],
 ['Клаудиньо','ПЗЩ',83,'epic','Зенит'],['Сперцян2','ПЗЩ',82,'epic','Краснодар'],['Тюкавин2','НАП',82,'epic','Динамо'],
 ['Вендел2','ПЗЩ',84,'epic','Зенит'],['Захарян','ПЗЩ',80,'rare','Динамо'],['Кордоба2','НАП',81,'rare','Краснодар'],
 ['Чалов2','НАП',79,'rare','ЦСКА'],['Фернандес2','ЗАЩ',78,'rare','ЦСКА'],['Петров','ЗАЩ',71,'common','Рубин'],
 ['Сидоров','ПЗЩ',72,'common','Сочи'],['Козлов','НАП',71,'common','Ахмат']
];

var PACKS=[
 {id:'bronze',name:'Бронзовый',icon:'📦',desc:'3 игрока. Шанс на усиление.',price:150,count:3,boost:0},
 {id:'silver',name:'Серебряный',icon:'💎',desc:'3 игрока. Больше редких!',price:350,count:3,boost:1},
 {id:'gold',name:'Золотой',icon:'🏆',desc:'5 игроков. Гарантия эпика!',price:700,count:5,boost:2},
 {id:'legend',name:'Легендарный',icon:'👑',desc:'5 игроков. Гарантия легенды!',price:1500,count:5,boost:3}
];

var QUESTS=[
 {id:'q1',t:'Первый трансфер',d:'Открой первый пак',r:100,c:function(s){return s.packsOpened>=1}},
 {id:'q2',t:'Глубина состава',d:'Собери 14 игроков',r:200,c:function(s){return s.squad.length>=14}},
 {id:'q3',t:'Первая победа',d:'Выиграй матч',r:150,c:function(s){return s.wins>=1}},
 {id:'q4',t:'Серия',d:'Выиграй 3 матча',r:300,c:function(s){return s.wins>=3}},
 {id:'q5',t:'Легенда',d:'Получи легендарного игрока',r:500,c:function(s){return s.squad.some(function(p){return p.rarity==='legend'})}}
];

var COLORS={common:'#64748b',rare:'#3b82f6',epic:'#a855f7',legend:'#f59e0b'};
var RNAMES={common:'Обычный',rare:'Редкий',epic:'Эпический',legend:'Легендарный'};

var S={
  teamId:null,money:1000,squad:[],packsOpened:0,wins:0,
  questsDone:[],league:[],round:0,
  season:1,seasonGoal:'top3',seasonDone:false
};

function save(){try{localStorage.setItem('rpl',JSON.stringify(S))}catch(e){}}
function load(){
  try{
    var d=localStorage.getItem('rpl');
    if(d){var p=JSON.parse(d);S=Object.assign(S,p);}
  }catch(e){}
  if(S.teamId&&(!S.squad||!S.squad.length||!S.league||!S.league.length)){
    // повреждённое состояние — сбрасываем
    S.teamId=null;S.squad=[];S.league=[];S.round=0;S.season=1;S.seasonDone=false;
  }
}

function toast(msg,cls){var t=document.getElementById('toast');t.textContent=msg;t.className='toast show '+(cls||'');clearTimeout(t._x);t._x=setTimeout(function(){t.classList.remove('show')},2500)}
function getRating(){if(!S.squad.length)return 0;var s=S.squad.reduce(function(a,p){return a+p.rating},0);return Math.round(s/S.squad.length)}

function renderTeamSelect(){
  var g=document.getElementById('team-grid');
  g.innerHTML=TEAMS.map(function(t){
    return '<div class="team-card" style="--cc:'+t.color+'" onclick="pickTeam(\''+t.id+'\')">'+
      '<div class="badge" style="background:'+t.color+'">'+t.name.charAt(0)+'</div>'+
      '<div class="tname">'+t.name+'</div><div class="tcity">'+t.city+'</div></div>';
  }).join('');
}

function pickTeam(id){
  var t=TEAMS.find(function(x){return x.id===id});if(!t)return;
  if(S.teamId===id){enterGame();return;}
  S.teamId=id;
  S.squad=t.p.map(function(p,i){return{name:p[0],pos:p[1],rating:p[2],club:t.name,rarity:'common',id:id+'_'+i}});
  S.league=TEAMS.map(function(x){return{id:x.id,name:x.name,color:x.color,pl:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}});
  S.round=0;S.season=1;S.seasonDone=false;
  save();
  enterGame();
  toast('Ты выбрал '+t.name,'ok');
}

function enterGame(){
  var t=TEAMS.find(function(x){return x.id===S.teamId});
  document.getElementById('select-panel').style.display='none';
  document.getElementById('main').style.display='block';
  document.getElementById('stats').style.display='grid';
  document.getElementById('my-label').textContent=t.name.toUpperCase();
  document.getElementById('squad-title').textContent='Состав: '+t.name;
  renderAll();
}

function renderAll(){
  renderSquad();renderPacks();renderLeague();renderQuests();renderCareer();
  updateStats();updateNext();checkQuests();save();
}

function updateStats(){
  document.getElementById('s-money').textContent=S.money;
  document.getElementById('s-season').textContent=S.season;
  document.getElementById('s-round').textContent=S.round;
  var me=S.league.find(function(l){return l.id===S.teamId});
  document.getElementById('s-points').textContent=me?me.pts:0;
}

function renderSquad(){
  var g=document.getElementById('squad-grid');
  if(!S.squad.length){g.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:20px;color:#7a8ba0">Пусто</div>';return}
  g.innerHTML=S.squad.map(function(p,i){
    return '<div class="card r-'+p.rarity+'"><span class="pos">'+p.pos+'</span>'+
      '<div class="pname">'+p.name+'</div><div class="pclub">'+p.club+'</div>'+
      '<span class="rat" style="color:'+COLORS[p.rarity]+'">⭐ '+p.rating+'</span>'+
      '<button class="btn" style="margin-top:6px;padding:4px 8px;font-size:.7em;background:rgba(239,68,68,.3)" onclick="sell('+i+')">Продать</button></div>';
  }).join('');
}

function sell(i){
  var p=S.squad[i];var price=Math.round(p.rating*3);
  S.money+=price;S.squad.splice(i,1);
  toast('Продан '+p.name+' +'+price,'ok');renderAll();
}

function renderPacks(){
  var g=document.getElementById('packs-grid');
  g.innerHTML=PACKS.map(function(p){
    return '<div class="card"><div style="font-size:2.4em;margin-bottom:6px">'+p.icon+'</div>'+
      '<div class="pname">'+p.name+'</div><div class="pclub" style="min-height:30px">'+p.desc+'</div>'+
      '<div style="color:#4ade80;font-weight:800;margin-bottom:8px">💰 '+p.price+'</div>'+
      '<button class="btn btn-pack" onclick="openPack(\''+p.id+'\')" '+(S.money<p.price?'disabled':'')+'>Открыть</button></div>';
  }).join('');
}

function randPlayer(boost){
  var r=Math.random(),rar;
  if(boost>=3)rar=r<.7?'legend':'epic';
  else if(boost>=2)rar=r<.15?'legend':r<.6?'epic':'rare';
  else if(boost>=1)rar=r<.05?'legend':r<.25?'epic':r<.6?'rare':'common';
  else rar=r<.02?'legend':r<.12?'epic':r<.35?'rare':'common';
  var cand=POOL.filter(function(p){return p[3]===rar});if(!cand.length)cand=POOL;
  var pick=cand[Math.floor(Math.random()*cand.length)];
  return{name:pick[0],pos:pick[1],rating:pick[2],rarity:pick[3],club:pick[4],id:Date.now()+Math.random()};
}

function openPack(id){
  var pack=PACKS.find(function(p){return p.id===id});
  if(S.money<pack.price)return toast('Мало монет','err');
  S.money-=pack.price;S.packsOpened++;
  var got=[];for(var i=0;i<pack.count;i++)got.push(randPlayer(pack.boost));
  document.getElementById('reveal').innerHTML=got.map(function(p){
    return '<div class="card r-'+p.rarity+'" style="margin-bottom:8px;text-align:left"><span class="pos">'+p.pos+'</span>'+
      '<div class="pname">'+p.name+'</div><div class="pclub">'+p.club+' · '+RNAMES[p.rarity]+'</div>'+
      '<span class="rat" style="color:'+COLORS[p.rarity]+'">⭐ '+p.rating+'</span></div>';
  }).join('');
  S.squad=S.squad.concat(got);
  document.getElementById('modal').classList.add('show');
  renderAll();
}
function closeModal(){document.getElementById('modal').classList.remove('show')}

function renderLeague(){
  var sorted=S.league.slice().sort(function(a,b){
    if(b.pts!==a.pts)return b.pts-a.pts;
    return (b.gf-b.ga)-(a.gf-a.ga);
  });
  document.getElementById('tbody').innerHTML=sorted.map(function(t,i){
    var me=t.id===S.teamId?' me':'';
    return '<tr class="'+me+'"><td>'+(i+1)+'</td><td><span class="mini" style="background:'+t.color+'">'+t.name.charAt(0)+'</span>'+t.name+'</td>'+
      '<td>'+t.pl+'</td><td>'+t.w+'</td><td>'+t.d+'</td><td>'+t.l+'</td><td>'+t.gf+'</td><td>'+t.ga+'</td><td><b>'+t.pts+'</b></td></tr>';
  }).join('');
}

function nextOpponent(){
  var others=S.league.filter(function(l){return l.id!==S.teamId});
  return others[S.round%others.length];
}

function updateNext(){
  var o=nextOpponent();
  document.getElementById('next-label').textContent='Сезон '+S.season+' · Тур '+(S.round+1)+' · Соперник: '+o.name;
  document.getElementById('enemy-label').textContent=o.name.toUpperCase();
}

function renderQuests(){
  document.getElementById('quests-list').innerHTML=QUESTS.map(function(q){
    var done=S.questsDone.indexOf(q.id)>=0;
    return '<div class="quest'+(done?' done':'')+'"><div><div class="qtitle">'+(done?'✅ ':'⬜ ')+q.t+'</div>'+
      '<div class="qdesc">'+q.d+'</div></div><div class="qrew">+'+q.r+' 💰</div></div>';
  }).join('');
}

function checkQuests(){
  QUESTS.forEach(function(q){
    if(S.questsDone.indexOf(q.id)<0&&q.c(S)){
      S.questsDone.push(q.id);S.money+=q.r;toast('🎯 '+q.t+' +'+q.r,'ok');
    }
  });
}

// КАРЬЕРА
var SEASON_GOALS=[
 {id:'top3',label:'Финиш в топ-3',reward:800},
 {id:'top1',label:'Чемпионство',reward:1500},
 {id:'win10',label:'Выиграть 10 матчей за сезон',reward:600}
];

function pickSeasonGoal(){
  // случайная цель на сезон
  return SEASON_GOALS[Math.floor(Math.random()*SEASON_GOALS.length)].id;
}

function renderCareer(){
  var box=document.getElementById('career-box');
  if(!box)return;
  var me=S.league.find(function(l){return l.id===S.teamId});
  if(!me){box.innerHTML='';return}
  var sorted=S.league.slice().sort(function(a,b){
    if(b.pts!==a.pts)return b.pts-a.pts;return (b.gf-b.ga)-(a.gf-a.ga);
  });
  var pos=sorted.findIndex(function(t){return t.id===S.teamId})+1;
  var goal=SEASON_GOALS.find(function(g){return g.id===S.seasonGoal})||SEASON_GOALS[0];
  var seasonOver=S.round>=7; // 7 туров = сезон (упрощённо, 8 клубов)
  var html='<div style="margin-bottom:12px"><b>Сезон '+S.season+'</b> · Место: <b>'+pos+'</b> из '+S.league.length+'</div>';
  html+='<div style="margin-bottom:8px">Цель сезона: <b>'+goal.label+'</b> (+'+goal.reward+' 💰)</div>';
  html+='<div style="margin-bottom:8px">Матчей сыграно: '+S.round+'/7</div>';
  html+='<div style="margin-bottom:8px">Побед всего: '+S.wins+'</div>';
  if(seasonOver){
    var done=false;
    if(S.seasonGoal==='top3')done=pos<=3;
    else if(S.seasonGoal==='top1')done=pos===1;
    else if(S.seasonGoal==='win10')done=S.wins>=10;
    html+='<div style="margin:12px 0;padding:12px;border-radius:10px;background:'+(done?'rgba(16,185,129,.15)':'rgba(239,68,68,.15)')+'">'+
      (done?'🏆 Цель выполнена! +'+goal.reward+' монет':'❌ Цель не выполнена')+'</div>';
    html+='<button class="btn" onclick="startNewSeason()">Начать новый сезон →</button>';
    if(done&&!S.seasonDone){
      S.seasonDone=true;S.money+=goal.reward;
      setTimeout(function(){save();updateStats();},10);
    }
  }else{
    html+='<div style="color:#7a8ba0;font-size:.85em">Играй матчи во вкладке «Чемпионат», чтобы завершить сезон.</div>';
  }
  box.innerHTML=html;
}

function startNewSeason(){
  S.season++;
  S.round=0;
  S.seasonGoal=pickSeasonGoal();
  S.seasonDone=false;
  S.league=TEAMS.map(function(x){return{id:x.id,name:x.name,color:x.color,pl:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}});
  toast('Сезон '+S.season+' начался!','ok');
  renderAll();
}

// МАТЧ
document.getElementById('play-btn').onclick=function(){
  if(!S.squad.length)return toast('Нет состава','err');
  if(S.round>=7)return toast('Сезон завершён! Иди в «Карьеру»','err');
  var opp=nextOpponent();
  var myR=getRating();
  var oppTeam=TEAMS.find(function(t){return t.id===opp.id});
  var oppR=Math.round(oppTeam.p.reduce(function(a,p){return a+p[2]},0)/oppTeam.p.length);
  var myGoal=0,oppGoal=0,events=[];
  var total=1+Math.floor(Math.random()*5);
  for(var i=0;i<total;i++){
    var min=5+Math.floor(Math.random()*85);
    var myChance=myR/(myR+oppR);
    if(Math.random()<myChance){
      myGoal++;
      var sc=S.squad[Math.floor(Math.random()*S.squad.length)];
      events.push({m:min,txt:"⚽ "+min+"' ГОЛ! "+sc.name+" забивает!",me:true});
    }else{
      oppGoal++;
      events.push({m:min,txt:"😢 "+min+"' Гол соперника",me:false});
    }
  }
  events.sort(function(a,b){return a.m-b.m});
  var log=document.getElementById('log');log.innerHTML='';
  document.getElementById('my-score').textContent='0';
  document.getElementById('enemy-score').textContent='0';
  var idx=0,cm=0,co=0;
  var t=setInterval(function(){
    if(idx>=events.length){clearInterval(t);finishMatch(myGoal,oppGoal,opp);return;}
    var e=events[idx];
    var d=document.createElement('div');
    d.textContent=e.txt;d.style.color=e.me?'#4ade80':'#ef4444';
    log.appendChild(d);log.scrollTop=log.scrollHeight;
    if(e.me)cm++;else co++;
    document.getElementById('my-score').textContent=cm;
    document.getElementById('enemy-score').textContent=co;
    idx++;
  },600);
};

function finishMatch(my,opp,oppTeam){
  var log=document.getElementById('log');
  var d=document.createElement('div');
  d.style.fontWeight='bold';d.style.marginTop='8px';d.style.paddingTop='8px';
  d.style.borderTop='1px solid rgba(255,255,255,.2)';
  var me=S.league.find(function(l){return l.id===S.teamId});
  var op=S.league.find(function(l){return l.id===oppTeam.id});

  // Обновляем таблицу: и матчи, и голы
  me.pl++;op.pl++;me.gf+=my;me.ga+=opp;op.gf+=opp;op.ga+=my;

  if(my>opp){
    me.w++;op.l++;me.pts+=3;          // соперник очков не получает
    var rew=100+my*30;S.money+=rew;S.wins++;
    d.textContent='🏆 ПОБЕДА! +'+rew+' монет';d.style.color='#4ade80';
    toast('Победа! +'+rew,'ok');
  }else if(my===opp){
    me.d++;op.d++;me.pts+=1;op.pts+=1; // ОБА получают по 1
    S.money+=50;
    d.textContent='🤝 Ничья. +50 монет';d.style.color='#fbbf24';
  }else{
    me.l++;op.w++;op.pts+=3;          // ← теперь соперник получает +3
    d.textContent='❌ Поражение';d.style.color='#ef4444';
  }

  log.appendChild(d);log.scrollTop=log.scrollHeight;
  S.round++;
  renderAll();
}

// ВОССТАНОВЛЕНИЕ
document.querySelectorAll('.tab').forEach(function(tb){
  tb.onclick=function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
    document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('active')});
    tb.classList.add('active');
    document.getElementById('p-'+tb.dataset.t).classList.add('active');
  };
});

// СТАРТ
load();
if(S.teamId){enterGame();}else{renderTeamSelect();}]

// ===== ЗАСТАВКА =====
function startGame(){
  var sp=document.getElementById('splash');
  if(sp){sp.classList.add('hide');}
  // Показываем выбор клуба (если игра ещё не начата)
  if(!S.teamId){renderTeamSelect();}
  setTimeout(function(){
    if(sp){sp.style.display='none';}
  },700);
}
