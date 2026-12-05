"use client";
import { useState, useEffect } from "react";

type Order = { id:string; phone:string; service:string; country:string; price:number; status:string; otp:string|null; created:number; canCancel:boolean; };

export default function Dashboard(){
  const [user,setUser] = useState<any>(null);
  const [email,setEmail] = useState("");
  const [pass,setPass] = useState("");
  const [saldo,setSaldo] = useState(0);
  const [services,setServices] = useState<any[]>([]);
  const [country,setCountry] = useState("ID");
  const [service,setService] = useState("wa");
  const [operator,setOperator] = useState("Any");
  const [orders,setOrders] = useState<Order[]>([]);
  const [riwayat,setRiwayat] = useState<any[]>([]);
  const [depositAmt,setDepositAmt] = useState(10000);
  const [qr,setQr] = useState<any>(null);
  const [now,setNow] = useState(Date.now());

  useEffect(()=>{ fetch("/api/services").then(r=>r.json()).then(d=>setServices(d.data||[])); },[]);
  useEffect(()=>{ const t=setInterval(()=>setNow(Date.now()),1000); return ()=>clearInterval(t); },[]);

  // POLLING OTP TIAP 3 DETIK + SIMULASI MOCK 5 DETIK
  useEffect(()=>{
    const t = setInterval(()=>{
      setOrders(prev=>prev.map(o=>{
        if(o.status==="Menunggu SMS..." && now - o.created > 5000){
          const code = String(Math.floor(100000+Math.random()*900000));
          setRiwayat(r=>[{ ket:`OTP ${o.service} - ${code}`, tgl:new Date().toLocaleString(), status:"Sukses" }, ...r]);
          return { ...o, status:"SUCCESS", otp:code };
        }
        return o;
      }));
    },3000);
    return ()=>clearInterval(t);
  },[now]);

  const daftar = ()=>{
    if(!email || !pass) return alert("Isi email & password!");
    const u = { email, saldo:0 };
    setUser(u); setSaldo(0);
    localStorage.setItem("nokosku_user", JSON.stringify(u));
  };

  const beli = ()=>{
    const item = services.find(s=>s.country===country && s.service===service);
    const price = item?.price || 3000;
    if(saldo < price) return alert(`Saldo kurang! Saldo Rp ${saldo.toLocaleString()}, butuh Rp ${price.toLocaleString()}. Deposit dulu.`);
    const newSaldo = saldo - price;
    setSaldo(newSaldo);
    const ord:Order = { id:`ORD-${Date.now()}`, phone:`62812${Math.floor(1000000+Math.random()*9000000)}`, service:item?.serviceName||service, country, price, status:"Menunggu SMS...", otp:null, created:Date.now(), canCancel:true };
    setOrders([ord,...orders]);
    setRiwayat([{ ket:`Beli ${ord.service} - ${ord.phone}`, tgl:new Date().toLocaleString(), status:"Menunggu SMS" }, ...riwayat]);
  };

  const batal = (id:string)=>{
    const o = orders.find(x=>x.id===id);
    if(!o) return;
    if(o.otp) return alert("OTP sudah masuk, tidak bisa refund!");
    if(Date.now()-o.created < 120000) return alert("Tunggu 2 menit dulu baru bisa batalkan!");
    setSaldo(s=>s+o.price);
    setOrders(prev=>prev.map(x=>x.id===id?{...x,status:"CANCELLED"}:x));
    setRiwayat(r=>[{ ket:`Refund ${o.service} - Rp ${o.price.toLocaleString()}`, tgl:new Date().toLocaleString(), status:"Refund" }, ...r]);
    alert("Refund berhasil! Saldo kembali.");
  };

  const buatDeposit = async ()=>{
    if(depositAmt < 5000) return alert("Minimal Rp 5.000");
    const res = await fetch("/api/deposit/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount:depositAmt})}).then(r=>r.json());
    setQr(res);
  };

  const simulasiBayar = ()=>{
    if(!qr) return;
    setSaldo(s=>s+qr.amount);
    setRiwayat(r=>[{ ket:`Deposit QRIS +Rp ${qr.amount.toLocaleString()}`, tgl:new Date().toLocaleString(), status:"Sukses" }, ...riwayat]);
    alert(`Deposit Rp ${qr.amount.toLocaleString()} berhasil! (Mock Mode)`);
    setQr(null);
  };

  const copy = (t:string)=>{ navigator.clipboard.writeText(t); alert("Disalin!"); };

  if(!user) return (
    <div style={{background:"#070b1a",color:"white",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:20,fontFamily:"sans-serif"}}>
      <div style={{background:"#0f172a",padding:28,borderRadius:20,width:"100%",maxWidth:380,border:"1px solid #1e293b"}}>
        <h1 style={{textAlign:"center"}}>NOKOSKU<span style={{color:"#a78bfa"}}>.</span></h1>
        <p style={{textAlign:"center",color:"#94a3b8",fontSize:14}}>Login / Daftar Gratis</p>
        <input placeholder="Email / Username" value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",padding:12,marginTop:16,borderRadius:10,background:"#1e293b",border:"none",color:"white",boxSizing:"border-box"}} />
        <input type="password" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} style={{width:"100%",padding:12,marginTop:10,borderRadius:10,background:"#1e293b",border:"none",color:"white",boxSizing:"border-box"}} />
        <button onClick={daftar} style={{width:"100%",padding:12,marginTop:14,borderRadius:10,background:"#7c3aed",border:"none",color:"white",fontWeight:"bold"}}>Masuk / Daftar</button>
        <p style={{textAlign:"center",color:"#64748b",fontSize:12,marginTop:12}}>Mock Mode - tanpa database, langsung masuk</p>
        <a href="/" style={{display:"block",textAlign:"center",color:"#a78bfa",marginTop:10}}>← Kembali ke Home</a>
      </div>
    </div>
  );

  const filtered = services.filter(s=>s.country===country);
  const sel = services.find(s=>s.country===country && s.service===service);

  return (
    <div style={{background:"#070b1a",color:"white",minHeight:"100vh",padding:16,fontFamily:"sans-serif"}}>
      <div style={{maxWidth:900,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <b style={{fontSize:20}}>NOKOSKU<span style={{color:"#a78bfa"}}>.</span></b>
          <span style={{fontSize:13,color:"#94a3b8"}}>{email}</span>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:10,marginTop:16}}>
          <div style={{background:"#7c3aed",padding:16,borderRadius:16}}><small>Saldo</small><br/><b style={{fontSize:20}}>Rp {saldo.toLocaleString()}</b></div>
          <div style={{background:"#0f172a",padding:16,borderRadius:16,border:"1px solid #1e293b"}}><small>Pesanan Sukses</small><br/><b style={{fontSize:20}}>{orders.filter(o=>o.status==="SUCCESS").length}</b></div>
          <div style={{background:"#0f172a",padding:16,borderRadius:16,border:"1px solid #1e293b"}}><small>Pesanan Aktif</small><br/><b style={{fontSize:20}}>{orders.filter(o=>o.status==="Menunggu SMS...").length}</b></div>
        </div>

        {/* DEPOSIT */}
        <div style={{background:"#0f172a",padding:20,borderRadius:16,marginTop:14,border:"1px solid #1e293b"}}>
          <b>💰 Deposit Saldo - QRIS Otomatis</b>
          <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
            {[5000,10000,20000,50000,100000].map(v=>(
              <button key={v} onClick={()=>setDepositAmt(v)} style={{padding:"8px 14px",borderRadius:20,border:"none",background:depositAmt===v?"#7c3aed":"#1e293b",color:"white"}}>Rp {v.toLocaleString()}</button>
            ))}
          </div>
          <div style={{display:"flex",gap:8,marginTop:12}}>
            <input type="number" value={depositAmt} onChange={e=>setDepositAmt(Number(e.target.value))} style={{flex:1,padding:12,borderRadius:10,background:"#1e293b",border:"none",color:"white"}} />
            <button onClick={buatDeposit} style={{padding:"12px 18px",borderRadius:10,background:"#7c3aed",border:"none",color:"white",fontWeight:"bold"}}>Buat QRIS</button>
          </div>
          {qr && (
            <div style={{textAlign:"center",marginTop:14,background:"#1e293b",padding:16,borderRadius:12}}>
              <img src={qr.qr_url} width={180} height={180} alt="QRIS" style={{borderRadius:12}} />
              <p>Bayar: <b>Rp {qr.amount.toLocaleString()}</b> - Ref: {qr.reference}</p>
              <button onClick={simulasiBayar} style={{padding:12,borderRadius:10,background:"#22c55e",border:"none",color:"white",fontWeight:"bold",width:"100%"}}>✅ Simulasi Sudah Bayar (Mock)</button>
            </div>
          )}
        </div>

        {/* ORDER */}
        <div style={{background:"#0f172a",padding:20,borderRadius:16,marginTop:14,border:"1px solid #1e293b"}}>
          <b>🛒 Beli Nomor Virtual</b>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}>
            <select value={country} onChange={e=>setCountry(e.target.value)} style={{padding:12,borderRadius:10,background:"#1e293b",color:"white",border:"none"}}>
              <option value="ID">🇮🇩 Indonesia</option>
              <option value="MY">🇲🇾 Malaysia</option>
              <option value="VN">🇻🇳 Vietnam</option>
              <option value="RU">🇷🇺 Rusia</option>
              <option value="US">🇺🇸 Amerika</option>
            </select>
            <select value={service} onChange={e=>setService(e.target.value)} style={{padding:12,borderRadius:10,background:"#1e293b",color:"white",border:"none"}}>
              {filtered.map(s=><option key={s.service} value={s.service}>{s.serviceName} - Rp {s.price?.toLocaleString()} (Stok {s.stock})</option>)}
            </select>
            <select value={operator} onChange={e=>setOperator(e.target.value)} style={{padding:12,borderRadius:10,background:"#1e293b",color:"white",border:"none"}}>
              <option>Any</option><option>Telkomsel</option><option>XL</option><option>Indosat</option><option>Tri</option>
            </select>
            <div style={{padding:12,background:"#1e293b",borderRadius:10}}>Harga: <b style={{color:"#a78bfa"}}>Rp {sel?.price?.toLocaleString()||"3.000"}</b> | Stok: {sel?.stock||0}</div>
          </div>
          <button onClick={beli} style={{width:"100%",padding:14,marginTop:12,borderRadius:12,background:"#7c3aed",border:"none",color:"white",fontWeight:"bold",fontSize:16}}>Beli Nomor Sekarang</button>
        </div>

        {/* NOMOR AKTIF */}
        {orders.length>0 && (
          <div style={{background:"#0f172a",padding:20,borderRadius:16,marginTop:14,border:"1px solid #1e293b"}}>
            <b>📱 Nomor Aktif & Inbox OTP</b>
            {orders.map(o=>{
              const sisa = Math.max(0, 1200 - Math.floor((now - o.created)/1000));
              const mm = Math.floor(sisa/60); const ss = String(sisa%60).padStart(2,"0");
              return (
                <div key={o.id} style={{background:"#1e293b",padding:16,borderRadius:12,marginTop:12}}>
                  <div style={{display:"flex",justifyContent:"space-between"}}><b>{o.phone}</b><span style={{color:o.status==="SUCCESS"?"#22c55e":"#facc15"}}>{o.status}</span></div>
                  <p style={{color:"#94a3b8",fontSize:13}}>{o.service} - {o.country} | Timer: {mm}:{ss} | {o.id}</p>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    <button onClick={()=>copy(o.phone)} style={{padding:"8px 12px",borderRadius:8,background:"#334155",border:"none",color:"white"}}>📋 Salin Nomor</button>
                    {o.otp ? <button onClick={()=>copy(o.otp!)} style={{padding:"8px 12px",borderRadius:8,background:"#22c55e",border:"none",color:"white",fontWeight:"bold"}}>🔑 OTP: {o.otp} - Salin</button> : <span style={{padding:"8px 12px",background:"#0f172a",borderRadius:8}}>⏳ Menunggu SMS...</span>}
                    {o.status==="Menunggu SMS..." && <button onClick={()=>batal(o.id)} style={{padding:"8px 12px",borderRadius:8,background:"#ef4444",border:"none",color:"white"}}>Batalkan / Refund</button>}
                    <button onClick={()=>alert("SMS dikirim ulang!")} style={{padding:"8px 12px",borderRadius:8,background:"#7c3aed",border:"none",color:"white"}}>Minta SMS Lagi</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* RIWAYAT */}
        <div style={{background:"#0f172a",padding:20,borderRadius:16,marginTop:14,border:"1px solid #1e293b"}}>
          <b>📜 Riwayat Transaksi & Mutasi</b>
          {riwayat.length===0 && <p style={{color:"#64748b",fontSize:13}}>Belum ada transaksi</p>}
          {riwayat.map((r,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #1e293b",fontSize:13}}>
              <span>{r.ket}<br/><small style={{color:"#64748b"}}>{r.tgl}</small></span><b style={{color:r.status==="Refund"?"#ef4444":"#22c55e"}}>{r.status}</b>
            </div>
          ))}
        </div>
        <a href="/" style={{display:"block",textAlign:"center",color:"#64748b",margin:"20px 0"}}>← Home</a>
      </div>
    </div>
  );
}
