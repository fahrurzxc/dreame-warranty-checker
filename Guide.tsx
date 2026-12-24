import {useState} from 'react'
import robot from './2.png'
import wet from './5.png'
import stick from './20.png'
import under from './3.png'
import box from './4.png'
import back from './6.png'
import base from './7.png'
import tank from './8.png'
import battery from './23.png'
import body from './22.png'
import compartment from './21.png'
import dryer from './10.png'
import cable from './12.png'
import purifier from './15.png'
import mite from './16.png'
import fryer from './18.png'
import './guide.css'

const types=[
 {title:'Robot vacuum',pic:robot,locations:[[under,'Di bagian bawah robot'],[box,'Di sisi kardus produk']]},
 {title:'Wet & Dry',pic:wet,locations:[[back,'Di belakang unit'],[base,'Di bagian bawah unit'],[tank,'Di balik tangki air bersih']]},
 {title:'Cordless stick',pic:stick,locations:[[compartment,'Di bawah unit, setelah baterai dilepas'],[battery,'Di bawah baterai'],[body,'Pada badan vacuum']]}
]
const others=[
 [dryer,'Hair dryer','Matikan dan cabut steker. Buka penutup filter bawah untuk melihat kode.'],
 [cable,'Hair dryer (kabel)','Pada beberapa model, periksa pengikat kabel.'],
 [purifier,'Air purifier','Cek bagian bawah unit atau label pada kardus.'],
 [mite,'Mite remover','Cek label di bawah unit.'],
 [fryer,'Air fryer','Cek label di belakang unit.']
]
export default function Guide(){
 const [index,select]=useState(0)
 const selected=types[index]
 return <div className="sn-guide">
  <h2>Di mana saya bisa menemukan nomor seri?</h2>
  <p>Pilih jenis vacuum, lalu cari tulisan <b>SN</b> atau <b>S/N</b> di dekat barcode. Lokasi label bisa berbeda menurut model.</p>
  <div className="sn-types" role="group" aria-label="Jenis vacuum">
   {types.map(({title,pic},i)=><button type="button" key={title} aria-pressed={index===i} onClick={()=>select(i)}><img src={pic} alt="" />{title}</button>)}
  </div>
  <div className="sn-photos" aria-live="polite" key={selected.title}>
   {selected.locations.map(([pic,caption])=><figure key={caption}><img src={pic} alt={'Contoh label '+selected.title+' '+caption.toLowerCase()}/><figcaption>{caption}</figcaption></figure>)}
  </div>
  {index===2&&<p>Jika nomor seri baterai dan unit berbeda, gunakan nomor seri pada unit untuk cek garansi vacuum.</p>}
  <details><summary>Lokasi nomor seri produk lainnya</summary>
   <p>Panduan ini hanya menunjukkan letak label. Kalkulator garansi di atas mendukung tiga jenis vacuum yang tercantum.</p>
   {others.map(([pic,title,caption])=><div className="sn-other" key={title}><img loading="lazy" src={pic} alt={'Letak nomor seri '+title}/><div><b>{title}</b><p>{caption}</p></div></div>)}
  </details>
 </div>
}

