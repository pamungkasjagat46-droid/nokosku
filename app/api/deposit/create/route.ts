export async function POST(req:Request){
  const { amount } = await req.json();
  if(amount < 5000) return Response.json({ success:false, message:"Minimal Rp 5.000" },{status:400});
  const unique = amount + Math.floor(Math.random()*999);
  return Response.json({ success:true, reference:`DEP-${Date.now()}`, amount: unique, qr_url:`https://api.qrserver.com/v1/create-qr-code/?data=TRIPAY-${unique}` });
}
