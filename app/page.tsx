"use client";

import { useMemo, useState } from "react";

const metrics = [
  ["12,480", "कुल जनसंख्या", "+2.4%", "👥"],
  ["2,846", "पंजीकृत परिवार", "94%", "⌂"],
  ["3,218", "किसान", "+128", "🌾"],
  ["486", "स्थानीय व्यवसाय", "+36", "🏪"],
  ["1,204", "रोज़गार सृजित", "+12%", "🧰"],
  ["24", "सक्रिय योजनाएँ", "8 नई", "◎"],
  ["38", "खुली शिकायतें", "−18%", "◫"],
  ["67", "पूर्ण परियोजनाएँ", "9 इस वर्ष", "✓"],
];

const services = [
  ["योजना के लिए आवेदन", "पात्रता जाँचें और आवेदन करें", "सरकारी योजनाएँ", "▣", "blue"],
  ["स्थानीय नौकरी खोजें", "आपके कौशल से मेल खाते अवसर", "रोज़गार केंद्र", "⌕", "amber"],
  ["डॉक्टर बुक करें", "टेलीमेडिसिन व स्वास्थ्य शिविर", "स्वास्थ्य सेवाएँ", "+", "red"],
  ["अपना उत्पाद बेचें", "गाँव के बाजार से जुड़ें", "स्थानीय बाज़ार", "◈", "purple"],
  ["कृषि यंत्र किराए पर", "ट्रैक्टर, ड्रोन और उपकरण", "स्मार्ट कृषि", "⚙", "green"],
  ["शिकायत दर्ज करें", "फोटो के साथ समस्या बताएँ", "जन शिकायत", "!", "orange"],
  ["पंचायत बजट देखें", "हर रुपये का पारदर्शी हिसाब", "सुशासन", "₹", "teal"],
  ["आपातकालीन सहायता", "एम्बुलेंस, पुलिस और अग्निशमन", "तुरंत सहायता", "☎", "crimson"],
];

const pillars = [
  ["कृषि", "88", "🌾"], ["रोज़गार", "72", "🧰"], ["जल सुरक्षा", "64", "💧"],
  ["स्वच्छ ऊर्जा", "81", "☀"], ["स्वास्थ्य", "76", "+"], ["शिक्षा", "84", "▤"],
  ["डिजिटल पहुँच", "79", "⌁"], ["महिला सशक्तिकरण", "86", "●"], ["स्थानीय उद्योग", "68", "⚒"],
  ["स्वच्छता", "91", "♻"], ["सुशासन", "83", "⚖"], ["सामाजिक कल्याण", "77", "♡"],
];

const updates = [
  ["मौसम चेतावनी", "अगले 48 घंटों में मध्यम वर्षा की संभावना", "अभी", "weather"],
  ["ग्राम सभा", "18 जुलाई, सुबह 11 बजे — पंचायत भवन", "2 घंटे पहले", "meeting"],
  ["स्वास्थ्य शिविर", "निःशुल्क नेत्र जाँच शिविर — 20 जुलाई", "आज", "health"],
  ["नई नौकरियाँ", "सौर तकनीशियन के 12 पद उपलब्ध", "आज", "job"],
  ["मंडी भाव", "गेहूँ ₹2,425 / क्विंटल — 1.8% वृद्धि", "कल", "mandi"],
];

