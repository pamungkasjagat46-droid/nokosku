export function hargaJual(modal:number){
  const persen = Number(process.env.OTP_MARGIN_PERCENT || 25);
  const fixed = Number(process.env.OTP_MARGIN_FIXED || 500);
  return Math.ceil(modal + (modal * persen / 100) + fixed);
}
