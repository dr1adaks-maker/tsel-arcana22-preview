// Public local calculator: only the annual and monthly arcana from the forecast engine.
export function reduce22(n) {
  if (!Number.isSafeInteger(n) || n < 1) throw new RangeError('Expected positive integer');
  while (n > 22) n = String(n).split('').reduce((s,c)=>s+Number(c),0);
  return n;
}
const digitSum = n => String(n).split('').reduce((s,c)=>s+Number(c),0);

export function forecastValues(day,birthMonth,year,month) {
  if (![day,birthMonth,year,month].every(Number.isInteger) || year<1901 || year>9999 || birthMonth<1 || birthMonth>12 || month<1 || month>12 || day<1 || day>31) throw new RangeError('Проверь введённые числа.');
  const d=new Date(Date.UTC(2000,birthMonth-1,day));
  if(d.getUTCMonth()!==birthMonth-1 || d.getUTCDate()!==day) throw new RangeError('Проверь день и месяц рождения.');
  const yearArcana=reduce22(reduce22(reduce22(day)+birthMonth)+reduce22(digitSum(year)));
  return {yearArcana,monthArcana:reduce22(yearArcana+month)};
}
if(typeof document!=='undefined'){
  const q=id=>document.getElementById(id);
  const day=q('forecast-birth-day'),birthMonth=q('forecast-birth-month'),year=q('forecast-year'),month=q('forecast-month'),button=q('forecast-calculate'),result=q('forecast-result'),error=q('forecast-error');
  if(button){
    const today=new Date();
    year.value=today.getFullYear(); month.value=today.getMonth()+1;
    const reset=()=>{result.hidden=true;error.textContent='';};
    [day,birthMonth,year,month].forEach(el=>el.addEventListener('input',reset));
    button.disabled=false;
    button.addEventListener('click',()=>{
      reset();
      if([day,birthMonth,year,month].some(el=>!el.reportValidity()))return;
      try{
        const values=forecastValues(Number(day.value),Number(birthMonth.value),Number(year.value),Number(month.value));
        q('forecast-year-label').textContent=year.value+' год';
        q('forecast-month-label').textContent=month.options[month.selectedIndex].text+' '+year.value;
        q('forecast-year-value').textContent=values.yearArcana;
        q('forecast-month-value').textContent=values.monthArcana;
        result.hidden=false;
      }catch(e){error.textContent=e.message;}
    });
  }
}
