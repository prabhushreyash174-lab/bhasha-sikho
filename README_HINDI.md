# Bhasha Sikho — मोबाइल सेटअप गाइड

## ऐप में क्या है
- हिंदी/मराठी UI चुनने का शुरुआती विकल्प
- 18 target language selector
- शुरुआती sample phrases, browser text-to-speech, quiz
- Saved words local device पर
- Supabase Email signup/login
- Premium UI: ₹99/महीना (Razorpay Plan ID और merchant account configure करना बाकी)
- AI Teacher Edge Function: Active Premium check और 10 प्रश्न/दिन की शुरुआती quota

**महत्वपूर्ण:** यह पूर्ण production curriculum नहीं है। हर भाषा के लिए 1000 verified lessons/phrases शामिल नहीं हैं। Speech recognition, pronunciation scoring, offline lesson packs, Android APK signing, Play Store release और AdMob अभी शामिल नहीं हैं।

## 1. Supabase project connect करें
1. `config.js` खोलें।
2. `SUPABASE_URL` में Dashboard का Project URL डालें।
3. `SUPABASE_ANON_KEY` में `sb_publishable_...` key डालें। Secret key नहीं।
4. `FUNCTIONS_URL` में `https://YOUR_PROJECT_REF.supabase.co/functions/v1` रखें।
5. Files GitHub repository में upload करें।

## 2. Database
Supabase SQL Editor में `supabase/schema.sql` चलाएँ। यदि पहले से वही tables/policies बनाई हैं तो duplicate policies के लिए SQL file सुरक्षित रूप से drop/recreate करती है; existing table definitions compatible होनी चाहिए।

## 3. Edge Functions
Supabase CLI/terminal की जरूरत होगी (मोबाइल-only dashboard से पूरा deployment आसान नहीं)। Functions deploy करें:
- ai-teacher
- create-subscription
- razorpay-webhook

Function secrets (Dashboard > Edge Functions > Secrets):
- GEMINI_API_KEY
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET
- RAZORPAY_PLAN_ID
- RAZORPAY_WEBHOOK_SECRET
Supabase platform secrets SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY deployment environment में उपलब्ध कराएँ। Service role key कभी frontend/GitHub में न डालें।

## 4. Razorpay
1. Razorpay merchant account/KYC approval लें।
2. Dashboard में ₹99 monthly plan बनाकर Plan ID लें।
3. `RAZORPAY_PLAN_ID` secret सेट करें।
4. Webhook URL: `https://YOUR_PROJECT_REF.supabase.co/functions/v1/razorpay-webhook`
5. Subscription-related events configure करें और webhook secret सेट करें।
6. Live payments से पहले Razorpay test mode में पूरा flow जाँचें।
यह starter subscription create करता है; production Checkout UI और checkout signature verification जोड़कर ही users को भुगतान कराएँ। केवल client success message पर Premium unlock न करें। Webhook verified होने के बाद ही status active हो।

## 5. AI safety/cost
- Gemini key केवल server secret में।
- 10 प्रश्न प्रति user प्रतिदिन प्रारंभिक सीमा है; लागत की गारंटी नहीं।
- Server-side global daily cap/abuse protection और billing alerts production से पहले जोड़ें।
- ₹99 price, taxes, gateway charges और AI costs की समीक्षा करें।

## 6. Run
Static hosting पर `index.html`, `style.css`, `config.js`, `app.js`, `manifest.json` रखें। GitHub Pages या अन्य HTTPS hosting इस्तेमाल करें। Supabase Auth email confirmation enabled हो तो user को email confirm करना होगा।

## 7. Security notes
- Publishable key frontend में इस्तेमाल हो सकती है, लेकिन RLS अनिवार्य है।
- Secret/service_role, Razorpay secret, Gemini key कभी frontend में न रखें।
- यह starter है; public launch से पहले security review, payment checkout integration, rate limiting, error logging, backups और legal/privacy pages जरूरी हैं।
