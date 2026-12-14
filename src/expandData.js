import catalog from './expanded.json' with {type:'json'};
export const regionNames=Object.fromEntries(catalog.map(r=>[r.province,r.region]));
export const regionSources={340000:'https://lyfw.mct.gov.cn/site/special/province?pkey=anhui',710000:'https://www.taiwan.net.tw/m1.aspx?sNo=0001016',810000:'https://www.discoverhongkong.com/tc/attractions.html',820000:'https://tripplanner.macaotourism.gov.mo/zh-hans'};
export function expandCities(existing){const result=[];for(const r of catalog){for(const e of r.entries){const old=existing.find(c=>c.name===e.name&&c.province===r.province);const id=old?.id||`dest${r.province}_${e.rank}`;const remote=[150000,540000,630000,650000].includes(r.province)||['阿坝','甘孜','迪庆','甘南'].includes(e.name);const spots=e.names.map((name,i)=>{const museum=/博物|纪念|陈列|M\+/.test(name),mountain=!museum&&/山|峰|岭|峡|长城|森林|梯田|雪窦|喀拉峻|虎跳|岩画|之巅/.test(name),water=!mountain&&/湖|潭|泉|海滩|湿地|水库|漓江/.test(name),street=/古城|古镇|街|小镇|渔村|风情区|水镇/.test(name);const theme=museum?'博物馆':mountain?'山林':water?'湖泊':street?'街区':/海|岛|湾|码头/.test(name)?'海滨':'人文';return {id:`${id}-${i}`,city:id,name,desc:`${name}是这条${e.name}旅行线的候选站点。${museum?'建议挑选感兴趣的展厅，分段参观。':mountain?'建议单独预留半天至一天，核实上下山方式后选择路线。':water?'可选一段沿岸或观景路线，按体力安排停留。':street?'适合结合街巷漫步与当地生活体验，留时间坐下休息。':'建议提前了解看点与游览动线，慢慢参观。'}`,hours:mountain?4:2,walk:mountain?4:2,area:e.name,coord:null,climb:mountain,terrainUnknown:!mountain,theme,note:'新增内容为旅行规划初稿。时长和步行量是预留预算，非实测；精确位置、台阶、开放情况及预约需通过官方或下方搜索核实。',source:regionSources[r.province]||'https://lyfw.mct.gov.cn/site/special/home',verified:false,estimate:true};});if(old){result.push({...old,rank:e.rank,region:r.region,spots:[...old.spots,...spots.slice(old.spots.length)].map((spot,i)=>({...spot,rank:i+1}))});continue;}result.push({id,name:e.name,province:r.province,region:r.region,rank:e.rank,coord:e.coord,min:remote?4:2,max:remote?7:4,seasons:remote?'夏秋':'春秋',desc:`${e.name} · ${spots.map(s=>s.name).slice(0,2).join('与')}，从经典看点开始探索。`,theme:spots[0].theme,cost:remote?650:550,stay:'优先选择靠近主要游览区域、交通便利的住宿；具体酒店待核实',rail:null,spots:spots.map((spot,i)=>({...spot,rank:i+1})),estimate:true});}}return result;}
export function mapLink(city,spot){
 const keyword=[city?.region,city?.name,spot?.name].filter(Boolean).join(' ');
 return `https://uri.amap.com/search?keyword=${encodeURIComponent(keyword)}&callnative=0`;
}
export function searchLinks(city,spot){
 const place=[city?.region,city?.name,spot.name].filter(Boolean).join(' ');
 const q=encodeURIComponent(place+' 旅游攻略');
 return [
  ['Google 搜索',`https://www.google.com/search?q=${q}`],
  ['必应 搜索',`https://www.bing.com/search?q=${q}`],
  ['小红书 搜索',`https://www.xiaohongshu.com/search_result?keyword=${q}&source=web_explore_feed`],
  ['高德查位置',mapLink(city,spot)],
  ['B站看实拍',`https://search.bilibili.com/all?keyword=${encodeURIComponent(place+' 实拍')}`],
  ['大众点评看评价','https://www.dianping.com/'],
  ['马蜂窝看攻略',`https://www.mafengwo.cn/search/q.php?q=${q}`]
 ];
}
export function travelLinks(city){return [
 ['12306 订高铁','https://www.12306.cn/'],
 ['携程订机票','https://m.ctrip.com/html5/Flight/'],
 ['携程订酒店','https://hotels.ctrip.com/'],
 ['高德地图查看位置',mapLink(city)]
];}
