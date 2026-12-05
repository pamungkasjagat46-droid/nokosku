import crypto from "crypto";
export async function POST(req:Request){
  const body = await req.json();
  const sig = crypto.createHmac("sha256", process.env.PAYMENT_PRIVATE_KEY||"mock").update(`${process.env.PAYMENT_MERCHANT_CODE}${body.reference}${body.amount}`).digest("hex");
  // if(sig !== body.signature) return Response.json({success:false},{status:403});
  if(body.status === "PAID"){
    // Tambah saldo user di Supabase di sini
    return Response.json({ success:true });
  }
  return Response.json({ success:true });
}
