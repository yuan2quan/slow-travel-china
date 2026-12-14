import React from 'react';

export default function Comfort({spot}) {
  const terrainKnown = !spot.terrainUnknown;
  const fields = [
    ['爬坡', !terrainKnown ? '待核实' : spot.climb ? '路线可能有坡' : '可优先找缓坡路线'],
    ['台阶', /台阶/.test(spot.note) && !/待核实/.test(spot.note) && terrainKnown ? '路线提示提到台阶' : '待核实'],
    ['休息座椅', '待核实'],
    ['卫生间便利程度', '待核实'],
  ];
  return <section className="comfort" aria-label="妈妈友好指数">
    <h4>妈妈友好指数 <small>路线初评</small></h4>
    <dl>{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>;
}
