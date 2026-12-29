    ['merkez','Şehir Merkezi','İş dünyası ve siyasi bağlantılar'],['liman','Liman','Ticaret ve ekonomik etki'],['sanayi','Sanayi','Üretim ve istihdam'],['eskiMahalle','Eski Mahalle','Aile bağları ve yerel destek'],['geceHayati','Gece Hayatı','Eğlence ve sosyal nüfuz'],['zenginSemt','Zengin Semt','Gayrimenkul ve yatırımlar'],['disMahalle','Dış Mahalle','Rakip güçler ve gerilim'],['yonetim','Yönetim Bölgesi','Kamuoyu ve idari kararlar']
  ];
  const DISTRICT_DEFS=districtData.map(([id,name,description],i)=>({id,name,description,baseHeat:[12,24,18,20,31,9,38,15][i],economicValue:100000+(i*25000)}));
  const FACTION_DEFS=[
    {id:'family',name:'Aile Konseyi',type:'family',goal:'Aile bütünlüğünü ve nüfuzunu korumak.'},
    {id:'underworld',name:'Yeraltı Ağı',type:'underworld',goal:'Bölgelerde güç ve sadakat sağlamak.'},
    {id:'civic',name:'Siyasi Çevre',type:'politics',goal:'Kamuoyu ve siyasi desteği kazanmak.'},
    {id:'police',name:'Emniyet',type:'law',goal:'Şehirdeki hukuki baskıyı ve güvenliği yönetmek.'},
    {id:'business',name:'İş Dünyası',type:'business',goal:'Yatırım ve ticaret ağını büyütmek.'},
    {id:'media',name:'Basın ve Halk',type:'public',goal:'Güvenilirlik ve kamuoyu oluşturmak.'}
  ];
  function ensureWorldState(){
    if(!state.city)state.city={districts:{},news:[],day:1};
    if(!state.city.districts)state.city.districts={};
    for(const d of DISTRICT_DEFS)if(!state.city.districts[d.id])state.city.districts[d.id]={influence:10,publicSupport:35,heat:d.baseHeat,control:'neutral',businesses:[]};
    if(!state.factions)state.factions={};
    for(const f of FACTION_DEFS)if(!state.factions[f.id])state.factions[f.id]={trust:0,allied:false,rival:false};
    if(!state.economy)state.economy={properties:[],businesses:[],monthlyRevenue:0,debt:0};
    if(!state.seenMiniEvents)state.seenMiniEvents=[];
    if(!Array.isArray(state.seenMiniEvents))state.seenMiniEvents=[];
    return state;
  }
  function syncDistricts(){ensureWorldState();for(const d of DISTRICT_DEFS){const x=state.city.districts[d.id];x.influence=Math.max(0,Math.min(100,Number(x.influence)||0));x.publicSupport=Math.max(0,Math.min(100,Number(x.publicSupport)||0));x.heat=Math.max(0,Math.min(100,Number(x.heat)||0));x.control=x.influence>=60?'player':x.influence<=5?'rival':'contested';}}
  function applyWorldEffects(e){ensureWorldState();e=e||{};for(const [id,v] of Object.entries(e.districts||{})){if(!state.city.districts[id])continue;const d=state.city.districts[id];for(const k of ['influence','publicSupport','heat'])if(Number.isFinite(v[k]))d[k]=Math.max(0,Math.min(100,(d[k]||0)+v[k]));}
    for(const [id,v] of Object.entries(e.factions||{})){if(!state.factions[id])continue;const f=state.factions[id];if(Number.isFinite(v.trust))f.trust=Math.max(-100,Math.min(100,f.trust+v.trust));f.allied=f.trust>=60;f.rival=f.trust<=-55;}
    if(e.politics&&Number.isFinite(e.politics.support))state.stats.itibar=Math.max(0,Math.min(100,(state.stats.itibar||0)+e.politics.support));
    if(e.property?.add&&!state.economy.properties.includes(e.property.add))state.economy.properties.push(e.property.add);
    if(e.business?.add&&!state.economy.businesses.includes(e.business.add))state.economy.businesses.push(e.business.add);
    if(Number.isFinite(e.business?.revenue))state.economy.monthlyRevenue=Math.max(0,state.economy.monthlyRevenue+e.business.revenue);
    syncDistricts();
  }
  const baseApplyCareerEffects=applyCareerEffects;
  applyCareerEffects=function(choice){baseApplyCareerEffects(choice);applyWorldEffects(choice?.effects||{});};