export default function Home() {
  const [language, setLanguage] = useState("हिंदी");
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [layer, setLayer] = useState("परियोजनाएँ");
  const [toast, setToast] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [authStep, setAuthStep] = useState<"choice" | "login" | "register" | "otp" | "success">("choice");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("नागरिक");
  const [authError, setAuthError] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return services.filter((s) => s.join(" ").toLowerCase().includes(query.toLowerCase())).slice(0, 4);
  }, [query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  }

  function openAuth(step: "choice" | "login" | "register" = "choice") {
    setAuthStep(step); setAuthError(""); setAuthOpen(true);
  }

  function sendOtp() {
    if (!/^\d{10}$/.test(phone)) { setAuthError("कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।"); return; }
    if (authStep === "register" && fullName.trim().length < 3) { setAuthError("कृपया अपना पूरा नाम दर्ज करें।"); return; }
    setAuthError(""); setAuthStep("otp");
  }

  function verifyOtp() {
    if (otp !== "123456") { setAuthError("OTP सही नहीं है। डेमो के लिए 123456 दर्ज करें।"); return; }
    setAuthError(""); setAuthStep("success");
  }

  return (
    <main className={`${highContrast ? "contrast" : ""} ${largeText ? "largeText" : ""}`}>
      <a className="skip" href="#content">मुख्य सामग्री पर जाएँ</a>
      <div className="utility"><span>भारत सरकार के डिजिटल ग्राम मिशन की एक पहल</span><span>☁ 29°C · देवपुर</span><span className="network">● नेटवर्क अच्छा है</span></div>
      <header>
        <div className="brand">
          <div className="brandMark"><span>अ</span></div>
          <div><strong>आत्मनिर्भर ग्राम</strong><small>ATMANIRBHAR GRAM</small></div>
        </div>
        <nav aria-label="मुख्य नेविगेशन">
          <a className="active" href="#home">होम</a><a href="#village">ग्राम डैशबोर्ड</a><a href="#services">सेवाएँ</a><a href="#agriculture">कृषि</a><a href="#jobs">रोज़गार</a><a href="#market">बाज़ार</a><a href="#governance">सुशासन</a>
        </nav>
        <div className="headerActions">
          <button className="iconBtn" aria-label="खोज" onClick={() => setSearchOpen(!searchOpen)}>⌕</button>
          <select aria-label="भाषा चुनें" value={language} onChange={(e) => {setLanguage(e.target.value); notify(`${e.target.value} भाषा चुनी गई`);}}><option>हिंदी</option><option>English</option><option>বাংলা</option><option>मराठी</option><option>ਪੰਜਾਬੀ</option></select>
          <button className="login" onClick={() => openAuth()}>लॉगिन / पंजीकरण</button>
        </div>
      </header>
      {authOpen && <div className="authOverlay" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <div className="authModal">
          <button className="authClose" aria-label="बंद करें" onClick={() => setAuthOpen(false)}>×</button>
          <div className="authBrand"><div className="brandMark"><span>अ</span></div><div><b>आत्मनिर्भर ग्राम</b><small>सुरक्षित नागरिक प्रवेश</small></div></div>
          {authStep === "choice" && <div className="authContent"><span className="kicker">आपका डिजिटल ग्राम खाता</span><h2 id="auth-title">नमस्ते! कैसे आगे बढ़ना चाहेंगे?</h2><p>मोबाइल OTP से सुरक्षित रूप से लॉगिन करें या नया नागरिक खाता बनाएँ।</p><button className="authPrimary" onClick={() => setAuthStep("login")}><span>↗</span><div><b>मेरे पास खाता है</b><small>मोबाइल नंबर से लॉगिन करें</small></div><i>→</i></button><button className="authChoice" onClick={() => setAuthStep("register")}><span>＋</span><div><b>नया नागरिक पंजीकरण</b><small>अपना ग्राम डिजिटल प्रोफ़ाइल बनाएँ</small></div><i>→</i></button><div className="authTrust"><span>✓ OTP सुरक्षित</span><span>✓ आपकी सहमति आवश्यक</span><span>✓ डेटा गोपनीय</span></div></div>}
          {(authStep === "login" || authStep === "register") && <div className="authContent"><button className="authBack" onClick={() => {setAuthStep("choice");setAuthError("");}}>← वापस</button><span className="kicker">{authStep === "login" ? "नागरिक लॉगिन" : "नया पंजीकरण"}</span><h2 id="auth-title">{authStep === "login" ? "अपने खाते में प्रवेश करें" : "अपना ग्राम प्रोफ़ाइल बनाएँ"}</h2><p>{authStep === "login" ? "पंजीकृत मोबाइल नंबर पर OTP भेजा जाएगा।" : "शुरू करने के लिए अपनी मूल जानकारी दें।"}</p>{authStep === "register" && <><label>पूरा नाम<input value={fullName} onChange={(e)=>setFullName(e.target.value)} placeholder="जैसे: सीमा देवी" autoComplete="name" /></label><label>भूमिका<select value={role} onChange={(e)=>setRole(e.target.value)}><option>नागरिक</option><option>किसान</option><option>उद्यमी</option><option>स्वयं सहायता समूह</option><option>शिक्षक</option><option>स्वास्थ्य कार्यकर्ता</option><option>पंचायत अधिकारी</option></select></label></>}<label>मोबाइल नंबर<div className="phoneField"><span>+91</span><input value={phone} onChange={(e)=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))} inputMode="numeric" placeholder="10 अंकों का नंबर" autoComplete="tel" /></div></label>{authError && <div className="authError">! {authError}</div>}<button className="authSubmit" onClick={sendOtp}>OTP भेजें <span>→</span></button><small className="consent">आगे बढ़कर आप उपयोग की शर्तों और गोपनीयता नीति से सहमत होते हैं।</small></div>}
          {authStep === "otp" && <div className="authContent otpContent"><button className="authBack" onClick={() => {setAuthStep(fullName ? "register" : "login");setAuthError("");}}>← नंबर बदलें</button><div className="otpIcon">✉</div><h2 id="auth-title">OTP सत्यापन</h2><p>+91 {phone.slice(0,2)}••••{phone.slice(-4)} पर भेजा गया 6 अंकों का कोड दर्ज करें।</p><label>वन-टाइम पासवर्ड<input className="otpInput" value={otp} onChange={(e)=>setOtp(e.target.value.replace(/\D/g,"").slice(0,6))} inputMode="numeric" placeholder="• • • • • •" autoFocus /></label><small className="demoOtp">डेमो OTP: <b>123456</b></small>{authError && <div className="authError">! {authError}</div>}<button className="authSubmit" onClick={verifyOtp}>सत्यापित करें <span>→</span></button><button className="resend" onClick={()=>notify("नया OTP भेज दिया गया")}>OTP दोबारा भेजें</button></div>}
          {authStep === "success" && <div className="authContent successContent"><div className="successCheck">✓</div><span className="kicker">सत्यापन सफल</span><h2 id="auth-title">स्वागत है{fullName ? `, ${fullName}` : ""}!</h2><p>आपका {role} खाता सुरक्षित रूप से सत्यापित हो गया है। अब आप ग्राम सेवाओं का उपयोग कर सकते हैं।</p><div className="profilePreview"><span>{fullName ? fullName.charAt(0) : "न"}</span><div><b>{fullName || "नागरिक उपयोगकर्ता"}</b><small>{role} · देवपुर ग्राम पंचायत</small></div><em>सत्यापित</em></div><button className="authSubmit" onClick={()=>{setAuthOpen(false);notify("नागरिक डैशबोर्ड में आपका स्वागत है")}}>डैशबोर्ड खोलें <span>→</span></button></div>}
          <div className="authHelp">सहायता चाहिए? <b>1800-123-GRAM</b></div>
        </div>
      </div>}
      {searchOpen && <div className="searchPanel"><div className="searchBox"><span>⌕</span><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="सेवा, योजना, नौकरी या जानकारी खोजें…" /><button onClick={() => {setSearchOpen(false); setQuery("");}}>×</button></div>{query && <div className="searchResults">{results.length ? results.map((r) => <button key={r[0]} onClick={() => notify(`${r[0]} खोला गया`)}><span>{r[3]}</span><div><b>{r[0]}</b><small>{r[1]}</small></div><i>→</i></button>) : <p>कोई मिलती सेवा नहीं मिली। Gram Mitra से पूछें।</p>}</div>}</div>}

      <section id="home" className="hero">
        <div className="heroPattern" />
        <div className="heroCopy">
          <div className="eyebrow">● आपका डिजिटल ग्राम साथी</div>
          <h1>आत्मनिर्भर ग्राम,<br/><em>समृद्ध भारत</em></h1>
          <p>कृषि, रोज़गार, शिक्षा, स्वास्थ्य, ऊर्जा और सुशासन — आपके गाँव की सभी सेवाएँ एक भरोसेमंद डिजिटल मंच पर।</p>
          <div className="heroButtons"><button className="primary" onClick={() => document.getElementById("village")?.scrollIntoView({behavior:"smooth"})}>अपने गाँव को जानें <span>→</span></button><button className="secondary" onClick={() => openAuth("register")}>नागरिक बनें</button></div>
          <div className="trust"><span>✓ सुरक्षित और गोपनीय</span><span>✓ 12 भाषाओं में</span><span>✓ ऑफलाइन भी उपलब्ध</span></div>
        </div>
        <div className="villageScene" aria-label="आधुनिक आत्मनिर्भर गाँव का दृश्य">
          <div className="sun">☀</div><div className="cloud c1">☁</div><div className="cloud c2">☁</div>
          <div className="hill h1"/><div className="hill h2"/><div className="fields"><i/><i/><i/><i/></div>
          <div className="building school"><b>विद्यालय</b><span>▦</span></div><div className="building health"><b>स्वास्थ्य केंद्र</b><span>+</span></div><div className="building panchayat"><b>ई-पंचायत</b><span>⌂</span></div>
          <div className="solar s1">▦ ▦</div><div className="solar s2">▦ ▦</div><div className="tree t1">♣</div><div className="tree t2">♣</div><div className="tree t3">♣</div>
          <div className="sceneCard"><span>ग्राम विकास स्कोर</span><strong>82<small>/100</small></strong><div><i style={{width:"82%"}}/></div><em>↑ 6 अंक इस वर्ष</em></div>
        </div>
      </section>

      <section id="content" className="noticeBar"><b>महत्वपूर्ण सूचना</b><div className="ticker"><span>प्रधानमंत्री आवास योजना की अंतिम तिथि 31 जुलाई</span><span>•</span><span>ग्राम सभा बैठक 18 जुलाई को</span><span>•</span><span>किसान सम्मान निधि सत्यापन जारी</span></div><button onClick={() => notify("सभी सूचनाएँ खोली गईं")}>सभी देखें →</button></section>

      <section id="village" className="section metricsSection">
        <div className="sectionHead"><div><span className="kicker">देवपुर ग्राम पंचायत · वाराणसी, उत्तर प्रदेश</span><h2>आज आपका गाँव कहाँ खड़ा है</h2><p>प्रमाणित ग्राम रिकॉर्ड · अंतिम अपडेट आज, 10:30 बजे</p></div><button className="outline" onClick={() => notify("विस्तृत ग्राम रिपोर्ट खोली गई")}>विस्तृत रिपोर्ट <span>↗</span></button></div>
        <div className="metricsGrid">{metrics.map((m, i) => <article key={m[1]} className="metric"><div className={`metricIcon c${i}`}>{m[3]}</div><div><strong>{m[0]}</strong><span>{m[1]}</span></div><small>{m[2]}</small></article>)}</div>
        <div className="scoreStrip"><div className="scoreRing"><span>82</span><small>/100</small></div><div className="scoreIntro"><span className="kicker light">ग्राम आत्मनिर्भरता सूचकांक</span><h3>देवपुर तेज़ी से आगे बढ़ रहा है</h3><p>पिछले वर्ष की तुलना में <b>6 अंकों की वृद्धि</b></p></div><div className="scoreBars">{[["स्वच्छता",91],["कृषि",88],["महिला भागीदारी",86],["शिक्षा",84]].map(x=><div key={x[0]}><span>{x[0]} <b>{x[1]}</b></span><i><em style={{width:`${x[1]}%`}}/></i></div>)}</div><button onClick={() => notify("10 विकास संकेतकों का विश्लेषण खोला गया")}>पूरा विश्लेषण देखें →</button></div>
      </section>

      <section id="services" className="section alt">
        <div className="sectionHead centered"><div><span className="kicker">एक क्लिक में ग्राम सेवाएँ</span><h2>आज आप क्या करना चाहते हैं?</h2><p>सरकारी दफ्तरों की कतार नहीं — सेवाएँ अब आपके फोन पर</p></div></div>
        <div className="serviceGrid">{services.map((s) => <button key={s[0]} className="serviceCard" onClick={() => notify(`${s[0]} सेवा खोली गई`)}><span className={`serviceIcon ${s[4]}`}>{s[3]}</span><div><h3>{s[0]}</h3><p>{s[1]}</p><small>{s[2]}</small></div><i>→</i></button>)}</div>
        <div className="helpline"><span>🎙</span><div><b>पढ़ने या टाइप करने में मदद चाहिए?</b><small>Gram Mitra AI से अपनी भाषा में बोलकर पूछें</small></div><button onClick={() => setAiOpen(true)}>अभी बोलें</button></div>
      </section>

      <section id="agriculture" className="section pillarsSection">
        <div className="sectionHead"><div><span className="kicker">समग्र ग्राम विकास</span><h2>आत्मनिर्भरता के 12 स्तंभ</h2><p>हर क्षेत्र की प्रगति, एक स्पष्ट नज़र में</p></div><button className="outline" onClick={() => notify("सभी विकास संकेतक खोले गए")}>सभी संकेतक देखें →</button></div>
        <div className="pillarGrid">{pillars.map((p) => <article key={p[0]}><div className="pillarTop"><span>{p[2]}</span><strong>{p[1]}<small>/100</small></strong></div><h3>{p[0]}</h3><div className="progress"><i style={{width:`${p[1]}%`}}/></div><small>{Number(p[1]) >= 85 ? "उत्कृष्ट प्रगति" : Number(p[1]) >= 75 ? "अच्छी प्रगति" : "ध्यान आवश्यक"}</small></article>)}</div>
      </section>

      <section className="mapSection" id="governance">
        <div className="mapCopy"><span className="kicker light">लाइव ग्राम विकास मानचित्र</span><h2>अपने गाँव को नक्शे पर जानें</h2><p>स्कूल, स्वास्थ्य केंद्र, जल स्रोत, सड़कें और विकास परियोजनाएँ — हर सुविधा और काम की स्थिति पारदर्शी रूप से देखें।</p><div className="mapStats"><div><strong>14</strong><span>सक्रिय परियोजनाएँ</span></div><div><strong>₹2.8 Cr</strong><span>कुल निवेश</span></div><div><strong>86%</strong><span>समय पर कार्य</span></div></div><button className="primary lightButton" onClick={() => notify("पूर्ण GIS मानचित्र खोला गया")}>पूरा नक्शा खोलें <span>→</span></button></div>
        <div className="mapCard"><div className="layerTabs">{["परियोजनाएँ","जल स्रोत","स्वास्थ्य","शिक्षा"].map(l=><button key={l} className={layer===l?"on":""} onClick={()=>setLayer(l)}>{l}</button>)}</div><div className="mapCanvas"><div className="road r1"/><div className="road r2"/><div className="river"/><span className="ward w1">वार्ड 1</span><span className="ward w2">वार्ड 2</span><span className="ward w3">वार्ड 3</span><span className="ward w4">वार्ड 4</span><button className="pin p1" aria-label="जल टंकी">💧</button><button className="pin p2" aria-label="विद्यालय">▤</button><button className="pin p3" aria-label="स्वास्थ्य केंद्र">+</button><button className="pin p4" aria-label="सड़क परियोजना">⚒</button><div className="mapPopup"><b>मुख्य सड़क उन्नयन</b><span>कार्य प्रगति: 68%</span><i><em style={{width:"68%"}}/></i><small>समय पर · ₹18.4 लाख</small></div></div><div className="legend"><span><i className="done"/>पूर्ण</span><span><i className="progressing"/>प्रगति में</span><span><i className="delayed"/>विलंबित</span><b>अभी दिख रहा: {layer}</b></div></div>
      </section>

      <section className="section updatesSection">
        <div className="updates"><div className="sectionHead compact"><div><span className="kicker">ताज़ा जानकारी</span><h2>आपके गाँव में अभी</h2></div><button className="textBtn">सभी अपडेट →</button></div>{updates.map((u)=><button className="updateRow" key={u[0]} onClick={()=>notify(u[0])}><span className={u[3]}>{u[3]==="weather"?"☁":u[3]==="meeting"?"▣":u[3]==="health"?"+":u[3]==="job"?"⚒":"₹"}</span><div><b>{u[0]}</b><p>{u[1]}</p></div><small>{u[2]}</small><i>›</i></button>)}</div>
        <div className="aiInsight"><div className="aiHead"><span>✦</span><div><b>Gram Mitra AI</b><small>आज के ग्राम संकेत</small></div><em>लाइव</em></div><h3>आपके गाँव के लिए 3 महत्वपूर्ण बातें</h3><div className="insight"><span className="warn">!</span><p><b>जल स्तर पर ध्यान दें</b>वार्ड 4 में भूजल स्तर 12% कम हुआ है।</p></div><div className="insight"><span className="good">✓</span><p><b>27 परिवार योजना के पात्र</b>आवास सहायता के लिए आवेदन पूरा करें।</p></div><div className="insight"><span className="info">↗</span><p><b>सौर ऊर्जा में सुधार</b>इस माह उत्पादन 8% बढ़ा है।</p></div><button onClick={()=>setAiOpen(true)}>Gram Mitra से बात करें <span>→</span></button></div>
      </section>

      <footer><div className="footerBrand"><div className="brandMark"><span>अ</span></div><div><strong>आत्मनिर्भर ग्राम</strong><p>हर ग्राम डिजिटल, समृद्ध और जवाबदेह।<br/>गाँव का विकास, गाँव के लोगों के साथ।</p></div></div><div><b>महत्वपूर्ण लिंक</b><a>ग्राम प्रोफ़ाइल</a><a>सरकारी योजनाएँ</a><a>पंचायत बजट</a><a>शिकायत स्थिति</a></div><div><b>सहायता</b><a>हेल्प सेंटर</a><a>वीडियो गाइड</a><a>सुगम्यता</a><a>गोपनीयता</a></div><div className="contact"><b>ग्राम सहायता</b><strong>1800-123-GRAM</strong><span>टोल-फ्री · सुबह 8 से रात 8</span><button onClick={()=>notify("व्हाट्सऐप सहायता खोली गई")}>☏ WhatsApp सहायता</button></div><small className="copyright">© 2026 आत्मनिर्भर ग्राम · डिजिटल ग्राम मिशन</small></footer>

      <div className="accessibility"><button aria-label="बड़ा अक्षर" className={largeText?"selected":""} onClick={()=>setLargeText(!largeText)}>A+</button><button aria-label="हाई कॉन्ट्रास्ट" className={highContrast?"selected":""} onClick={()=>setHighContrast(!highContrast)}>◐</button><button aria-label="आवाज़ मार्गदर्शन" onClick={()=>notify("आवाज़ मार्गदर्शन चालू है")}>🔊</button></div>
      <button className="aiFab" onClick={()=>setAiOpen(!aiOpen)}><span>✦</span><div><b>Gram Mitra</b><small>AI ग्राम साथी</small></div></button>
      {aiOpen && <aside className="aiChat"><div className="chatHead"><span>✦</span><div><b>Gram Mitra AI</b><small>● आपकी भाषा में मदद के लिए तैयार</small></div><button onClick={()=>setAiOpen(false)}>×</button></div><div className="chatBody"><p className="bot">नमस्ते! मैं आपकी योजना, खेती, नौकरी, स्वास्थ्य और शिकायत से जुड़ी मदद कर सकता हूँ।</p><b>आप क्या जानना चाहते हैं?</b><div className="suggestions"><button onClick={()=>notify("योजना पात्रता जाँच शुरू")}>मेरे लिए कौन सी योजना है?</button><button onClick={()=>notify("आज का मंडी भाव खोला")}>आज का मंडी भाव</button><button onClick={()=>notify("शिकायत स्थिति खोजी जा रही है")}>शिकायत की स्थिति</button></div></div><div className="chatInput"><button aria-label="आवाज़ से बोलें">🎙</button><input placeholder="अपना सवाल लिखें…"/><button onClick={()=>notify("संदेश भेजा गया")}>➤</button></div></aside>}
      <nav className="mobileNav"><a className="active" href="#home"><span>⌂</span>होम</a><a href="#services"><span>▦</span>सेवाएँ</a><a href="#village"><span>◎</span>गाँव</a><a href="#governance"><span>!</span>शिकायत</a><button onClick={()=>notify("प्रोफ़ाइल खोली गई")}><span>●</span>प्रोफ़ाइल</button></nav>
      {toast && <div className="toast">✓ {toast}</div>}
    </main>
  );
}
