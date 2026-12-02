// Set RAZORPAY_WEBHOOK_SECRET. Configure Razorpay webhook URL to this function.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
async function hmac(secret:string,body:string){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);const sig=await crypto.subtle.sign("HMAC",k,new TextEncoder().encode(body));return [...new Uint8Array(sig)].map(x=>x.toString(16).padStart(2,"0")).join("")}
Deno.serve(async(req)=>{
 try{
  const raw=await req.text(), supplied=req.headers.get("x-razorpay-signature")||"", expected=await hmac(Deno.env.get("RAZORPAY_WEBHOOK_SECRET")!,raw);
  if(supplied!==expected) return new Response("Invalid signature",{status:401});
  const event=JSON.parse(raw), sub=event.payload?.subscription?.entity;
  if(sub?.id){
   const status=["subscription.activated","subscription.charged","subscription.authenticated"].includes(event.event)?"active":
    ["subscription.cancelled","subscription.halted","subscription.completed","subscription.paused"].includes(event.event)?"inactive":null;
   if(status){const admin=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    await admin.from("subscriptions").update({status,current_period_start:sub.current_start?new Date(sub.current_start*1000).toISOString():null,current_period_end:sub.current_end?new Date(sub.current_end*1000).toISOString():null}).eq("razorpay_subscription_id",sub.id);}
  }
  return new Response("ok",{status:200});
 }catch(_){return new Response("Webhook error",{status:400})}
});
