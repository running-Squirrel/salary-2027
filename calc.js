// 주휴수당: 주 40시간·주 5일 통상근로자와 비교한 비례 방식
function weekly(wage,hours,full){
  hours=Math.min(hours,40);
  const rest=hours>=15&&full?hours/40*8:0,base=wage*hours,pay=wage*rest;
  const mh=hours===40&&full?209:(hours+rest)*365/7/12; // 주 40시간은 고시 기준 209시간
  return{rest,base:Math.round(base),pay:Math.round(pay),sum:Math.round(base+pay),month:Math.round(wage*mh),eff:hours?Math.round((base+pay)/hours):0};
}
// 퇴직금: 1일 평균임금 x 30일 x 재직일수 / 365
const day=864e5,utc=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
function shift(t,n){const d=new Date(t),y=d.getUTCFullYear(),m=d.getUTCMonth()+n;return Date.UTC(y,m,Math.min(d.getUTCDate(),new Date(Date.UTC(y,m+1,0)).getUTCDate()))}
function severance({join,last,pay3,bonus=0,leave=0,ordinary=0}){
  const a=utc(join),out=utc(last)+day; // 퇴직일은 마지막 근무일 다음 날
  const days=(out-a)/day,span=(out-shift(out,-3))/day,ok=out>=shift(a,12);
  const avg=(pay3+(bonus+leave)*3/12)/span,ord=ordinary/209*8,used=Math.max(avg,ord);
  return{days,span,avg,ord,used,ok,byOrd:ord>avg,total:ok?Math.round(used*30*days/365):0};
}
if(typeof module!=='undefined')module.exports={weekly,severance};
