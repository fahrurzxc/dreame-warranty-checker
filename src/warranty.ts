const day=86400000
export function dateCode(input:string){
 const sn=input.trim().toUpperCase()
 if(!/^[A-Za-z0-9]{18}([A-Za-z0-9]{5})?$/.test(input.trim()))return null
 return /^[A-Z]{2}$/.test(sn.slice(9,11))?sn.slice(6,9):null
}
function addMonths(date:number,n:number){
 const d=new Date(date), y=d.getUTCFullYear(),m=d.getUTCMonth()+n
 return Date.UTC(y,m,Math.min(d.getUTCDate(),new Date(Date.UTC(y,m+1,0)).getUTCDate()))
}
export function estimate(rows:ReadonlyArray<{production_iso?:string|null}>,now=new Date()){
 const iso=rows[0]?.production_iso?.trim()
 if(rows.length!==1||!iso||!/^\d{4}-\d{2}-\d{2}$/.test(iso))return null
 const production=Date.parse(iso)
 const today=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Jakarta'}).format(now))
 if(!Number.isFinite(production)||new Date(production).toISOString().slice(0,10)!==iso||iso<'2019-01-01'||production>today)return null
 const start=addMonths(production,3),end=addMonths(start,24),days=(end-today)/day
 const status=today<start?'Belum dimulai':days<0?'Garansi berakhir':days===0?'Berakhir hari ini':days<=30?'Segera berakhir':'Garansi aktif'
 return {start,end,status,remaining:today<start?null:Math.max(0,days)}
}
function decode(sn:string,today:number){
 const codes=[sn.slice(5,9),sn.slice(6,9)],hits=new Set<number>();
 for(const c of codes){
  const modern=c.length===3;
  if(!/^[0-9]/.test(c)||(!modern&&!/^\d{2}$/.test(c.slice(2))))continue;
  const m='123456789ABC'.indexOf(c[1]),d=modern?'123456789ABCDEFGHJKLMNPQRSTUVWX'.indexOf(c[2])+1:Number(c.slice(2));
  if(m<0||d<1||d>31)continue;
  for(const y of c[0]==='9'?[2019,2029]:[2020+Number(c[0])]){
   const t=Date.UTC(y,m,d);
   if(t>today||new Date(t).getUTCMonth()!==m||modern&&t<Date.UTC(2022,7,12))continue;
   hits.add(t);
  }
 }
 return [...hits]
}

export function verifiedCode(input:string, now=new Date()){
 if(!dateCode(input))return null
 const sn=input.trim().toUpperCase()
 const today=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Jakarta'}).format(now))
 const hits=decode(sn,today)
 if(hits.length!==1)return null
 const iso=new Date(hits[0]).toISOString().slice(0,10)
 const code=sn.slice(5,9)===iso[3]+'123456789ABC'[Number(iso.slice(5,7))-1]+iso.slice(-2)?sn.slice(5,9):sn.slice(6,9)
 return {code,iso}
}
