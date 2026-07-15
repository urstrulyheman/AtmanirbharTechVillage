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

const serviceCatalogue = [
  { icon:"◉", title:"जन्म प्रमाण पत्र", category:"प्रमाण पत्र", time:"7 दिन", fee:"₹20", department:"पंचायत सचिवालय", eligibility:"ग्राम पंचायत क्षेत्र में जन्म", docs:["अस्पताल जन्म पर्ची","माता-पिता पहचान पत्र","पता प्रमाण"] },
  { icon:"⌂", title:"निवास प्रमाण पत्र", category:"प्रमाण पत्र", time:"5 दिन", fee:"₹15", department:"राजस्व विभाग", eligibility:"गाँव में 3 वर्ष से निवास", docs:["पहचान पत्र","राशन कार्ड","स्व-घोषणा पत्र"] },
  { icon:"♡", title:"वृद्धावस्था पेंशन", category:"कल्याण", time:"21 दिन", fee:"निःशुल्क", department:"समाज कल्याण विभाग", eligibility:"60 वर्ष या अधिक आयु", docs:["आयु प्रमाण","आय प्रमाण पत्र","बैंक पासबुक"] },
  { icon:"▤", title:"प्रधानमंत्री आवास योजना", category:"आवास", time:"30 दिन", fee:"निःशुल्क", department:"ग्राम विकास विभाग", eligibility:"पक्का मकान न रखने वाला परिवार", docs:["पहचान पत्र","परिवार रजिस्टर","बैंक विवरण"] },
  { icon:"♨", title:"किसान पंजीकरण", category:"कृषि", time:"3 दिन", fee:"निःशुल्क", department:"कृषि विभाग", eligibility:"कृषि भूमि या बटाई प्रमाण", docs:["पहचान पत्र","खतौनी","बैंक पासबुक"] },
  { icon:"▣", title:"छात्रवृत्ति आवेदन", category:"शिक्षा", time:"15 दिन", fee:"निःशुल्क", department:"शिक्षा विभाग", eligibility:"मान्यता प्राप्त विद्यालय का छात्र", docs:["छात्र पहचान","आय प्रमाण","अंकपत्र"] },
  { icon:"💧", title:"नया जल कनेक्शन", category:"जल", time:"10 दिन", fee:"₹250", department:"जल निगम", eligibility:"ग्राम पंचायत का आवासीय भवन", docs:["निवास प्रमाण","भवन दस्तावेज","फोटो"] },
  { icon:"₹", title:"व्यवसाय लाइसेंस", category:"व्यवसाय", time:"12 दिन", fee:"₹500", department:"पंचायत उद्योग प्रकोष्ठ", eligibility:"ग्राम सीमा में व्यावसायिक इकाई", docs:["पहचान पत्र","स्थान प्रमाण","व्यवसाय विवरण"] },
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
  const [serviceHubOpen, setServiceHubOpen] = useState(false);
  const [serviceMode, setServiceMode] = useState<"catalogue" | "tracking">("catalogue");
  const [serviceSearch, setServiceSearch] = useState("");
  const [selectedService, setSelectedService] = useState<(typeof serviceCatalogue)[number] | null>(null);
  const [applicationStep, setApplicationStep] = useState(0);
  const [panchayatOpen, setPanchayatOpen] = useState(false);
  const [commandSection, setCommandSection] = useState("अवलोकन");
  const [grievanceOpen, setGrievanceOpen] = useState(false);
  const [grievanceStep, setGrievanceStep] = useState(0);
  const [grievanceCategory, setGrievanceCategory] = useState("");
  const [grievanceText, setGrievanceText] = useState("");
  const [locationAdded, setLocationAdded] = useState(false);
  const [agricultureOpen, setAgricultureOpen] = useState(false);
  const [farmTab, setFarmTab] = useState("डैशबोर्ड");
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [jobsOpen, setJobsOpen] = useState(false);
  const [jobFilter, setJobFilter] = useState("सभी अवसर");
  const [marketOpen, setMarketOpen] = useState(false);
  const [marketCategory, setMarketCategory] = useState("सभी उत्पाद");
  const [cartCount, setCartCount] = useState(0);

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

  const filteredServices = serviceCatalogue.filter((service) => service.title.includes(serviceSearch) || service.category.includes(serviceSearch));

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
        <div className="serviceGrid">{services.map((s, index) => <button key={s[0]} className="serviceCard" onClick={() => index === 0 ? setServiceHubOpen(true) : index === 1 ? setJobsOpen(true) : index === 3 ? setMarketOpen(true) : index === 4 ? setAgricultureOpen(true) : index === 5 ? setGrievanceOpen(true) : index === 6 ? setPanchayatOpen(true) : notify(`${s[0]} सेवा खोली गई`)}><span className={`serviceIcon ${s[4]}`}>{s[3]}</span><div><h3>{s[0]}</h3><p>{s[1]}</p><small>{s[2]}</small></div><i>→</i></button>)}</div>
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

      {agricultureOpen && <div className="farmOverlay" role="dialog" aria-modal="true" aria-label="स्मार्ट कृषि डैशबोर्ड"><div className="farmDashboard"><aside><button className="hubClose" onClick={()=>setAgricultureOpen(false)}>×</button><div className="farmBrand"><span>🌾</span><div><b>स्मार्ट कृषि</b><small>किसान डिजिटल साथी</small></div></div><div className="farmerMini"><span>RP</span><div><b>राम प्रसाद</b><small>किसान ID: UP-48219</small></div></div>{["डैशबोर्ड","मेरे खेत","फसल सलाह","मंडी भाव","उपकरण किराया","मृदा रिपोर्ट","बीमा"].map((t,i)=><button className={farmTab===t?"active":""} key={t} onClick={()=>setFarmTab(t)}><span>{["⌂","▧","✦","₹","⚙","◉","✓"][i]}</span>{t}</button>)}</aside><main><header><div><span className="kicker">नमस्ते, राम प्रसाद जी</span><h2>आज आपके खेत का हाल</h2><p>देवपुर · 4.2 एकड़ · गेहूँ और सरसों</p></div><button onClick={()=>notify("कृषि विशेषज्ञ से कॉल अनुरोध भेजा गया")}>☎ विशेषज्ञ से बात करें</button></header><div className="weatherStrip"><div><span>☀</span><strong>29°C</strong><small>आज · साफ़ मौसम</small></div>{[["गुरु","🌦","27°"],["शुक्र","☁","26°"],["शनि","🌧","24°"],["रवि","☀","28°"]].map(w=><div key={w[0]}><b>{w[0]}</b><span>{w[1]}</span><small>{w[2]}</small></div>)}<p><b>वर्षा संभावना 65%</b>अगले 48 घंटों में 18mm वर्षा संभव</p></div><div className="farmKpis">{[["फसल स्वास्थ्य","86","अच्छा","green"],["मृदा स्वास्थ्य","72","मध्यम","amber"],["सिंचाई","अगले 2 दिन","निर्धारित","blue"],["बीमा स्थिति","सक्रिय","PMFBY 2026","purple"]].map(k=><article key={k[0]}><small>{k[0]}</small><strong>{k[1]}</strong><em className={k[3]}>{k[2]}</em></article>)}</div><div className="farmMainGrid"><section className="fieldMap"><div className="farmPanelHead"><div><b>मेरे खेत</b><small>GIS फसल स्थिति</small></div><button>पूरा नक्शा →</button></div><div className="plotMap"><div className="plot wheat"><b>खेत A</b><small>गेहूँ · 2.5 एकड़</small><em>स्वस्थ 89%</em></div><div className="plot mustard"><b>खेत B</b><small>सरसों · 1.7 एकड़</small><em>सिंचाई आवश्यक</em></div><span className="canal">जल नहर</span></div></section><section className="advisoryPanel"><div className="farmPanelHead"><div><b>✦ आज की सलाह</b><small>Gram Mitra कृषि AI</small></div></div><article className="pest"><span>!</span><p><b>पीला रतुआ जोखिम: मध्यम</b>अगले 3 दिनों में गेहूँ की पत्तियों की जाँच करें।</p></article><article><span>💧</span><p><b>सिंचाई स्थगित करें</b>संभावित वर्षा के कारण 48 घंटे प्रतीक्षा करें।</p></article><article><span>🌱</span><p><b>यूरिया की अगली खुराक</b>24 जुलाई को 45 किग्रा/एकड़ की सलाह।</p></article></section></div><div className="farmBottom"><section className="mandiPanel"><div className="farmPanelHead"><div><b>आज के मंडी भाव</b><small>वाराणसी मंडी · 10:30 बजे</small></div><button>सभी भाव →</button></div>{[["गेहूँ","₹2,425","+1.8%"],["सरसों","₹5,640","+0.6%"],["धान","₹2,280","−0.4%"]].map(m=><article key={m[0]}><b>{m[0]}</b><strong>{m[1]}<small>/क्विंटल</small></strong><em>{m[2]}</em></article>)}</section><section className="equipmentPanel"><div className="farmPanelHead"><div><b>कृषि यंत्र किराए पर</b><small>आपके पास उपलब्ध</small></div></div><div>{[["🚜","ट्रैक्टर","₹850/घंटा"],["⚙","सीड ड्रिल","₹450/एकड़"],["◉","कृषि ड्रोन","₹600/एकड़"]].map(e=><button className={selectedEquipment===e[1]?"selected":""} key={e[1]} onClick={()=>setSelectedEquipment(e[1])}><span>{e[0]}</span><b>{e[1]}</b><small>{e[2]}</small></button>)}</div><button className="bookEquipment" disabled={!selectedEquipment} onClick={()=>{notify(`${selectedEquipment} बुकिंग अनुरोध भेजा गया`);setSelectedEquipment("")}}>बुकिंग अनुरोध भेजें →</button></section></div></main></div></div>}

      {grievanceOpen && <div className="grievanceOverlay" role="dialog" aria-modal="true" aria-label="शिकायत प्रबंधन"><div className="grievanceModal"><button className="authClose" onClick={()=>{setGrievanceOpen(false);setGrievanceStep(0)}} aria-label="बंद करें">×</button><header><div className="grievanceLogo">!</div><div><b>जन शिकायत केंद्र</b><small>सरल · पारदर्शी · समयबद्ध</small></div><button onClick={()=>setGrievanceStep(3)}>मेरी शिकायतें</button></header>
        <div className="grievanceProgress">{["श्रेणी","विवरण","समीक्षा"].map((s,i)=><div key={s} className={grievanceStep>=i&&grievanceStep<3?"done":""}><span>{grievanceStep>i?"✓":i+1}</span><small>{s}</small></div>)}</div>
        {grievanceStep===0&&<section className="grievanceContent"><span className="kicker">नई शिकायत</span><h2>समस्या किससे संबंधित है?</h2><p>सही श्रेणी चुनने से शिकायत उचित अधिकारी तक जल्दी पहुँचेगी।</p><div className="grievanceCategories">{[["सड़क","⌁"],["पानी","💧"],["बिजली","ϟ"],["स्वास्थ्य","+"],["विद्यालय","▣"],["राशन","▤"],["पेंशन","♡"],["आवास","⌂"],["कृषि","♨"],["स्वच्छता","♻"],["सुरक्षा","!"],["भ्रष्टाचार","⚖"]].map(c=><button key={c[0]} className={grievanceCategory===c[0]?"selected":""} onClick={()=>setGrievanceCategory(c[0])}><span>{c[1]}</span>{c[0]}{grievanceCategory===c[0]&&<i>✓</i>}</button>)}</div><button className="grievanceNext" disabled={!grievanceCategory} onClick={()=>setGrievanceStep(1)}>आगे बढ़ें <span>→</span></button></section>}
        {grievanceStep===1&&<section className="grievanceContent"><button className="authBack" onClick={()=>setGrievanceStep(0)}>← श्रेणी बदलें</button><span className="kicker">{grievanceCategory} संबंधी शिकायत</span><h2>समस्या के बारे में बताएँ</h2><p>स्थान, समय और समस्या का स्पष्ट विवरण देने से कार्रवाई जल्दी होगी।</p><label>शिकायत का विवरण<textarea value={grievanceText} onChange={(e)=>setGrievanceText(e.target.value.slice(0,500))} placeholder="उदाहरण: वार्ड 4 की मुख्य सड़क पर पिछले दो सप्ताह से…"/><small>{grievanceText.length}/500</small></label><div className="evidenceGrid"><button onClick={()=>notify("फोटो जोड़ने का विकल्प खोला गया")}><span>▧</span><b>फोटो जोड़ें</b><small>अधिकतम 3 फोटो</small></button><button className={locationAdded?"added":""} onClick={()=>setLocationAdded(true)}><span>{locationAdded?"✓":"⌖"}</span><b>{locationAdded?"स्थान जोड़ा गया":"स्थान जोड़ें"}</b><small>{locationAdded?"वार्ड 4, देवपुर":"GPS या नक्शे से"}</small></button></div><label className="urgentCheck"><input type="checkbox"/> यह समस्या जान-माल या सार्वजनिक सुरक्षा के लिए तत्काल खतरा है</label><button className="grievanceNext" disabled={grievanceText.trim().length<20} onClick={()=>setGrievanceStep(2)}>समीक्षा करें <span>→</span></button></section>}
        {grievanceStep===2&&<section className="grievanceContent reviewComplaint"><button className="authBack" onClick={()=>setGrievanceStep(1)}>← विवरण सुधारें</button><span className="kicker">जमा करने से पहले</span><h2>अपनी शिकायत की समीक्षा करें</h2><div className="complaintReview"><div><small>श्रेणी</small><b>{grievanceCategory}</b></div><div><small>स्थान</small><b>{locationAdded?"वार्ड 4, देवपुर":"स्थान नहीं जोड़ा"}</b></div><div className="wide"><small>विवरण</small><p>{grievanceText}</p></div><div><small>जिम्मेदार विभाग</small><b>{grievanceCategory==="पानी"?"जल निगम":grievanceCategory==="सड़क"?"लोक निर्माण विभाग":"पंचायत सेवा प्रकोष्ठ"}</b></div><div><small>अपेक्षित समाधान</small><b>7 कार्य दिवस</b></div></div><label className="urgentCheck"><input type="checkbox" defaultChecked/> जानकारी सही है और अधिकारी से संपर्क की सहमति है।</label><button className="grievanceNext" onClick={()=>setGrievanceStep(4)}>शिकायत जमा करें <span>→</span></button></section>}
        {grievanceStep===4&&<section className="grievanceContent complaintSuccess"><div className="successCheck">✓</div><span className="kicker">शिकायत सफलतापूर्वक दर्ज</span><h2>हमने आपकी शिकायत प्राप्त कर ली है</h2><p>स्थिति में बदलाव होने पर SMS और ऐप सूचना मिलेगी।</p><div className="complaintNumber"><small>शिकायत संख्या</small><b>GRV-2026-004821</b><button onClick={()=>notify("शिकायत संख्या कॉपी की गई")}>▣ कॉपी</button></div><div className="assignment"><span>SK</span><div><small>जिम्मेदार अधिकारी</small><b>संजय कुमार · पंचायत सचिव</b><em>अपेक्षित समाधान: 22 जुलाई 2026</em></div></div><button className="grievanceNext" onClick={()=>setGrievanceStep(3)}>शिकायत ट्रैक करें →</button></section>}
        {grievanceStep===3&&<section className="grievanceContent trackingView"><button className="authBack" onClick={()=>setGrievanceStep(0)}>＋ नई शिकायत</button><span className="kicker">स्थिति ट्रैकिंग</span><h2>मेरी शिकायतें</h2><div className="trackingCard"><header><div><small>GRV-2026-004821</small><b>{grievanceCategory||"जल आपूर्ति"} शिकायत</b></div><em>प्रगति में</em></header><div className="trackingTimeline">{[["जमा की गई","15 जुलाई · 10:42","done"],["अधिकारी को सौंपी","15 जुलाई · 11:08","done"],["स्थल निरीक्षण","17 जुलाई तक","current"],["समाधान","22 जुलाई तक",""]].map(t=><div className={t[2]} key={t[0]}><span>{t[2]==="done"?"✓":t[2]==="current"?"◷":"○"}</span><p><b>{t[0]}</b><small>{t[1]}</small></p></div>)}</div><footer><span>समाधान में शेष <b>7 दिन</b></span><button onClick={()=>notify("अधिकारी को संदेश विकल्प खोला गया")}>अधिकारी से संपर्क</button></footer></div>{[["GRV-2026-003914","सड़क पर गड्ढा","Resolved","8 जुलाई"],["GRV-2026-003207","स्ट्रीट लाइट बंद","Assigned","2 जुलाई"]].map(c=><button className="pastComplaint" key={c[0]}><span>✓</span><div><small>{c[0]}</small><b>{c[1]}</b></div><em>{c[2]}</em><i>{c[3]} →</i></button>)}</section>}
      </div></div>}

      {panchayatOpen && <div className="commandOverlay" role="dialog" aria-modal="true" aria-label="पंचायत कमांड सेंटर"><div className="commandCenter">
        <aside className="commandNav"><button className="hubClose" onClick={()=>setPanchayatOpen(false)} aria-label="बंद करें">×</button><div className="officialBadge"><div className="brandMark"><span>अ</span></div><div><b>पंचायत कमांड सेंटर</b><small>देवपुर · वाराणसी</small></div></div><div className="officialUser"><span>SK</span><div><b>सुनीता कुमारी</b><small>ग्राम प्रधान · सत्यापित</small></div></div>{["अवलोकन","नागरिक अनुरोध","विकास परियोजनाएँ","बजट एवं निधि","शिकायतें","ग्राम सभा","रिपोर्ट"].map((item,i)=><button key={item} className={commandSection===item?"active":""} onClick={()=>setCommandSection(item)}><span>{["⌂","◫","⚒","₹","!","▣","▤"][i]}</span>{item}{i===1&&<em>24</em>}{i===4&&<em>7</em>}</button>)}<div className="commandSync">● डेटा लाइव है<small>अंतिम सिंक: अभी</small></div></aside>
        <div className="commandWorkspace"><header className="commandHeader"><div><span className="kicker">{commandSection}</span><h2>नमस्ते, सुनीता जी</h2><p>बुधवार, 15 जुलाई 2026 · देवपुर ग्राम पंचायत</p></div><div><button onClick={()=>notify("नई सार्वजनिक सूचना तैयार की जा रही है")}>＋ नई सूचना</button><button aria-label="अलर्ट">🔔 <i>5</i></button></div></header>
          <div className="priorityAlert"><span>!</span><div><b>3 विषयों पर आज कार्रवाई आवश्यक है</b><small>2 परियोजनाएँ विलंबित · 7 शिकायतें समय-सीमा के करीब · जल स्तर चेतावनी</small></div><button onClick={()=>notify("प्राथमिकता कार्रवाई सूची खोली गई")}>समीक्षा करें →</button></div>
          <div className="commandKpis">{[["लंबित अनुरोध","24","−8 आज","requests"],["बजट उपयोग","72%","₹2.1 Cr शेष","budget"],["खुली शिकायतें","38","84% समाधान","grievance"],["सक्रिय परियोजनाएँ","14","3 विलंबित","projects"],["योजना कवरेज","86%","+4.2%","scheme"],["ग्राम स्कोर","82","↑ 6 अंक","score"]].map(k=><article key={k[0]}><span className={k[3]}>{k[3]==="budget"?"₹":k[3]==="grievance"?"!":k[3]==="projects"?"⚒":k[3]==="scheme"?"◎":k[3]==="score"?"↗":"◫"}</span><div><small>{k[0]}</small><strong>{k[1]}</strong><em>{k[2]}</em></div></article>)}</div>
          <div className="commandGrid"><section className="budgetPanel"><div className="panelHead"><div><b>बजट उपयोग</b><small>वित्तीय वर्ष 2026–27</small></div><button onClick={()=>notify("बजट विवरण खोला गया")}>विवरण →</button></div><div className="budgetBody"><div className="donut"><span>72<small>%</small></span></div><div className="budgetLegend">{[["ग्रामीण विकास",84,"#2f7d4c"],["जल एवं स्वच्छता",68,"#df9336"],["शिक्षा",74,"#4e7fa0"],["स्वास्थ्य",61,"#b95752"]].map(b=><div key={b[0]}><span><i style={{background:b[2]}}/>{b[0]}<b>{b[1]}%</b></span><em><i style={{width:`${b[1]}%`,background:b[2]}}/></em></div>)}</div></div><footer><span>कुल आवंटन <b>₹7.4 करोड़</b></span><span>व्यय <b>₹5.3 करोड़</b></span><span>शेष <b>₹2.1 करोड़</b></span></footer></section>
            <section className="aiAdmin"><div className="panelHead"><div><b>✦ Gram Mitra AI अंतर्दृष्टि</b><small>प्राथमिकता के अनुसार</small></div><em>लाइव</em></div>{[["जल स्तर में 12% गिरावट","वार्ड 4 में वैकल्पिक आपूर्ति योजना सक्रिय करें।","high"],["27 परिवार आवास सहायता के पात्र","सत्यापन अभियान से कवरेज 4% बढ़ सकता है।","medium"],["विद्यालय उपस्थिति में कमी","वार्ड 4 में अभिभावक संपर्क की सलाह।","info"]].map(a=><div className={`adminInsight ${a[2]}`} key={a[0]}><span>{a[2]==="high"?"!":a[2]==="medium"?"◎":"↘"}</span><p><b>{a[0]}</b>{a[1]}</p><button>→</button></div>)}</section>
          </div>
          <div className="commandGrid bottom"><section className="projectPanel"><div className="panelHead"><div><b>विकास परियोजनाएँ</b><small>प्रगति और समय-सीमा</small></div><button onClick={()=>notify("सभी परियोजनाएँ खोली गईं")}>सभी देखें →</button></div>{[["मुख्य सड़क उन्नयन","वार्ड 2","68","समय पर","₹18.4L"],["जल टंकी निर्माण","वार्ड 4","45","विलंबित","₹32.0L"],["विद्यालय सौर संयंत्र","वार्ड 1","92","समय पर","₹12.8L"]].map(p=><article key={p[0]}><div><b>{p[0]}</b><small>{p[1]} · {p[4]}</small></div><span><i style={{width:`${p[2]}%`}}/></span><strong>{p[2]}%</strong><em className={p[3]==="विलंबित"?"late":""}>{p[3]}</em></article>)}</section><section className="requestPanel"><div className="panelHead"><div><b>हाल के नागरिक अनुरोध</b><small>24 लंबित</small></div><button>कतार देखें →</button></div>{[["निवास प्रमाण पत्र","सीमा देवी","12 मिनट","new"],["वृद्धावस्था पेंशन","राम प्रसाद","36 मिनट","review"],["जल कनेक्शन","नाज़िया बेगम","1 घंटा","urgent"]].map(r=><article key={r[0]}><span>{r[1].charAt(0)}</span><div><b>{r[0]}</b><small>{r[1]} · {r[2]} पहले</small></div><em className={r[3]}>{r[3]==="new"?"नया":r[3]==="review"?"समीक्षा":"जरूरी"}</em></article>)}</section></div>
        </div>
      </div></div>}

      {serviceHubOpen && <div className="serviceHubOverlay" role="dialog" aria-modal="true" aria-label="डिजिटल सेवा केंद्र"><div className="serviceHub">
        <aside className="serviceSidebar"><button className="hubClose" onClick={()=>{setServiceHubOpen(false);setSelectedService(null);setApplicationStep(0)}} aria-label="बंद करें">×</button><div className="hubBrand"><span>▣</span><div><b>डिजिटल सेवा केंद्र</b><small>देवपुर ग्राम पंचायत</small></div></div><button className={serviceMode==="catalogue"?"active":""} onClick={()=>{setServiceMode("catalogue");setSelectedService(null)}}>▦ सभी सेवाएँ <span>16</span></button><button className={serviceMode==="tracking"?"active":""} onClick={()=>{setServiceMode("tracking");setSelectedService(null)}}>◫ मेरे आवेदन <span>3</span></button><div className="sidebarHelp"><b>सहायता चाहिए?</b><p>नज़दीकी कॉमन सर्विस सेंटर आपका आवेदन पूरा कर सकता है।</p><button onClick={()=>notify("सहायता अनुरोध भेजा गया")}>सहायता माँगें</button></div></aside>
        <div className="serviceWorkspace">
          {!selectedService && serviceMode==="catalogue" && <><div className="workspaceHead"><div><span className="kicker">नागरिक सेवा सूची</span><h2>आपको किस सेवा की आवश्यकता है?</h2><p>पात्रता, दस्तावेज और शुल्क की जानकारी एक ही स्थान पर।</p></div><div className="serviceSearch"><span>⌕</span><input value={serviceSearch} onChange={(e)=>setServiceSearch(e.target.value)} placeholder="सेवा खोजें…" /></div></div><div className="catalogueGrid">{filteredServices.map(s=><button key={s.title} onClick={()=>setSelectedService(s)}><span className="catalogueIcon">{s.icon}</span><div><h3>{s.title}</h3><small>{s.department}</small><p><em>◷ {s.time}</em><em>{s.fee}</em></p></div><i>→</i></button>)}</div>{filteredServices.length===0&&<div className="emptyState"><span>⌕</span><h3>कोई सेवा नहीं मिली</h3><p>दूसरा नाम खोजकर प्रयास करें।</p></div>}</>}
          {!selectedService && serviceMode==="tracking" && <><div className="workspaceHead"><div><span className="kicker">आवेदन ट्रैकिंग</span><h2>मेरे आवेदन</h2><p>वर्तमान स्थिति और अगला कदम देखें।</p></div><button className="newApplication" onClick={()=>setServiceMode("catalogue")}>＋ नया आवेदन</button></div><div className="applicationSummary"><div><strong>3</strong><span>कुल आवेदन</span></div><div><strong>1</strong><span>प्रक्रिया में</span></div><div><strong>1</strong><span>स्वीकृत</span></div><div><strong>1</strong><span>दस्तावेज अपेक्षित</span></div></div><div className="applicationList">{[["AGR-2026-1842","किसान पंजीकरण","प्रक्रिया में","18 जुलाई","progress"],["RES-2026-1064","निवास प्रमाण पत्र","स्वीकृत","12 जुलाई","approved"],["SCH-2026-0921","छात्रवृत्ति आवेदन","दस्तावेज अपेक्षित","22 जुलाई","pending"]].map(a=><article key={a[0]}><div className={`applicationStatus ${a[4]}`}>{a[4]==="approved"?"✓":a[4]==="pending"?"!":"◷"}</div><div><small>{a[0]}</small><h3>{a[1]}</h3><p>अपेक्षित अपडेट: {a[3]}</p></div><span className={a[4]}>{a[2]}</span><button onClick={()=>notify(`${a[0]} की समयरेखा खोली गई`)}>विवरण →</button></article>)}</div></>}
          {selectedService && applicationStep===0 && <div className="serviceDetail"><button className="authBack" onClick={()=>setSelectedService(null)}>← सभी सेवाएँ</button><div className="detailTitle"><span>{selectedService.icon}</span><div><small>{selectedService.category}</small><h2>{selectedService.title}</h2><p>{selectedService.department}</p></div></div><div className="detailFacts"><div><small>प्रसंस्करण समय</small><b>{selectedService.time}</b></div><div><small>आवेदन शुल्क</small><b>{selectedService.fee}</b></div><div><small>सेवा माध्यम</small><b>ऑनलाइन / CSC</b></div></div><section><h3>पात्रता</h3><p>✓ {selectedService.eligibility}</p></section><section><h3>आवश्यक दस्तावेज</h3><div className="documentList">{selectedService.docs.map((d,i)=><span key={d}><i>{i+1}</i>{d}<em>आवश्यक</em></span>)}</div></section><div className="detailNotice">ⓘ आवेदन से पहले दस्तावेजों की स्पष्ट फोटो तैयार रखें। अधूरा आवेदन बाद में पूरा किया जा सकता है।</div><button className="startApplication" onClick={()=>setApplicationStep(1)}>आवेदन शुरू करें <span>→</span></button></div>}
          {selectedService && applicationStep===1 && <div className="applicationForm"><button className="authBack" onClick={()=>setApplicationStep(0)}>← सेवा विवरण</button><div className="formProgress"><span className="done">1<small>जानकारी</small></span><i/><span>2<small>दस्तावेज</small></span><i/><span>3<small>समीक्षा</small></span></div><h2>{selectedService.title} आवेदन</h2><p>प्रोफ़ाइल से मिली जानकारी जाँचें और शेष विवरण भरें।</p><div className="profileFilled">✓ नागरिक प्रोफ़ाइल से जानकारी सुरक्षित रूप से भरी गई</div><div className="formGrid"><label>आवेदक का नाम<input defaultValue="सीमा देवी" /></label><label>मोबाइल नंबर<input defaultValue="98765 43210" /></label><label>ग्राम<select defaultValue="देवपुर"><option>देवपुर</option></select></label><label>वार्ड<select defaultValue="वार्ड 4"><option>वार्ड 4</option></select></label><label className="full">आवेदन का उद्देश्य<textarea placeholder="संक्षेप में कारण बताएँ…" /></label></div><label className="consentCheck"><input type="checkbox" defaultChecked/> दी गई जानकारी सही है और विभागीय सत्यापन के लिए मेरी सहमति है।</label><div className="formActions"><button onClick={()=>notify("ड्राफ्ट सहेजा गया")}>ड्राफ्ट सहेजें</button><button onClick={()=>setApplicationStep(2)}>आगे बढ़ें →</button></div></div>}
          {selectedService && applicationStep===2 && <div className="submissionSuccess"><div className="successCheck">✓</div><span className="kicker">ड्राफ्ट तैयार</span><h2>पहला चरण पूरा हुआ</h2><p>आपकी जानकारी सुरक्षित है। अगले चरण में आवश्यक दस्तावेज अपलोड किए जाएँगे।</p><div className="applicationNumber"><small>ड्राफ्ट संख्या</small><b>AG-2026-2048</b></div><button className="startApplication" onClick={()=>{setApplicationStep(0);setSelectedService(null);setServiceMode("tracking");notify("आवेदन सूची में जोड़ा गया")}}>मेरे आवेदन देखें →</button></div>}
        </div>
      </div></div>}

      <div className="accessibility"><button aria-label="बड़ा अक्षर" className={largeText?"selected":""} onClick={()=>setLargeText(!largeText)}>A+</button><button aria-label="हाई कॉन्ट्रास्ट" className={highContrast?"selected":""} onClick={()=>setHighContrast(!highContrast)}>◐</button><button aria-label="आवाज़ मार्गदर्शन" onClick={()=>notify("आवाज़ मार्गदर्शन चालू है")}>🔊</button></div>
      <button className="aiFab" onClick={()=>setAiOpen(!aiOpen)}><span>✦</span><div><b>Gram Mitra</b><small>AI ग्राम साथी</small></div></button>
      {aiOpen && <aside className="aiChat"><div className="chatHead"><span>✦</span><div><b>Gram Mitra AI</b><small>● आपकी भाषा में मदद के लिए तैयार</small></div><button onClick={()=>setAiOpen(false)}>×</button></div><div className="chatBody"><p className="bot">नमस्ते! मैं आपकी योजना, खेती, नौकरी, स्वास्थ्य और शिकायत से जुड़ी मदद कर सकता हूँ।</p><b>आप क्या जानना चाहते हैं?</b><div className="suggestions"><button onClick={()=>notify("योजना पात्रता जाँच शुरू")}>मेरे लिए कौन सी योजना है?</button><button onClick={()=>notify("आज का मंडी भाव खोला")}>आज का मंडी भाव</button><button onClick={()=>notify("शिकायत स्थिति खोजी जा रही है")}>शिकायत की स्थिति</button></div></div><div className="chatInput"><button aria-label="आवाज़ से बोलें">🎙</button><input placeholder="अपना सवाल लिखें…"/><button onClick={()=>notify("संदेश भेजा गया")}>➤</button></div></aside>}
      <nav className="mobileNav"><a className="active" href="#home"><span>⌂</span>होम</a><a href="#services"><span>▦</span>सेवाएँ</a><a href="#village"><span>◎</span>गाँव</a><a href="#governance"><span>!</span>शिकायत</a><button onClick={()=>notify("प्रोफ़ाइल खोली गई")}><span>●</span>प्रोफ़ाइल</button></nav>
      {marketOpen && <MarketHub category={marketCategory} setCategory={setMarketCategory} cart={cartCount} add={()=>{setCartCount(cartCount+1);notify("उत्पाद कार्ट में जोड़ा गया")}} close={()=>setMarketOpen(false)}/>} 
      {jobsOpen && <JobsHub filter={jobFilter} setFilter={setJobFilter} close={()=>setJobsOpen(false)} notify={notify}/>} 
      {toast && <div className="toast">✓ {toast}</div>}
    </main>
  );
}

