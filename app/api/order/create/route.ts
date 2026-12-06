import { getNumber } from "../../../../lib/otpProvider";
export async function POST(req:Request){
  const { country, service } = await req.json();
  const order = await getNumber(country, service);
  if(!order.phone) return Response.json({ success:false, message:"Stok habis" },{status:400});
  return Response.json({ success:true, orderId: order.id, phone: order.phone });
}
