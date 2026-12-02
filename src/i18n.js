/* Bolo interface translations. Keys are the exact English UI text; "{0}" marks a variable part.
 * Hindi is complete. The other languages cover the main screens and fall back to English per string.
 * The engine translates the page's text, placeholders and labels in place, so new text only needs a key here. */
const BoloI18n = (function () {
const hi = {
 'Skip':'छोड़ें','Get started':'शुरू करें','Voice language':'भाषा','Khata':'खाता','Schemes':'योजनाएँ','Impact':'प्रभाव','Cloud & sharing':'क्लाउड और शेयर',
 'Say what you sold and bought. Bolo writes it down, keeps the totals and shows you how your shop is doing.':'बताइए क्या बेचा और क्या खरीदा। बोलो लिख लेता है, जोड़ रखता है और दिखाता है कि आपकी दुकान कैसी चल रही है।',
 'Speak or type a sale':'बोलकर या लिखकर बिक्री बताइए','Say it like this':'ऐसे बोलिए','Entries':'प्रविष्टियाँ','Performance':'कारोबार','Where the money comes from':'कमाई कहाँ से आती है','Insights':'सुझाव',
 'Today':'आज','Sales':'बिक्री','Expenses':'खर्च','Profit':'मुनाफ़ा','Profit today':'आज का मुनाफ़ा','Sold':'बिका','Spent':'खर्च','Sale':'बिक्री','Both':'दोनों','Per kilo':'प्रति किलो','In words':'शब्दों में','Hindi':'हिन्दी',
 'Add to khata':'खाते में जोड़ें','Try an example':'उदाहरण आज़माएँ','Earlier days':'पिछले दिन','Remove samples':'नमूना हटाएँ','Search items, e.g. aloo':'सामान खोजें, जैसे आलू','All':'सभी','Bars':'बार','Trend':'रुझान',
 'Avg profit / day':'औसत मुनाफ़ा / दिन','Best day':'सबसे अच्छा दिन','Total / month':'कुल / महीना','You keep':'आप रखते हैं','of what you sell':'आपकी बिक्री का',
 'Of every ₹100 you sell':'हर ₹100 की बिक्री में','Spent {0}':'खर्च {0}','Profit {0}':'मुनाफ़ा {0}','Nothing sold in this period yet.':'इस अवधि में अभी कुछ नहीं बिका।',
 'Sales are up {0}% compared with the previous 7 days.':'पिछले 7 दिनों की तुलना में बिक्री {0}% बढ़ी है।','Sales are down {0}% compared with the previous 7 days.':'पिछले 7 दिनों की तुलना में बिक्री {0}% घटी है।',
 'Your best day was {0}, with {1} profit.':'आपका सबसे अच्छा दिन {0} रहा, मुनाफ़ा {1}।','You keep about ₹{0} of every ₹100 you sell.':'हर ₹100 की बिक्री में आपके पास लगभग ₹{0} बचते हैं।',
 '{0} brings in {1}% of your sales.':'{0} से आपकी बिक्री का {1}% आता है।','No entries today yet. Tap the mic and say your first sale.':'आज अभी कोई प्रविष्टि नहीं। माइक दबाएँ और पहली बिक्री बोलें।',
 'Today is running at a loss. Check what you paid for stock.':'आज घाटा चल रहा है। माल पर कितना खर्च किया, देखें।','Insights appear once you have a few days of entries.':'कुछ दिन की प्रविष्टियाँ होने पर सुझाव दिखेंगे।',
 'Tell Bolo about yourself in your own words. It finds government schemes you may qualify for, with documents and where to apply.':'बोलो को अपने बारे में अपने शब्दों में बताइए। वह सरकारी योजनाएँ खोजता है जिनके लिए आप पात्र हो सकते हैं, साथ में दस्तावेज़ और आवेदन की जगह।',
 'About you':'आपके बारे में','About yourself':'अपने बारे में','About your household':'आपके परिवार के बारे में','What do you do?':'आप क्या काम करते हैं?','Age':'उम्र','Gender':'लिंग','Lives in':'रहते हैं','Any':'कोई भी','Woman':'महिला','Man':'पुरुष','Village':'गाँव','Town / city':'शहर / कस्बा',
 'Street vendor':'ठेला / फेरी वाला','Shop owner':'दुकानदार','Artisan':'कारीगर','Farmer':'किसान','Labourer':'मज़दूर','Homemaker':'गृहिणी','Student':'विद्यार्थी','Other':'अन्य',
 'I have a bank account':'मेरा बैंक खाता है','I own farmland':'मेरे पास खेत है','Ration card / BPL':'राशन कार्ड / BPL','No pucca house':'पक्का घर नहीं','No LPG gas':'गैस कनेक्शन नहीं','Daughter under 10':'10 साल से छोटी बेटी','Expecting first child':'पहले बच्चे की उम्मीद',
 'SC / ST family':'अनुसूचित जाति / जनजाति परिवार','OBC family':'ओबीसी परिवार','Minority community':'अल्पसंख्यक समुदाय','Person with disability':'दिव्यांग व्यक्ति','Widow':'विधवा','In a self-help group':'स्वयं सहायता समूह में','Looking for work':'काम की तलाश में',
 'Fill the form from what I said':'मेरी बात से फ़ॉर्म भरें','Speak about yourself':'अपने बारे में बोलिए','Find schemes you qualify for':'अपने लिए योजनाएँ खोजें','Search schemes':'योजनाएँ खोजें','Search schemes, e.g. loan, pension, health':'योजना खोजें, जैसे कर्ज़, पेंशन, स्वास्थ्य',
 'For me':'मेरे लिए','Likely':'संभावित','Check':'जाँचें','Not a match':'मेल नहीं','Based on your answers this one does not fit. Change your answers on the left if something is wrong.':'आपके जवाबों के हिसाब से यह योजना मेल नहीं खाती। कुछ गलत हो तो बाईं ओर जवाब बदलें।','Why':'क्यों','Documents':'दस्तावेज़','Apply at':'आवेदन कहाँ','Why, documents, where to apply':'क्यों, दस्तावेज़, कहाँ आवेदन करें',
 'Schemes for you':'आपके लिए योजनाएँ','Worth checking':'जाँचने लायक','No matches yet':'अभी कोई मेल नहीं','{0} scheme for you':'आपके लिए {0} योजना','{0} schemes for you':'आपके लिए {0} योजनाएँ','All {0} schemes':'सभी {0} योजनाएँ',
 '{0} likely':'{0} संभावित','{0} to check':'{0} जाँचें','{0} not a match':'{0} मेल नहीं','Show {0} more to check':'{0} और जाँचने के लिए दिखाएँ','Show only likely':'सिर्फ़ संभावित दिखाएँ',
 'Choose what you do on the left.':'बाईं ओर चुनिए कि आप क्या करते हैं।','No scheme matches that search.':'इस खोज से कोई योजना नहीं मिली।','Money & business':'पैसा और कारोबार','Farming':'खेती','Health':'स्वास्थ्य','Home & energy':'घर और ऊर्जा','Education':'शिक्षा','Skills & jobs':'हुनर और रोज़गार','Insurance & pension':'बीमा और पेंशन','Food & support':'राशन और सहारा',
 'Indicative only. Rules and amounts change. Confirm at your nearest Common Service Centre (CSC), bank or the official portal before applying.':'यह सिर्फ़ संकेत है। नियम और राशि बदलते रहते हैं। आवेदन से पहले नज़दीकी CSC, बैंक या आधिकारिक पोर्टल पर पुष्टि करें।',
 'Central schemes are listed. Your state may add its own; ask the block or municipal office.':'यहाँ केंद्र सरकार की योजनाएँ हैं। आपका राज्य अपनी योजनाएँ भी चला सकता है; ब्लॉक या नगर कार्यालय से पूछें।',
 'Scheme details are a guide. Confirm at a Common Service Centre or your bank before applying.':'योजना की जानकारी सिर्फ़ मार्गदर्शन है। आवेदन से पहले CSC या बैंक में पुष्टि करें।',
 'Field-test results':'फ़ील्ड परीक्षण के नतीजे','Proof that it works: accuracy from real field tests, and how it earns.':'सबूत कि यह काम करता है: असली परीक्षण से सटीकता, और यह कैसे कमाता है।','Real entries':'असली प्रविष्टियाँ','Checked by you':'आपने जाँचे','Days recorded':'दर्ज दिन','accuracy':'सटीकता','no checks yet':'अभी जाँच नहीं',
 'How it earns':'कमाई कैसे होती है','Vendors in pilot':'पायलट में विक्रेता','Paying vendors':'भुगतान करने वाले विक्रेता','Subscriptions / month':'सदस्यता / महीना','Loan fees / month':'कर्ज़ शुल्क / महीना','Six-week plan':'छह हफ़्ते की योजना','Developer API':'डेवलपर API','Performance ':'कारोबार',
 'How to use Bolo':'बोलो कैसे इस्तेमाल करें','Speak or type a sale ':'बोलकर या लिखकर बिक्री बताइए','Bolo writes it down':'बोलो लिख लेता है','Watch your profit':'अपना मुनाफ़ा देखें','Show a lender your income':'कर्ज़ देने वाले को अपनी आय दिखाएँ','Good to know':'जानने लायक',
 'Tap the mic and say, "5 kilo aloo becha 200 mein". Choose your language from the menu at the top right. You can also type and press Enter.':'माइक दबाकर बोलिए, "5 किलो आलू बेचा 200 में"। ऊपर दाईं ओर के मेनू से अपनी भाषा चुनें। आप टाइप करके Enter भी दबा सकते हैं।',
 'It picks out the item, quantity, amount, and whether it was a sale or a purchase. Say several things at once. If it got one wrong, tap ✗ so the accuracy score stays honest.':'यह सामान, मात्रा, रकम और बिक्री या खरीद पहचान लेता है। एक साथ कई बातें बोल सकते हैं। कुछ गलत हो तो ✗ दबाएँ ताकि सटीकता का स्कोर सही रहे।',
 'Today\'s sales, spending and profit update instantly. Switch the chart between bars and trend, and between 7, 14 and 30 days. Tap the speaker to hear the summary aloud.':'आज की बिक्री, खर्च और मुनाफ़ा तुरंत बदलते हैं। चार्ट को बार और रुझान, और 7, 14 या 30 दिन में बदलें। सारांश सुनने के लिए स्पीकर दबाएँ।',
 'Open Schemes and describe yourself in a sentence, or tap the options. You get a list of likely matches with the documents you need and where to apply.':'योजनाएँ खोलें और एक वाक्य में अपने बारे में बताएँ, या विकल्प दबाएँ। आपको संभावित योजनाओं की सूची मिलेगी, साथ में ज़रूरी दस्तावेज़ और आवेदन की जगह।',
 'Open "Income statement for a lender" to copy it, or turn on cloud backup to share a read-only link and restore your khata on another phone.':'"कर्ज़ देने वाले के लिए आय विवरण" खोलकर कॉपी करें, या क्लाउड बैकअप चालू करके सिर्फ़-पढ़ने वाली लिंक शेयर करें और दूसरे फ़ोन पर खाता वापस पाएँ।',
 'Voice works in Chrome, Edge and Safari. If the microphone is blocked, allow it in the browser\'s site settings. Typing always works.':'आवाज़ Chrome, Edge और Safari में चलती है। माइक बंद हो तो ब्राउज़र की साइट सेटिंग में अनुमति दें। टाइप करना हमेशा चलता है।',
 'Tap the mic and speak, or type and press Enter.':'माइक दबाकर बोलिए, या टाइप करके Enter दबाइए।','Tap any line to try it. Bolo understands Hindi, English and mixed Hinglish.':'कोई भी पंक्ति दबाकर आज़माएँ। बोलो हिन्दी, अंग्रेज़ी और मिली-जुली हिंग्लिश समझता है।',
 'Tap ✓ when Bolo understood an entry and ✗ when it got it wrong. Your accuracy score comes from these.':'जब बोलो सही समझे तो ✓ दबाएँ, गलत समझे तो ✗। आपका सटीकता स्कोर इन्हीं से बनता है।',
 'Your data stays on this device unless you turn on cloud backup.':'आपका डेटा इसी फ़ोन में रहता है, जब तक आप क्लाउड बैकअप चालू न करें।','The first screen shows sample data so you can explore. Tap "Remove samples" when you start for real.':'पहली स्क्रीन पर नमूना डेटा है ताकि आप देख सकें। असली शुरुआत पर "नमूना हटाएँ" दबाएँ।',
 'Replay the tour':'टूर फिर देखें','Replay tour':'टूर फिर देखें','Replay welcome':'स्वागत फिर देखें','Guided tour':'गाइडेड टूर','Cloud backup and sharing':'क्लाउड बैकअप और शेयर','Back up automatically':'अपने-आप बैकअप','Back up now':'अभी बैकअप लें','Restore':'वापस पाएँ','Restore on this device':'इस फ़ोन पर वापस पाएँ','Copy code':'कोड कॉपी करें','Share link':'शेयर लिंक','Your Bolo code':'आपका बोलो कोड','Server':'सर्वर','Backup storage':'बैकअप स्टोरेज','Income statement for a lender':'कर्ज़ देने वाले के लिए आय विवरण','Copy statement':'विवरण कॉपी करें','Copy CSV':'CSV कॉपी करें','Close':'बंद करें','Next':'आगे','Back':'पीछे','Done':'पूरा',
 'This code is the key to your backup. Keep it private. Use it to restore on another phone.':'यह कोड आपके बैकअप की चाबी है। इसे निजी रखें। दूसरे फ़ोन पर वापस पाने में इस्तेमाल करें।','Bolo code to restore':'वापस पाने के लिए बोलो कोड','Paste a Bolo code':'बोलो कोड चिपकाएँ',
 'Tap the mic and speak':'माइक दबाकर बोलिए','Say what you sold or bought, in your own language. You can also type it and press Enter.':'जो बेचा या खरीदा, अपनी भाषा में बोलिए। आप टाइप करके Enter भी दबा सकते हैं।','Your profit, instantly':'आपका मुनाफ़ा, तुरंत','Today’s sales, spending and profit update as you add entries. Tap the speaker to hear them.':'प्रविष्टि जोड़ते ही आज की बिक्री, खर्च और मुनाफ़ा बदल जाते हैं। सुनने के लिए स्पीकर दबाएँ।',
 'See it your way':'अपने तरीके से देखें','Switch between bars and a trend line, and between 7, 14 and 30 days.':'बार और रुझान रेखा के बीच, और 7, 14 और 30 दिन के बीच बदलें।','Find government schemes':'सरकारी योजनाएँ खोजें','Describe yourself and Bolo lists schemes you may qualify for, with documents and where to apply.':'अपने बारे में बताइए, बोलो उन योजनाओं की सूची देता है जिनके आप पात्र हो सकते हैं, दस्तावेज़ और आवेदन की जगह के साथ।','Help is always here':'मदद हमेशा यहाँ है','Open this any time for examples and tips. Cloud backup and lender links live right next to it.':'उदाहरण और सुझाव के लिए कभी भी इसे खोलें। क्लाउड बैकअप और लिंक इसके बगल में ही हैं।',
 'Say or type something first.':'पहले कुछ बोलिए या लिखिए।','Listening…':'सुन रहा हूँ…','Voice input needs Chrome, Edge or Safari. Type your sentence instead.':'आवाज़ के लिए Chrome, Edge या Safari चाहिए। अपना वाक्य टाइप करें।','Microphone access is blocked. Allow it in your browser settings, or type instead.':'माइक की अनुमति बंद है। ब्राउज़र सेटिंग में अनुमति दें, या टाइप करें।',
 'No amount found. Try: "5 kilo aloo becha 200 mein".':'रकम नहीं मिली। ऐसे बोलें: "5 किलो आलू बेचा 200 में"।','Could not pick anything out. Use the buttons below.':'कुछ समझ नहीं आया। नीचे के बटन इस्तेमाल करें।','Filled: {0}. Correct anything wrong below.':'भरा गया: {0}। कुछ गलत हो तो नीचे सुधारें।','Added: {0}':'जोड़ा गया: {0}',
 'Backing up…':'बैकअप हो रहा है…','Backup failed.':'बैकअप नहीं हुआ।','Backed up {0} entries.':'{0} प्रविष्टियों का बैकअप हो गया।','Could not reach the server. Your data is safe on this device.':'सर्वर से संपर्क नहीं हुआ। आपका डेटा इस फ़ोन में सुरक्षित है।','That does not look like a Bolo code.':'यह बोलो कोड जैसा नहीं लगता।','Restoring…':'वापस ला रहा हूँ…','Restored {0} entries to this device.':'{0} प्रविष्टियाँ इस फ़ोन पर वापस आ गईं।','Cloud backup is not enabled on this server yet.':'इस सर्वर पर क्लाउड बैकअप अभी चालू नहीं है।','Add a real entry first. Sample data is never shared.':'पहले एक असली प्रविष्टि जोड़ें। नमूना डेटा कभी शेयर नहीं होता।','Creating link…':'लिंक बन रही है…','Code copied.':'कोड कॉपी हो गया।',
 'Today · {0}':'आज · {0}','Built for street vendors and small shopkeepers across India.':'भारत भर के ठेला-फेरी वालों और छोटे दुकानदारों के लिए बना।','Monday':'सोमवार','Tuesday':'मंगलवार','Wednesday':'बुधवार','Thursday':'गुरुवार','Friday':'शुक्रवार','Saturday':'शनिवार','Sunday':'रविवार',
 'Mon':'सोम','Tue':'मंगल','Wed':'बुध','Thu':'गुरु','Fri':'शुक्र','Sat':'शनि','Sun':'रवि'
};
const core = (o) => o;
const mr = core({'Khata':'खाते','Schemes':'योजना','Impact':'परिणाम','Voice language':'भाषा','Today':'आज','Sales':'विक्री','Expenses':'खर्च','Profit':'नफा','Profit today':'आजचा नफा','Sold':'विकले','Spent':'खर्च','Add to khata':'खात्यात जोडा','Skip':'वगळा','Get started':'सुरू करा','Next':'पुढे','Back':'मागे','Close':'बंद करा','Restore':'परत मिळवा','Back up now':'आता बॅकअप घ्या','Find schemes you qualify for':'तुमच्यासाठी योजना शोधा','Age':'वय','Gender':'लिंग','Woman':'महिला','Man':'पुरुष','Any':'कोणतेही','Village':'गाव','Town / city':'शहर','Street vendor':'फेरीवाला','Shop owner':'दुकानदार','Artisan':'कारागीर','Farmer':'शेतकरी','Labourer':'मजूर','Homemaker':'गृहिणी','Student':'विद्यार्थी','Other':'इतर','Likely':'शक्य','Check':'तपासा','Documents':'कागदपत्रे','Apply at':'अर्ज कुठे','All':'सर्व','Entries':'नोंदी','Insights':'सूचना','How to use Bolo':'बोलो कसे वापरावे','Speak or type a sale':'बोला किंवा विक्री लिहा'});
const gu = core({'Khata':'ખાતું','Schemes':'યોજનાઓ','Impact':'અસર','Voice language':'ભાષા','Today':'આજે','Sales':'વેચાણ','Expenses':'ખર્ચ','Profit':'નફો','Profit today':'આજનો નફો','Sold':'વેચ્યું','Spent':'ખર્ચ્યું','Add to khata':'ખાતામાં ઉમેરો','Skip':'છોડો','Get started':'શરૂ કરો','Next':'આગળ','Back':'પાછળ','Close':'બંધ કરો','Restore':'પાછું મેળવો','Back up now':'હમણાં બેકઅપ લો','Find schemes you qualify for':'તમારા માટેની યોજનાઓ શોધો','Age':'ઉંમર','Gender':'જાતિ','Woman':'મહિલા','Man':'પુરુષ','Any':'કોઈપણ','Village':'ગામ','Town / city':'શહેર','Street vendor':'ફેરિયો','Shop owner':'દુકાનદાર','Artisan':'કારીગર','Farmer':'ખેડૂત','Labourer':'મજૂર','Homemaker':'ગૃહિણી','Student':'વિદ્યાર્થી','Other':'અન્ય','Likely':'શક્ય','Check':'તપાસો','Documents':'દસ્તાવેજો','Apply at':'ક્યાં અરજી કરવી','All':'બધા','Entries':'નોંધો','Insights':'સૂચનો','How to use Bolo':'બોલો કેવી રીતે વાપરવું','Speak or type a sale':'બોલો અથવા વેચાણ લખો'});
const bn = core({'Khata':'খাতা','Schemes':'প্রকল্প','Impact':'প্রভাব','Voice language':'ভাষা','Today':'আজ','Sales':'বিক্রি','Expenses':'খরচ','Profit':'লাভ','Profit today':'আজকের লাভ','Sold':'বিক্রি','Spent':'খরচ','Add to khata':'খাতায় যোগ করুন','Skip':'বাদ দিন','Get started':'শুরু করুন','Next':'পরবর্তী','Back':'পেছনে','Close':'বন্ধ করুন','Restore':'ফিরিয়ে আনুন','Back up now':'এখনই ব্যাকআপ নিন','Find schemes you qualify for':'আপনার উপযোগী প্রকল্প খুঁজুন','Age':'বয়স','Gender':'লিঙ্গ','Woman':'মহিলা','Man':'পুরুষ','Any':'যেকোনো','Village':'গ্রাম','Town / city':'শহর','Street vendor':'ফেরিওয়ালা','Shop owner':'দোকানদার','Artisan':'কারিগর','Farmer':'কৃষক','Labourer':'শ্রমিক','Homemaker':'গৃহিণী','Student':'ছাত্র','Other':'অন্যান্য','Likely':'সম্ভাব্য','Check':'যাচাই করুন','Documents':'কাগজপত্র','Apply at':'কোথায় আবেদন','All':'সব','Entries':'এন্ট্রি','Insights':'পরামর্শ','How to use Bolo':'বলো কীভাবে ব্যবহার করবেন','Speak or type a sale':'বলুন বা বিক্রি লিখুন'});
const ta = core({'Khata':'கணக்கு','Schemes':'திட்டங்கள்','Impact':'தாக்கம்','Voice language':'மொழி','Today':'இன்று','Sales':'விற்பனை','Expenses':'செலவு','Profit':'லாபம்','Profit today':'இன்றைய லாபம்','Sold':'விற்றது','Spent':'செலவு','Add to khata':'கணக்கில் சேர்','Skip':'தவிர்','Get started':'தொடங்கு','Next':'அடுத்து','Back':'பின்','Close':'மூடு','Restore':'மீட்டெடு','Back up now':'இப்போது காப்புப்பிரதி','Find schemes you qualify for':'உங்களுக்கான திட்டங்களைக் கண்டறி','Age':'வயது','Gender':'பாலினம்','Woman':'பெண்','Man':'ஆண்','Any':'ஏதேனும்','Village':'கிராமம்','Town / city':'நகரம்','Street vendor':'தெருவோர வியாபாரி','Shop owner':'கடைக்காரர்','Artisan':'கைவினைஞர்','Farmer':'விவசாயி','Labourer':'தொழிலாளி','Homemaker':'இல்லத்தரசி','Student':'மாணவர்','Other':'மற்றவை','Likely':'வாய்ப்பு','Check':'சரிபார்','Documents':'ஆவணங்கள்','Apply at':'எங்கே விண்ணப்பிப்பது','All':'அனைத்தும்','Entries':'பதிவுகள்','Insights':'நுண்ணறிவு','How to use Bolo':'போலோவை எப்படிப் பயன்படுத்துவது','Speak or type a sale':'பேசுங்கள் அல்லது விற்பனையை எழுதுங்கள்'});
const te = core({'Khata':'ఖాతా','Schemes':'పథకాలు','Impact':'ప్రభావం','Voice language':'భాష','Today':'ఈ రోజు','Sales':'అమ్మకాలు','Expenses':'ఖర్చులు','Profit':'లాభం','Profit today':'ఈ రోజు లాభం','Sold':'అమ్మారు','Spent':'ఖర్చు','Add to khata':'ఖాతాలో చేర్చండి','Skip':'దాటవేయి','Get started':'ప్రారంభించండి','Next':'తదుపరి','Back':'వెనుకకు','Close':'మూసివేయి','Restore':'పునరుద్ధరించు','Back up now':'ఇప్పుడే బ్యాకప్ చేయండి','Find schemes you qualify for':'మీకు అర్హమైన పథకాలు కనుగొనండి','Age':'వయసు','Gender':'లింగం','Woman':'మహిళ','Man':'పురుషుడు','Any':'ఏదైనా','Village':'గ్రామం','Town / city':'పట్టణం','Street vendor':'వీధి వ్యాపారి','Shop owner':'దుకాణదారు','Artisan':'చేతివృత్తి','Farmer':'రైతు','Labourer':'కూలీ','Homemaker':'గృహిణి','Student':'విద్యార్థి','Other':'ఇతర','Likely':'అవకాశం','Check':'తనిఖీ','Documents':'పత్రాలు','Apply at':'ఎక్కడ దరఖాస్తు','All':'అన్నీ','Entries':'నమోదులు','Insights':'సూచనలు','How to use Bolo':'బోలో ఎలా వాడాలి','Speak or type a sale':'చెప్పండి లేదా అమ్మకం రాయండి'});
const kn = core({'Khata':'ಖಾತೆ','Schemes':'ಯೋಜನೆಗಳು','Impact':'ಪರಿಣಾಮ','Voice language':'ಭಾಷೆ','Today':'ಇಂದು','Sales':'ಮಾರಾಟ','Expenses':'ಖರ್ಚು','Profit':'ಲಾಭ','Profit today':'ಇಂದಿನ ಲಾಭ','Sold':'ಮಾರಾಟ','Spent':'ಖರ್ಚು','Add to khata':'ಖಾತೆಗೆ ಸೇರಿಸಿ','Skip':'ಬಿಟ್ಟುಬಿಡಿ','Get started':'ಪ್ರಾರಂಭಿಸಿ','Next':'ಮುಂದೆ','Back':'ಹಿಂದೆ','Close':'ಮುಚ್ಚಿ','Restore':'ಮರುಪಡೆಯಿರಿ','Back up now':'ಈಗ ಬ್ಯಾಕಪ್ ಮಾಡಿ','Find schemes you qualify for':'ನಿಮಗೆ ಅರ್ಹ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ','Age':'ವಯಸ್ಸು','Gender':'ಲಿಂಗ','Woman':'ಮಹಿಳೆ','Man':'ಪುರುಷ','Any':'ಯಾವುದೇ','Village':'ಹಳ್ಳಿ','Town / city':'ಪಟ್ಟಣ','Street vendor':'ಬೀದಿ ವ್ಯಾಪಾರಿ','Shop owner':'ಅಂಗಡಿ ಮಾಲೀಕ','Artisan':'ಕುಶಲಕರ್ಮಿ','Farmer':'ರೈತ','Labourer':'ಕೂಲಿ','Homemaker':'ಗೃಹಿಣಿ','Student':'ವಿದ್ಯಾರ್ಥಿ','Other':'ಇತರೆ','Likely':'ಸಾಧ್ಯತೆ','Check':'ಪರಿಶೀಲಿಸಿ','Documents':'ದಾಖಲೆಗಳು','Apply at':'ಎಲ್ಲಿ ಅರ್ಜಿ','All':'ಎಲ್ಲಾ','Entries':'ದಾಖಲೆಗಳು','Insights':'ಸಲಹೆಗಳು','How to use Bolo':'ಬೋಲೋ ಬಳಸುವುದು ಹೇಗೆ','Speak or type a sale':'ಮಾತನಾಡಿ ಅಥವಾ ಮಾರಾಟ ಬರೆಯಿರಿ'});
const ml = core({'Khata':'കണക്ക്','Schemes':'പദ്ധതികൾ','Impact':'സ്വാധീനം','Voice language':'ഭാഷ','Today':'ഇന്ന്','Sales':'വിൽപ്പന','Expenses':'ചെലവ്','Profit':'ലാഭം','Profit today':'ഇന്നത്തെ ലാഭം','Sold':'വിറ്റു','Spent':'ചെലവ്','Add to khata':'കണക്കിൽ ചേർക്കുക','Skip':'ഒഴിവാക്കുക','Get started':'തുടങ്ങുക','Next':'അടുത്തത്','Back':'തിരികെ','Close':'അടയ്ക്കുക','Restore':'വീണ്ടെടുക്കുക','Back up now':'ഇപ്പോൾ ബാക്കപ്പ് ചെയ്യുക','Find schemes you qualify for':'നിങ്ങൾക്ക് അർഹമായ പദ്ധതികൾ കണ്ടെത്തുക','Age':'പ്രായം','Gender':'ലിംഗം','Woman':'സ്ത്രീ','Man':'പുരുഷൻ','Any':'ഏതും','Village':'ഗ്രാമം','Town / city':'നഗരം','Street vendor':'തെരുവ് കച്ചവടക്കാരൻ','Shop owner':'കടയുടമ','Artisan':'കരകൗശലക്കാരൻ','Farmer':'കർഷകൻ','Labourer':'തൊഴിലാളി','Homemaker':'വീട്ടമ്മ','Student':'വിദ്യാർത്ഥി','Other':'മറ്റുള്ളവ','Likely':'സാധ്യത','Check':'പരിശോധിക്കുക','Documents':'രേഖകൾ','Apply at':'എവിടെ അപേക്ഷിക്കണം','All':'എല്ലാം','Entries':'രേഖപ്പെടുത്തലുകൾ','Insights':'നിർദ്ദേശങ്ങൾ','How to use Bolo':'ബോലോ എങ്ങനെ ഉപയോഗിക്കാം','Speak or type a sale':'സംസാരിക്കുക അല്ലെങ്കിൽ വിൽപ്പന എഴുതുക'});
const pa = core({'Khata':'ਖਾਤਾ','Schemes':'ਯੋਜਨਾਵਾਂ','Impact':'ਪ੍ਰਭਾਵ','Voice language':'ਭਾਸ਼ਾ','Today':'ਅੱਜ','Sales':'ਵਿਕਰੀ','Expenses':'ਖਰਚ','Profit':'ਮੁਨਾਫ਼ਾ','Profit today':'ਅੱਜ ਦਾ ਮੁਨਾਫ਼ਾ','Sold':'ਵੇਚਿਆ','Spent':'ਖਰਚ','Add to khata':'ਖਾਤੇ ਵਿੱਚ ਜੋੜੋ','Skip':'ਛੱਡੋ','Get started':'ਸ਼ੁਰੂ ਕਰੋ','Next':'ਅੱਗੇ','Back':'ਪਿੱਛੇ','Close':'ਬੰਦ ਕਰੋ','Restore':'ਵਾਪਸ ਲਓ','Back up now':'ਹੁਣ ਬੈਕਅੱਪ ਲਓ','Find schemes you qualify for':'ਤੁਹਾਡੇ ਲਈ ਯੋਜਨਾਵਾਂ ਲੱਭੋ','Age':'ਉਮਰ','Gender':'ਲਿੰਗ','Woman':'ਔਰਤ','Man':'ਆਦਮੀ','Any':'ਕੋਈ ਵੀ','Village':'ਪਿੰਡ','Town / city':'ਸ਼ਹਿਰ','Street vendor':'ਰੇਹੜੀ ਵਾਲਾ','Shop owner':'ਦੁਕਾਨਦਾਰ','Artisan':'ਕਾਰੀਗਰ','Farmer':'ਕਿਸਾਨ','Labourer':'ਮਜ਼ਦੂਰ','Homemaker':'ਘਰੇਲੂ ਔਰਤ','Student':'ਵਿਦਿਆਰਥੀ','Other':'ਹੋਰ','Likely':'ਸੰਭਵ','Check':'ਜਾਂਚੋ','Documents':'ਦਸਤਾਵੇਜ਼','Apply at':'ਕਿੱਥੇ ਅਰਜ਼ੀ ਦੇਣੀ','All':'ਸਾਰੇ','Entries':'ਐਂਟਰੀਆਂ','Insights':'ਸੁਝਾਅ','How to use Bolo':'ਬੋਲੋ ਕਿਵੇਂ ਵਰਤੀਏ','Speak or type a sale':'ਬੋਲੋ ਜਾਂ ਵਿਕਰੀ ਲਿਖੋ'});

const D = { hi, mr, gu, bn, ta, te, kn, ml, pa };
const OPTIONAL = ['placeholder', 'aria-label', 'title'];
let code = 'en', pats = [];
function esc(s) { return s.replace(/[.*+?^$()|[\]\\]/g, '\\$&'); }
function compile() {
  pats = [];
  const d = D[code]; if (!d) return;
  Object.keys(d).forEach(k => {
    if (k.indexOf('{0}') < 0) return;
    const parts = k.split(/\{\d+\}/), idx = (k.match(/\{\d+\}/g) || []).map(x => +x.slice(1, -1));
    pats.push({ lit: parts.join('').length, re: new RegExp('^' + parts.map(esc).join('(.+?)') + '$'), idx, v: d[k] });
  });
  pats.sort((a, b) => b.lit - a.lit);
}
function tr(s) {
  if (code === 'en' || !s) return s;
  const d = D[code]; if (!d) return s;
  if (Object.prototype.hasOwnProperty.call(d, s)) return d[s];
  for (const p of pats) {
    const m = s.match(p.re);
    if (m) return p.v.replace(/\{(\d+)\}/g, (_, n) => { const j = p.idx.indexOf(+n); return j >= 0 ? m[j + 1] : ''; });
  }
  return s;
}
function node(n) {
  if (n.__o === undefined || (n.__t !== undefined && n.nodeValue !== n.__t)) n.__o = n.nodeValue;
  const raw = n.__o, t = raw.trim();
  if (!t) return;
  const out = raw.replace(t, tr(t));
  if (out !== n.nodeValue) n.nodeValue = out;
  n.__t = n.nodeValue;
}
function attrs(el) {
  OPTIONAL.forEach(a => {
    if (!el.hasAttribute(a)) return;
    const k = '__o_' + a, v = el.getAttribute(a);
    if (el[k] === undefined || (el[k + 't'] !== undefined && v !== el[k + 't'])) el[k] = v;
    const out = tr(el[k]);
    if (out !== v) el.setAttribute(a, out);
    el[k + 't'] = out;
  });
}
function apply(root) {
  root = root || document.body;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  let n; const nodes = [];
  while ((n = w.nextNode())) { const p = n.parentNode && n.parentNode.tagName; if (p !== 'SCRIPT' && p !== 'STYLE' && !(n.parentNode.closest && n.parentNode.closest('[data-notr]'))) nodes.push(n); }
  nodes.forEach(node);
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(attrs);
}
let mo = null, queued = false;
function watch() {
  if (mo) return;
  mo = new MutationObserver(() => {
    if (queued || code === 'en') return; queued = true;
    Promise.resolve().then(() => { queued = false; mo.disconnect(); apply(); mo.observe(document.body, cfg); });
  });
  const cfg = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: OPTIONAL };
  mo.observe(document.body, cfg);
}
function set(l) {
  code = (l || 'en').split('-')[0]; if (!D[code]) code = 'en';
  document.documentElement.lang = code; compile();
  if (mo) mo.disconnect(); mo = null; apply(); watch();
}
return { set, tr, apply, get code() { return code; }, has: c => !!D[c], full: c => c === 'hi' || c === 'en' };
})();