function MarketHub({category,setCategory,cart,add,close}:{category:string;setCategory:(v:string)=>void;cart:number;add:()=>void;close:()=>void}){
  const products=[["🌾","देवपुर जैविक गेहूँ","₹48 / किग्रा","किसान उत्पादक समूह","4.8","अन्न"],["🍯","शुद्ध सरसों शहद","₹320 / 500g","सखी महिला समूह","4.9","प्रसंस्कृत"],["🏺","हस्तनिर्मित मिट्टी कुल्हड़","₹240 / 12","देवपुर कुम्हार संघ","4.7","हस्तशिल्प"],["🥭","आम का घरेलू अचार","₹180 / 500g","उन्नति SHG","4.9","प्रसंस्कृत"],["🧺","बाँस की टोकरी","₹450","गंगा हस्तकला समूह","4.6","हस्तशिल्प"],["🥛","देशी गाय का घी","₹780 / लीटर","देवपुर डेयरी","4.8","डेयरी"]];
  return <div className="marketOverlay" role="dialog" aria-modal="true"><div className="marketHub"><button className="authClose" onClick={close}>×</button><header><div className="marketLogo">◈</div><div><b>मेरा गाँव बाज़ार</b><small>Made in My Village · सीधे उत्पादक से</small></div><div className="marketSearch">⌕ <input placeholder="स्थानीय उत्पाद खोजें…"/></div><button className="cartButton">🛒 कार्ट <span>{cart}</span></button></header><section className="marketHero"><div><span>MADE IN MY VILLAGE</span><h2>स्थानीय खरीदें, गाँव को समृद्ध बनाएँ</h2><p>हर खरीद सीधे गाँव के किसान, कारीगर और महिला समूह की आय बढ़ाती है।</p><button>अपना उत्पाद बेचें →</button></div><div className="marketImpact"><strong>486</strong><span>स्थानीय विक्रेता</span><strong>₹18.6L</strong><span>इस माह की बिक्री</span></div></section><nav>{["सभी उत्पाद","अन्न","डेयरी","प्रसंस्कृत","हस्तशिल्प","जैविक","स्थानीय सेवाएँ"].map(c=><button className={category===c?"active":""} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</nav><main><div className="marketTitle"><div><span className="kicker">देवपुर और आसपास</span><h2>लोकप्रिय स्थानीय उत्पाद</h2></div><select><option>लोकप्रियता के अनुसार</option></select></div><div className="productGrid">{products.filter(p=>category==="सभी उत्पाद"||p[5]===category).map(p=><article key={p[1]}><div className="productImage"><span>{p[0]}</span><em>ग्राम प्रमाणित</em><button>♡</button></div><div className="productInfo"><small>✓ {p[3]}</small><h3>{p[1]}</h3><p><b>★ {p[4]}</b> · 120+ समीक्षाएँ</p><div><strong>{p[2]}</strong><button onClick={add}>＋ कार्ट</button></div><footer><span>📍 देवपुर</span><span>आज डिलीवरी</span></footer></div></article>)}</div><section className="bulkBanner"><span>▦</span><div><b>थोक खरीद या संस्थागत ऑर्डर?</b><p>विद्यालय, होटल, FPO और सरकारी संस्थाओं के लिए विशेष दरें।</p></div><button>थोक अनुरोध भेजें →</button></section></main></div></div>
}

function JobsHub({filter,setFilter,close,notify}:{filter:string;setFilter:(value:string)=>void;close:()=>void;notify:(message:string)=>void}){
  const jobs=[["सौर तकनीशियन","सूर्योदय ऊर्जा समिति","₹15,000–18,000 / माह","92%","☀"],["डेटा एंट्री सहायक","डिजिटल सेवा केंद्र","₹12,500 / माह","88%","⌨"],["मनरेगा पर्यवेक्षक","ग्राम पंचायत देवपुर","₹420 / दिन","84%","▤"],["सिलाई प्रशिक्षक","सखी स्वयं सहायता समूह","₹9,000 / माह","81%","✂"]];
  return <div className="jobsOverlay" role="dialog" aria-modal="true"><div className="jobsHub"><button className="authClose" onClick={close}>×</button><header><div className="jobLogo">⚒</div><div><b>ग्राम रोज़गार एवं कौशल केंद्र</b><small>स्थानीय काम · बेहतर कौशल · सुरक्षित भविष्य</small></div><button>मेरी प्रोफ़ाइल · 78%</button></header><section className="jobHero"><div><span className="kicker">आपके लिए चुने गए अवसर</span><h2>घर के पास काम, कौशल के अनुसार</h2><p>आपकी प्रोफ़ाइल से मेल खाते 24 अवसर उपलब्ध हैं।</p></div><div className="matchScore"><span>86%</span><small>प्रोफ़ाइल मिलान</small></div></section><div className="jobFilters">{["सभी अवसर","स्थानीय नौकरी","दैनिक मज़दूरी","सरकारी कार्य","महिला केंद्रित","रिमोट कार्य"].map(f=><button className={filter===f?"active":""} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div><main><section className="jobList"><div className="jobSearch">⌕ <input placeholder="पद, कौशल या संस्था खोजें…"/><select><option>5 किमी के भीतर</option></select></div>{jobs.map(j=><article key={j[0]}><span>{j[4]}</span><div><h3>{j[0]}</h3><p>{j[1]} · देवपुर</p><strong>{j[2]}</strong></div><aside><b>{j[3]}<small>मिलान</small></b><button onClick={()=>notify(`${j[0]} के लिए आवेदन भेजा गया`)}>आवेदन करें</button></aside></article>)}</section><aside className="skillSidebar"><div className="skillProfile"><div className="skillRing"><span>78%</span></div><h3>आपकी कौशल प्रोफ़ाइल</h3><p>2 विवरण जोड़कर बेहतर मिलान पाएँ।</p><div className="skillTags"><span>कंप्यूटर</span><span>हिंदी टाइपिंग</span><span>बेसिक इलेक्ट्रिकल</span></div><button>प्रोफ़ाइल पूरी करें →</button></div><div className="trainingCard"><span>✦ AI सुझाव</span><h3>सौर तकनीशियन प्रशिक्षण</h3><p>15-दिन का निःशुल्क पाठ्यक्रम पूरा करने पर 92% नौकरी मिलान।</p><button onClick={()=>notify("प्रशिक्षण में नामांकन हुआ")}>नामांकन करें</button></div></aside></main></div></div>
}
