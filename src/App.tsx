import {useState} from 'react'
import {estimate,verifiedCode} from './warranty'
import './checker.css'
import logo from './guide/1.png'
import Guide from './Guide'

const display=(ms:number)=>new Intl.DateTimeFormat('id-ID',{timeZone:'UTC',dateStyle:'long'}).format(ms)
type Result=NonNullable<ReturnType<typeof estimate>>
export function App(){
 const [sn,setSN]=useState(''),[result,setResult]=useState<Result|null>(null)
 const [msg,setMsg]=useState('')
 function change(value:string){setSN(value);setResult(null);setMsg("")}
 function search(){
  const now=new Date()
  setResult(null);setMsg("")
  if(!/^[A-Za-z0-9]{18}([A-Za-z0-9]{5})?$/.test(sn.trim()))return setMsg('Masukkan 18 atau 23 huruf dan angka tanpa spasi.')
  const key=verifiedCode(sn,now)
  if(!key)return setMsg('Perlu verifikasi. Cek kembali label unit atau konfirmasi format SN dengan tim Aftersales.')
  const answer=estimate([{production_iso:key.iso}],now)
  if(answer)setResult(answer);else setMsg("Tanggal tidak valid. Hubungi tim Aftersales.")
 }
 return <div className="dw">
 <header><div><span className="sn-logo"><img src={logo} alt="Dreame"/></span><span>Indonesia &nbsp; / &nbsp; Aftersales</span></div></header>
 <main><small>LAYANAN PURNA JUAL</small><h1>Cek garansi Dreame</h1>
 <p>Masukkan nomor seri robot vacuum, wet &amp; dry, atau cordless stick Dreame jika bukti pembelian tidak tersedia.</p>
 <section><form onSubmit={e=>{e.preventDefault();void search()}}>
 <label htmlFor="serial">Nomor seri (SN)</label>
 <div className="lookup"><input id="serial" type="search" value={sn} onChange={e=>change(e.target.value)} autoComplete="off" spellCheck={false} placeholder="18 atau 23 karakter"/><button type="submit">Cek garansi &rarr;</button></div>
 </form>
 <div aria-live="polite">{msg&&<p className="notice">{msg}</p>}
 {result&&<article><h2 className={result.remaining===null?'wait':result.status==='Garansi berakhir'?'end':result.remaining<=30?'wait':'ok'}>{result.status}</h2>
 <code>{sn.trim().toUpperCase()}</code>
 <dl>{[['Mulai garansi',display(result.start)],['Akhir garansi',display(result.end)],['Sisa garansi',result.remaining===null?'Belum dimulai':result.remaining+' hari']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
 <p>Estimasi per {display(Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Jakarta'}).format(new Date())))} WIB. Hasil berdasarkan kode tanggal pada SN. Keaslian unit belum diverifikasi. Persetujuan klaim mengikuti pemeriksaan service center.</p></article>}</div>
 </section>
 <Guide/>
 </main></div>
}
export default App
