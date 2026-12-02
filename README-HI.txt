BHASHA SIKHO — MOBILE SETUP GUIDE

इस ZIP में:
- index.html : ऐप का पेज
- style.css  : ऐप का डिजाइन
- app.js     : भाषा, पाठ, क्विज़, सेव शब्द, आवाज़ और प्रगति
- manifest.json और sw.js : PWA/ऑफलाइन सपोर्ट

मोबाइल पर टेस्ट:
1. ZIP को Android फोन में Extract करें।
2. किसी code editor (जैसे Acode) में index.html खोलें।
3. Preview/Run से ऐप चलाएं। यदि service worker न चले तो यह सामान्य है; उसे HTTPS/localhost चाहिए।
4. भाषा बदलें, शब्द पर टैप करके पूरा हुआ मार्क करें, 🔊 से उच्चारण सुनें और क्विज़ टेस्ट करें।

Android ऐप/APK बनाने का आसान फ्री रास्ता:
1. इन फाइलों को GitHub पर एक नए repository में अपलोड करें।
2. GitHub repository Settings > Pages > Deploy from a branch > main / root चुनें और Save करें।
3. GitHub Pages का HTTPS URL खुलने के बाद Chrome में खोलें।
4. Chrome के ⋮ मेन्यू में “Install app” या “Add to Home screen” चुनें। इससे फोन पर ऐप जैसा आइकन बनेगा।
5. असली APK चाहिए तो Android Studio/Capacitor जैसे टूल से WebView wrapper बनाना होगा। यह मोबाइल पर कठिन हो सकता है; GitHub Pages + Install app सबसे आसान शुरुआती विकल्प है।

महत्वपूर्ण:
- ऐप का यह Starter Version बिना API key और बिना भुगतान के चलता है।
- शुरुआती पाठ अभी English और Marathi के लिए नमूने हैं। अन्य भाषाओं के लिए फिलहाल English पाठ fallback के रूप में दिखेगा; सभी भाषाओं के अनुवाद जोड़ने होंगे।
- Text-to-Speech डिवाइस/ब्राउज़र की भाषा आवाज़ उपलब्धता पर निर्भर करता है।
- Speech recognition, AI बातचीत, अकाउंट/क्लाउड सिंक और विस्तृत पाठ इस शुरुआती संस्करण में शामिल नहीं हैं।
- इसे Play Store पर डालना पूरी तरह मुफ्त नहीं है; Google Play Console की डेवलपर फीस लगती है।
