import React, {useState} from 'react';
import {cities} from './data';

const photos = {
  hangzhou: ['西湖雷峰夕照', 'Sunset_with_Leifeng_Pagoda_on_West_Lake.jpg', 'Yinweichen', 'by-sa/4.0', 'c/c3'],
  suzhou: ['苏州拙政园', "The_Humble_Administrator's_Garden,_Suzhou,_China_(37825378061).jpg", 'Ray in Manila', 'by/2.0', '6/63'],
  xiamen: ['厦门鼓浪屿', 'Gulangyu.jpg', 'Jakob Montrasio', 'by/2.0', 'e/e4'],
  kunming: ['昆明滇池东岸望西山', '20260222_Kunming_Dianchi_Lake,_looking_at_the_West_Mountain_from_the_East_Bank.jpg', 'Ngguls', 'by-sa/4.0', 'd/d3'],
};

const months = [
  [['xiamen','晴天沿海边走一小段，风大时改逛展馆。'],['kunming','选午后走翠湖短线，早晚添衣。']],
  [['kunming','挑晴天看湖，预留休息时间。'],['xiamen','轮渡和街区分开玩，节假日提前查安排。']],
  [['hangzhou','西湖选一段湖岸，遇雨去博物馆。'],['kunming','把公园和滇池分开安排，每天留半天机动。']],
  [['suzhou','园林选一座慢慢看，雨天留意石板路。'],['hangzhou','春游西湖，早些出门避开高峰。']],
  [['hangzhou','上午走湖滨，午后看展。'],['suzhou','园林和水巷分两天逛。']],
  [['suzhou','留出雨天备选，优先预约博物馆。']],
  [['kunming','安排室内外两套路线，遇阵雨就缩短湖边行程。']],
  [['kunming','晴天逛翠湖，雨天看展，一天留一个重点。']],
  [['suzhou','园林走短线，午后留时间喝茶。'],['hangzhou','傍晚到湖边散步，白天留一站室内。']],
  [['hangzhou','优先工作日走湖滨，节假日避开热门时段。'],['suzhou','上午逛园林，下午沿水巷慢走。']],
  [['suzhou','挑晴天逛庭院，早晚注意添衣。'],['xiamen','海边和老街分天安排，出门前看风力。']],
  [['xiamen','晴天散步看海，鼓浪屿避开登高段。'],['kunming','午后看翠湖或滇池，早晚分层穿衣。']],
];

export default function Seasonal({onChoose}) {
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);
  return <section className="seasonal" aria-labelledby="seasonal-title">
    <div className="section-heading"><h2 id="seasonal-title">当季去哪儿</h2>
      <select aria-label="推荐月份" value={month} onChange={e => setMonth(Number(e.target.value))}>
        {months.map((_, i) => <option key={i} value={i+1}>{i+1} 月</option>)}
      </select>
    </div>
    <p>按月挑选的慢游建议。出发前再看天气、开放时间和预约。</p>
    <div className="seasonal-grid">
      {months[month-1].map(([id, tip]) => {
        const city = cities.find(c => c.id === id);
        const [caption, file, author, license, imagePath] = photos[id];
        return <article className="seasonal-card" key={id}>
          <button className="photo-destination" onClick={() => onChoose(id)}>
            <img src={`https://upload.wikimedia.org/wikipedia/commons/thumb/${imagePath}/${encodeURIComponent(file)}/960px-${encodeURIComponent(file)}`} alt={caption} loading="lazy" onError={e => {const original = `https://upload.wikimedia.org/wikipedia/commons/${imagePath}/${encodeURIComponent(file)}`; if (e.currentTarget.src !== original) e.currentTarget.src = original;}} />
            <strong>{city.name} · {city.min}–{city.max} 天 ↗</strong>
          </button>
          <p>{tip}</p>
          <small><a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`} target="_blank" rel="noreferrer">{caption} · {author}</a> · <a href={`https://creativecommons.org/licenses/${license}/`} target="_blank" rel="noreferrer">CC {license.replace('/', ' ').toUpperCase()}</a></small>
        </article>;
      })}
    </div>
  </section>;
}
