// NANSHE: deterministic symbolic forecast, separate from the AI and payment layer.
// Source: internal course corpus, Module 7, topics 16–18; star formulas, topic 3.
// Never use this output as an evidence-based forecast of actual events.
export function reduce22(n) {
  if (!Number.isSafeInteger(n) || n < 1) throw new RangeError('Expected positive integer');
  while (n > 22) n = String(n).split('').reduce((s,c)=>s+Number(c),0);
  return n;
}
const digitSum = n => String(n).split('').reduce((s,c)=>s+Number(c),0);
function date(y,m,d) {
  if (![y,m,d].every(Number.isInteger) || y<1900 || y>9999 || m<1 || m>12 || d<1 || d>31) throw new RangeError('Invalid date');
  const x = new Date(Date.UTC(y,m-1,d));
  if (x.getUTCFullYear()!==y || x.getUTCMonth()!==m-1 || x.getUTCDate()!==d) throw new RangeError('Invalid date');
  return x;
}
function birth(dob) {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(dob);
  if (!match) throw new RangeError('Expected DD.MM.YYYY');
  const [,d,m,y]=match.map(Number);
  date(y,m,d); return {y,m,d};
}
function yearFor(b,y) {
  if (!Number.isInteger(y) || y<b.y || y>9999) throw new RangeError('Invalid forecast year');
  return reduce22(reduce22(reduce22(b.d)+b.m)+reduce22(digitSum(y)));
}
const spheres=['personality','spirituality','realization','relationships','health_energy'];
export function star(dob) {
  const b=birth(dob), a=reduce22(b.d), c=reduce22(digitSum(b.y)), p=[a,b.m,c];
  p.push(reduce22(p.reduce((s,n)=>s+n,0)));
  p.push(reduce22(p.reduce((s,n)=>s+n,0)));
  const e=p.map((n,i)=>reduce22(n+p[(i+1)%5]));
  const triangles=p.map((apex,i)=>{
    const left=e[(i+4)%5],right=e[i],innerLeft=reduce22(apex+left),innerRight=reduce22(apex+right),innerBottom=reduce22(left+right);
    return {sphere:spheres[i],apex,left,right,innerLeft,innerRight,innerBottom,materialEvent:reduce22(innerLeft+innerRight),spiritualEvent:reduce22(apex+innerBottom)};
  });
  return {points:p,edges:e,mission:reduce22(p.reduce((s,n)=>s+n,0)),triangles};
}
function matches(s,n) {
  return s.triangles.flatMap(({sphere,...positions})=>Object.entries(positions).filter(([k,v])=>v===n).map(([position])=>({sphere,position})));
}
export function annual(dob,y) {
  const b=birth(dob), yearArcana=yearFor(b,y), s=star(dob);
  if (y===b.y) throw new RangeError('Forecast year must follow birth year');
  const previous=yearFor(b,y-1);
  // Leap-day birthday in a non-leap year: explicit product convention, February 28.
  const day=Math.min(b.d,new Date(Date.UTC(y,b.m,0)).getUTCDate());
  const birthday=[y,String(b.m).padStart(2,'0'),String(day).padStart(2,'0')].join('-');
  return {year:y,yearArcana,previousYearArcana:previous,universalYear:reduce22(digitSum(y)),birthday,
    beforeBirthday:{active:previous,positiveOnly:yearArcana},
    fromBirthday:{active:yearArcana},matches:matches(s,yearArcana),previousMatches:matches(s,previous),
    missionMatch:s.mission===yearArcana,previousMissionMatch:s.mission===previous,
    months:Array.from({length:12},(_,i)=>({month:i+1,arcana:reduce22(yearArcana+i+1)}))};
}
export function monthly(dob,y,m) {
  date(y,m,1);const a=annual(dob,y); const monthArcana=a.months[m-1].arcana;
  return {year:y,month:m,monthArcana,annual:a,days:Array.from({length:new Date(Date.UTC(y,m,0)).getUTCDate()},(_,i)=>({day:i+1,arcana:reduce22(monthArcana+i+1)}))};
}
export function daily(dob,y,m,d) {
  date(y,m,d);const a=monthly(dob,y,m);
  const iso=[y,String(m).padStart(2,'0'),String(d).padStart(2,'0')].join('-');
  return {date:iso,arcana:a.days[d-1].arcana,monthArcana:a.monthArcana,yearArcana:a.annual.yearArcana,annualPhase:iso<a.annual.birthday?a.annual.beforeBirthday:a.annual.fromBirthday};
}
export function energyGraph(dob,fromAge=17,toAge=80) {
  const b=birth(dob);
  if (![fromAge,toAge].every(Number.isInteger)||fromAge<17||toAge<fromAge||toAge>130) throw new RangeError('Age range 17–130');
  const code=String((100*b.d+b.m)*b.y), digits=Array.from(code,Number), at=age=>digits[(age-17)%digits.length];
  return {code,points:Array.from({length:toAge-fromAge+1},(_,i)=>{
    const age=fromAge+i, value=at(age),previous=age===17?null:at(age-1);
    return {age,value,trend:previous===null?'start':value>previous?'up':value<previous?'down':'flat'};
  })};
}
// Only calculated arcana/periods and topic identifiers should be sent to a model.
// Do not forward a raw date of birth or other identifying details to an external model.
export function modelContext(dob,y) {
  const {birthday, ...derived}=annual(dob,y);
  return {method:'NANSHE symbolic forecast',annual:derived,
    disclaimer:'Символическая интерпретация для самоанализа, не достоверный прогноз событий.'};
}
