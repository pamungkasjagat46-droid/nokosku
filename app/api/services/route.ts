import { getPrices } from "../../../lib/otpProvider";
import { hargaJual } from "../../../lib/pricing";
export async function GET(){
  const list = await getPrices();
  return Response.json({ success:true, data: list.map((x:any)=>({...x, price: hargaJual(x.cost)})) });
}
