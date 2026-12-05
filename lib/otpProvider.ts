export const MOCK_MODE = !process.env.OTP_API_KEY;
const BASE = process.env.OTP_API_URL || "";
const KEY = process.env.OTP_API_KEY || "";

async function call(p: Record<string,string>) {
  if (MOCK_MODE) return null;
  const q = new URLSearchParams({ api_key: KEY, ...p });
  return (await fetch(`${BASE}?${q}`)).text();
}

export async function getPrices() {
  if (MOCK_MODE) return [
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"wa", serviceName:"WhatsApp", stock:124, cost:2500 },
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"tg", serviceName:"Telegram", stock:210, cost:1500 },
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"ig", serviceName:"Instagram", stock:89, cost:2000 },
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"tt", serviceName:"TikTok", stock:156, cost:2000 },
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"sh", serviceName:"Shopee", stock:98, cost:1800 },
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"go", serviceName:"Google", stock:75, cost:2200 },
    { country:"ID", countryName:"Indonesia", flag:"🇮🇩", service:"gj", serviceName:"Gojek", stock:60, cost:2800 },
    { country:"MY", countryName:"Malaysia", flag:"🇲🇾", service:"wa", serviceName:"WhatsApp", stock:45, cost:3000 },
    { country:"VN", countryName:"Vietnam", flag:"🇻🇳", service:"tg", serviceName:"Telegram", stock:67, cost:1200 },
    { country:"RU", countryName:"Rusia", flag:"🇷🇺", service:"tg", serviceName:"Telegram", stock:120, cost:1000 },
    { country:"US", countryName:"Amerika", flag:"🇺🇸", service:"wa", serviceName:"WhatsApp", stock:33, cost:4000 },
  ];
  const raw = await call({ action:"getPrices" });
  return JSON.parse(raw || "[]");
}

export async function getNumber(country:string, service:string){
  if (MOCK_MODE) return { id:`mock_${Date.now()}`, phone:`62812${Math.floor(1000000+Math.random()*9000000)}` };
  const raw = await call({ action:"getNumber", country, service }) || "";
  const [,id,phone] = raw.split(":");
  return { id, phone };
}

export async function getStatus(orderId:string){
  if (MOCK_MODE) return { status:"WAIT", code:null as string|null };
  const raw = await call({ action:"getStatus", id:orderId }) || "";
  if (raw.startsWith("STATUS_OK:")) return { status:"OK", code:raw.split(":")[1] };
  return { status:"WAIT", code:null };
}

export async function cancelNumber(orderId:string){
  if (MOCK_MODE) return true;
  const raw = await call({ action:"setStatus", id:orderId, status:"8" });
  return raw?.includes("ACCESS_CANCEL");
}
