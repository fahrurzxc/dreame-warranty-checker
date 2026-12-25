import {createRoot} from "react-dom/client"
import {useEffect,useState} from "react"
import {dashboard,DashboardState} from "@lark-base-open/js-sdk"
import App from "./App"

function LarkApp(){
 const [state,setState]=useState(()=>dashboard.state)
 const [busy,setBusy]=useState(false)
 const [message,setMessage]=useState("")
 useEffect(()=>{
  const timer=window.setInterval(()=>setState(dashboard.state),500)
  return ()=>window.clearInterval(timer)
 },[])
 const editing=state===DashboardState.Create||state===DashboardState.Config
 useEffect(()=>{
  if(state!==DashboardState.View)return
  const timer=window.setTimeout(()=>{try{void Promise.resolve(dashboard.setRendered()).catch(()=>{})}catch{}},3000)
  return ()=>window.clearTimeout(timer)
 },[state])
 async function save(){
  setBusy(true);setMessage("")
  try{
   await dashboard.saveConfig({customConfig:{version:"1.1.0"},dataConditions:[]} as any)
   setMessage("Konfigurasi tersimpan.")
  }catch{setMessage("Konfigurasi gagal disimpan. Silakan coba kembali.")}
  finally{setBusy(false)}
 }
 return <>{editing&&<aside style={{position:"sticky",top:0,zIndex:1000,padding:16,borderBottom:"1px solid #ddd",background:"#fff",color:"#222",boxShadow:"0 2px 8px #0002"}}><strong>Konfigurasi Dreame Warranty Checker</strong><p>Tidak memerlukan sumber data Base. Nomor seri tidak disimpan.</p><button style={{background:"#171717",color:"#fff",border:0,borderRadius:8,padding:"12px 20px",fontWeight:600,cursor:"pointer"}} disabled={busy} onClick={save}>{busy?"Menyimpan…":"Simpan dan tambahkan"}</button><p role="status">{message}</p></aside>}<App/></>
}
createRoot(document.getElementById("root")!).render(<LarkApp/>)
