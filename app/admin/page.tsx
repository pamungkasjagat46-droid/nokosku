"use client";
import { useState } from "react";
export default function Admin(){
  const [margin,setMargin] = useState(25);
  const [apiKey,setApiKey] = useState("");
  const [users,setUsers] = useState([{email:"user@test.com",saldo:50000,blocked:false}]);
  return (
    <div style={{background:"#070b1a",color:"white",minHeight:"100vh",padding:20}}>
      <h1>Admin Panel</h1>
      <div style={{background:"#0f172a",padding:20,borderRadius:16,marginTop:16}}>
        <h3>API & Margin</h3>
        <input placeholder="OTP API Key" value={apiKey} onChange={e=>setApiKey(e.target.value)} style={{width:"100%",padding:10,background:"#1e293b",color:"white",borderRadius:8,border:"none",marginBottom:10}} />
        <label>Margin %</label><input type="number" value={margin} onChange={e=>setMargin(Number(e.target.value))} style={{width:"100%",padding:10,background:"#1e293b",color:"white",borderRadius:8,border:"none"}} />
        <button style={{background:"#7c3aed",padding:12,borderRadius:10,border:"none",color:"white",marginTop:12}}>Simpan</button>
        <p style={{color:"#94a3b8"}}>Profit hari ini: Rp 125.000 | Order: 42 | User: 128</p>
      </div>
      <div style={{background:"#0f172a",padding:20,borderRadius:16,marginTop:16}}>
        <h3>Manajemen User & Saldo</h3>
        {users.map((u,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",background:"#1e293b",padding:12,borderRadius:10,marginTop:8}}>
            <span>{u.email} - Rp {u.saldo.toLocaleString()}</span>
            <button onClick={()=>{const n=[...users]; n[i].saldo+=10000; setUsers(n)}} style={{background:"#22c55e",border:"none",color:"white",padding:"6px 12px",borderRadius:8}}>+ Rp 10.000</button>
          </div>
        ))}
      </div>
    </div>
  );
}
