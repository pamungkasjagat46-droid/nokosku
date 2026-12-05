"use client";
import Link from "next/link";
import { useState } from "react";

const LAYANAN = [
  { nama:"WhatsApp", harga:"Rp 3.000", icon:"💬" },
  { nama:"Telegram", harga:"Rp 2.000", icon:"✈️" },
  { nama:"Shopee", harga:"Rp 2.500", icon:"🛒" },
  { nama:"TikTok", harga:"Rp 2.500", icon:"🎵" },
  { nama:"Google", harga:"Rp 2.800", icon:"G" },
  { nama:"Gojek", harga:"Rp 3.500", icon:"🛵" },
];

export default function Home(){
  const [faq,setFaq] = useState(0);
  return (
    <div style={{background:"#070b1a",color:"white",fontFamily:"sans-serif",minHeight:"100vh"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px",maxWidth:1100,margin:"0 auto"}}>
        <b style={{fontSize:20}}>NOKOSKU<span style={{color:"#a78bfa"}}>.</span></b>
        <div style={{display:"flex",gap:10}}>
          <Link href="/app" style={{color:"white",textDecoration:"none",padding:"8px 14px"}}>Masuk</Link>
          <Link href="/app" style={{background:"#7c3aed",color:"white",textDecoration:"none",padding:"8px 16px",borderRadius:20}}>Daftar Gratis</Link>
        </div>
      </div>

      <div style={{textAlign:"center",padding:"50px 20px",maxWidth:800,margin:"0 auto"}}>
        <span style={{background:"#1e1b4b",color:"#c4b5fd",padding:"6px 14px",borderRadius:20,fontSize:13}}>✦ Platform Nomor Virtual #1 Indonesia</span>
        <h1 style={{fontSize:42,lineHeight:1.1,margin:"20px 0"}}>Nomor OTP &<br/>Nomor Virtual<br/><span style={{color:"#a78bfa"}}>Terpercaya</span></h1>
        <p style={{color:"#94a3b8",lineHeight:1.6}}>Beli nomor virtual untuk verifikasi WhatsApp, Telegram, Instagram, TikTok dan 50+ aplikasi lainnya. Instan, aman, termurah. OTP masuk otomatis 24/7.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:24,flexWrap:"wrap"}}>
          <Link href="/app" style={{background:"#7c3aed",color:"white",padding:"12px 24px",borderRadius:12,textDecoration:"none",fontWeight:"bold"}}>Mulai Sekarang →</Link>
          <a href="#harga" style={{background:"#1e293b",color:"white",padding:"12px 24px",borderRadius:12,textDecoration:"none"}}>Lihat Harga</a>
        </div>
        <div style={{display:"flex",gap:20,justifyContent:"center",marginTop:30,color:"#94a3b8",fontSize:14,flexWrap:"wrap"}}>
          <span><b style={{color:"white"}}>50+</b> Total Layanan</span>
          <span><b style={{color:"white"}}>10+</b> Negara</span>
          <span><b style={{color:"white"}}>&lt; 30 detik</b> Kecepatan OTP</span>
        </div>
      </div>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px"}}>
        <h2 style={{textAlign:"center"}}>Cara Kerja - 3 Langkah Mudah</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12,marginTop:16}}>
          {[["1","Deposit Saldo","Isi saldo via QRIS otomatis, minimal Rp 5.000"],["2","Pilih Layanan & Negara","Pilih WhatsApp, Telegram, dll + negara Indonesia / luar"],["3","Terima OTP Real-Time","Kode OTP masuk otomatis dalam hitungan detik"]].map(([n,t,d])=>(
            <div key={t} style={{background:"#0f172a",padding:20,borderRadius:16,border:"1px solid #1e293b"}}><b style={{color:"#a78bfa",fontSize:28}}>{n}</b><br/><b>{t}</b><br/><span style={{color:"#94a3b8",fontSize:13}}>{d}</span></div>
          ))}
        </div>
      </div>

      <div id="harga" style={{maxWidth:1100,margin:"40px auto",padding:"0 20px"}}>
        <h2 style={{textAlign:"center"}}>Layanan Populer</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginTop:16}}>
          {LAYANAN.map(l=>(
            <div key={l.nama} style={{background:"#0f172a",border:"1px solid #1e293b",padding:20,borderRadius:16,textAlign:"center"}}>
              <div style={{fontSize:28}}>{l.icon}</div><b>{l.nama}</b><br/><span style={{color:"#94a3b8",fontSize:12}}>Mulai dari</span><br/><b style={{color:"#a78bfa"}}>{l.harga}</b><br/>
              <Link href="/app" style={{display:"block",background:"#7c3aed",color:"white",padding:10,borderRadius:10,textDecoration:"none",marginTop:12}}>Beli</Link>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:800,margin:"40px auto",padding:"0 20px"}}>
        <h2 style={{textAlign:"center"}}>FAQ</h2>
        {[
          ["Apa itu Nokos?","Nokos = Nomor Kosong / Nomor Virtual. Nomor sementara untuk menerima kode OTP verifikasi tanpa pakai nomor pribadi."],
          ["Bagaimana jika OTP tidak masuk?","Garansi refund otomatis. Jika OTP tidak masuk setelah 2 menit, klik Batalkan & saldo kembali 100%."],
          ["Pembayaran apa saja?","QRIS, E-Wallet, Virtual Account. Deposit otomatis masuk setelah pembayaran PAID."],
        ].map((f,i)=>(
          <div key={i} onClick={()=>setFaq(i)} style={{background:"#0f172a",padding:16,borderRadius:12,marginTop:10,cursor:"pointer"}}>
            <b>{f[0]}</b>{faq===i && <p style={{color:"#94a3b8",marginTop:8}}>{f[1]}</p>}
          </div>
        ))}
      </div>
      <div style={{textAlign:"center",padding:30,color:"#64748b",fontSize:13}}>© 2026 NOKOSKU</div>
    </div>
  );
}
