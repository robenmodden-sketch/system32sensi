/* SYSTEM32 PRO: login com ativacao por aparelho + catalogo extra + gerador por aparelhos parecidos */
(function(){
var H=["319252da028bcb25da35fdb62853c5c33a3fc40fb1411ae0ce0278a650ce74df", "93ad619781eb88dd141690c05b108faeb4a8eeddcf07da5948d55ed5114ff3ef", "5e1644a86641cf50414bc70bf2830e6b39da38a1e6f63dcbc8c9a4eab7a8d99b", "5950af971c60eb3aa31c5032c5a54e557b33acf76db72cfff23ac20f8424f029", "643f33e9a960a0a47a518f70cc9e0004b5d697ecc6eba7aebba1a63cf3db8e85", "6f07f59f82d0d195490ffe87b7eeacda606ad4db4a0663b2ca5bc0dd4d1911b4", "bdf8851ebf6ff9f220064e8a0cfecf612ba623b109540a110f39b698479d287e", "eeeac589368607ff586a37509f9ff26b28066f351d19387abce8617cec5921ef", "893e337b6cf6659b9cddefaf5d2535a6c40b4698ee6e94fad6f4a0fa75527af1", "c0d0caddfafbfeafdc0244832684cda5113f0e5c924faa957115e9fa2b97c830", "f2ce557d96de37fe3244359affdbfae9c9f0718fd9f82e3ca699c0949a1072d1", "6293bfbc24c2718e9f323524f0b1f1a880246a954685bcad237976d65cf2e486", "6adf78ea92fd3316addd7f6783999e8813482eb26351f3a8cba7e314d78adb50", "0e04506d508dafadd97b427d860b785bc5c7c9306f32cf2185b2841a7eaf4fb2", "02a57e90fc8cd6b35f9204e6f600254225ca00b9ba6aed18f623209f65586c0a", "6ee449c13c39ed71e89065b6592051989c8ad4e9943ad3a8dc6a359864fbe9d9", "77abf632f11746073df02f8d7f2e82f9820189df57c4b027f494fbc4acaf706e", "149974ae8565f09da8135a93038829c5c2b9f9f33cac25085bc3f51fc4bb5161", "8b21eb4906fff004115fed4641f79230df227033eaa55fe9ab1a91d13a62aad8", "d3109b9c65249780a673a801c56bc53b8b838bee8daadc8b13543ef494115fd9", "515767957868be16ab611211fdbc8f6c8fa259b40115f30d2761bb95e39c825e", "4cdb304a5e1f88d9179567ebc09fc812387ca73d449d4b42308b692f291f7760", "f445c2e9a4e40d629be333c65be5f831a54f970326bc85cf3bf33a1e05b221c2", "5134fc4f0a6c78bae945df158451416e4fb5ce431d025db7efc478e0666fe30f", "34d248824f1b81c78ce9bea2b97a6bb971b04be590ea83f38cdea2fba310f8af", "0b0556d93a17b0a3865bd247cf2284dedcd3ed68e28fcdf32338af9147f8a0a1", "e3c8c0705eb90f325d88459790b3231b29acff8d851477c067c4817098a419ad", "6e3a01489e11943b427c91f7c364971e40ffd799da25f8bdf81b2b28266795e1", "97607120462684221659a5d11690e09cf1868af6537d54dbf884a39f431a4e5a", "e2080f8ec31bf6ff52a2c2a85fafd8173647055354c148fb6e6573a64d69a74b"];
var $=function(i){return document.getElementById(i)};
var pend=null;try{pend=sessionStorage.getItem("s32-dc");sessionStorage.setItem("s32-dc","1")}catch(e){}
var css=document.createElement("style");css.textContent='body:not(.ok) .top,body:not(.ok) main,body:not(.ok) footer,body:not(.ok) .fab,body:not(.ok) #sb,body:not(.ok) #cbar{display:none!important}#gate{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;background:#06030cd9;overflow:auto}.gb{width:min(380px,100%);background:var(--panel);border:1px solid var(--accent);border-radius:12px;padding:24px 20px;box-shadow:0 0 60px color-mix(in srgb,var(--accent) 35%,transparent);display:flex;flex-direction:column;gap:10px;text-align:center}.gb .logo{font-size:30px}.gs{margin:0 0 6px;color:var(--muted);font-size:12px}#gate input,#gate textarea{background:var(--bg);border:1px solid var(--line);color:var(--text);border-radius:6px;padding:12px;font:inherit;font-size:16px;width:100%}#gate .btn{display:block;text-decoration:none;text-align:center}#gate p{margin:0;font-size:13px;color:var(--muted)}.gid{font-family:Orbitron,sans-serif;letter-spacing:2px;font-size:17px;background:var(--panel2);border:1px dashed var(--accent);padding:10px;border-radius:6px;user-select:all;color:#fff}.ge{color:var(--pk)!important;min-height:1.2em}';document.head.appendChild(css);

/* ===== catalogo extra: [marca, nivel, Hz, RAM, "modelos"] ===== */
var G=[
["Samsung",1,60,1,"J1,J1 Ace,J2,J2 Core,J3,J3 Pro,Core Prime,Grand Prime,On5,E5"],
["Samsung",1,60,2,"A2 Core,A10e,J4+,J6+,J7,J7 Duo,J7 Pro,J7 Metal,Grand Prime Plus,E7,M01 Core,M01s,M04,F02s,F06"],
["Samsung",1,60,3,"A6,A6+,A8 2018,A20e,A12 Nacho,F12,F41,M02,F13,M14 5G"],
["Samsung",2,60,4,"A7 2018,A8+,A40,A41,A60,A22 5G,A32 5G,M22,M30,M30s,M20,M40,M42 5G,F22,F23"],
["Samsung",2,90,4,"A07,A07 5G,A17 4G,F14,F15,M15,M15 5G,M16"],
["Samsung",2,90,6,"A15 5G,A06 5G,F34,M35,F55,M55,A25"],
["Samsung",3,60,6,"A9 2018,A42 5G,A51 5G,A71 5G,A81,A91,M62,F62,S6,S6 Edge,S7,S7 Edge,Note 5,Note 7 FE"],
["Samsung",3,90,8,"A52 5G,A82 5G,A72 5G,F54,Note 10 Lite,S20 FE 5G"],
["Samsung",4,120,8,"S21 5G,Note 20 5G,Z Flip,Z Flip 5G,Z Fold 2,Z Flip 7 FE"],
["Samsung",5,120,12,"S25 Edge,S25 FE 5G,Z Fold 5G"],
["Xiaomi",1,60,2,"Mi A1,Mi A2 Lite,Mi Play"],["Xiaomi",2,60,4,"Mi A2,Mi 8 Lite,Mi 8 SE,Mi 9 SE,Mi Max 3,Mi 5,Mi 4"],
["Xiaomi",3,60,6,"Mi 6,Mi Note 10 Lite,Mi 9 Lite,Mi 9T Pro,Mi 10 Lite,Mi 10i,Mi 11 Lite 5G,11 Lite 5G NE,12 Lite,Mi Mix 2,Mi Mix 2S,Mi Mix 3"],
["Xiaomi",4,90,8,"Mi Note 10,Mi 10 Pro,11T Pro,13 Pro,Civi,Civi 3,Mix Flip"],
["Xiaomi",5,120,12,"Mi 10 Ultra,12S,12S Ultra,14 Pro,14 Civi,15 Pro,15S Pro,17,17 Pro,17 Pro Max,Civi 4 Pro,Civi 5 Pro,Mix Flip 2,Mix Fold 2,Mix Fold 4"],
["Redmi",1,60,2,"6,6A,7A,Y3,Note 4,Note 5,S2,Note 6 Pro,9 Prime"],["Redmi",2,60,4,"7,Note 7,Note 7 Pro,10 Prime,10 2022,9i,11 Prime,Note 10 Lite,Note 11E"],
["Redmi",2,90,6,"10 5G,Note 10T,Note 11T,Note 11T Pro"],["POCO",3,120,8,"X3 GT,F3 GT,X4 Pro 5G"],
["Apple",5,60,8,"16e,17e"],["Apple",2,60,1,"6,6 Plus"],["Apple",2,60,2,"SE 2016"],
["Samsung",1,60,2,"A01,A01 Core,A02,J2 Prime,J4,J5 Prime,J6,J7 Prime,J7 Neo,J8,On7 Prime,M01,M10,M11"],
["Samsung",1,60,3,"A03s,A04,A04s,A10,A11,A20s,A21,M12,M02s"],
["Samsung",2,60,4,"A20,A21s,A30,A30s,A31,M21,M31,M13,M32 5G"],
["Samsung",2,90,6,"M33,M52 5G,M53 5G,A52s 5G,A14 5G,A24 4G,A16 4G,A17 5G"],
["Samsung",3,60,6,"A50,A51,A70,A71,M51"],["Samsung",3,60,8,"S8,S9,S9+,Note 8,Note 9,A80,A90 5G"],
["Samsung",4,60,8,"S10e,S10+,S10 5G,Note 10+"],["Samsung",4,120,8,"S20+,S20 Ultra,Note 20 Ultra,S21+,Z Flip 3,Z Fold 3"],
["Samsung",5,120,12,"S21 Ultra,S22+,S23+,S24+,S25+,S25 FE,Z Flip 4,Z Flip 6,Z Flip 7,Z Fold 4,Z Fold 6,Z Fold 7"],
["Xiaomi",1,60,4,"Mi A3"],["Xiaomi",3,60,6,"Mi 8,Mi 9,Mi 10,Mi 10T,Mi 10T Pro,Mi 11,Mi 11i"],
["Xiaomi",4,120,8,"12,12X,13 Lite,Civi 2,Mi 11 Ultra,Mi Mix 4"],["Xiaomi",5,120,12,"12 Pro,13 Ultra,14 Ultra,15 Ultra,15T,15T Pro,Mix Fold 3"],
["Redmi",1,60,2,"8A,A1,A2,Go"],["Redmi",1,60,3,"8,9,A1+,A2+,A5"],
["Redmi",2,60,4,"Note 8,Note 8 Pro,Note 9S,Note 9 Pro,9 Power,10,Note 10 5G,K20"],
["Redmi",2,90,6,"Note 11 Pro,Note 12S,Note 12 5G,Note 13 5G,Note 14 5G,12 5G,13 5G"],
["Redmi",3,120,8,"Note 11 Pro+,Note 12 Pro+,Note 15,Note 15 Pro,K40,K50,K60"],["Redmi",4,120,8,"Note 15 Pro+,K70,K70 Pro,Turbo 3"],
["POCO",1,60,3,"C40,C50,C51,C55,C61,C71"],["POCO",2,60,4,"M2,M2 Pro,M5s,M6,M7"],
["POCO",3,120,6,"X3,X3 NFC,X6 Neo,F1,F2 Pro"],["POCO",4,120,8,"X4 GT,F4,M7 Pro,F7 Pro"],["POCO",5,120,12,"F7 Ultra"],
["Motorola",1,60,2,"Moto E5,Moto E6,Moto E6s,Moto E7 Power,Moto E20,Moto E30,Moto E32,Moto E40,Moto G6 Play,Moto G7 Play"],
["Motorola",1,60,3,"Moto G8 Play,Moto G9 Play,Moto G10,Moto G20,Moto G05,Moto G15,Moto G7 Power,Moto One"],
["Motorola",2,60,4,"Moto G30,Moto G31,Moto G41,Moto G42,Moto G50,Moto G51,Moto G52,Moto G7,Moto G8,Moto G8 Plus,Moto G9 Plus,Moto One Fusion,Moto One Action,Moto One Vision,Moto G13,Moto G24,Moto G35"],
["Motorola",3,90,6,"Moto G53,Moto G60,Moto G60s,Moto G62,Moto G71,Moto G72,Moto G82,Moto G45,Moto G55,Moto G75,Edge 20 Lite,Edge 30 Neo"],
["Motorola",4,144,8,"Edge 20,Edge 30 Fusion,Edge 40 Pro,Edge 50 Neo,Edge 60,Edge 60 Fusion"],["Motorola",5,144,12,"Edge 30 Ultra,Edge 50 Ultra,Edge 60 Pro,Razr 40 Ultra,Razr 60 Ultra"],
["Realme",1,60,3,"C11,C12,C15,C20,C21,C30,C30s,C31,C51,Narzo 30A,Narzo 50i,5,5i,6i"],
["Realme",2,60,4,"6,7i,C25s,C63,C65,C71,8i,9i,10 4G,Narzo 20,Narzo 30,Narzo 50,Narzo 60"],
["Realme",3,90,6,"7,7 Pro,8 Pro,9 Pro,9 Pro+,10 Pro,10 Pro+,11x,12,12+,13,13+,14,X7 Pro,Narzo 70"],
["Realme",4,120,8,"GT 2,GT 2 Pro,GT 3,13 Pro,13 Pro+,14 Pro,Q3 Pro,X50 Pro,GT Neo 2,GT Neo 6"],["Realme",5,144,12,"GT 5 Pro,GT 7,GT 7 Pro,GT 7T,GT Neo 6 SE"],
["ASUS",1,60,3,"Zenfone Live L1,Zenfone Max M1"],["ASUS",2,60,4,"Zenfone 5,Zenfone Max Pro M1"],["ASUS",4,60,8,"Zenfone 6,Zenfone 7,Zenfone 8 Flip"],
["ASUS",5,144,12,"ROG Phone 2,ROG Phone 6 Pro,ROG Phone 6D,ROG Phone 7 Ultimate,ROG Phone 8 Pro,ROG Phone 9 Pro"],
["Infinix",1,60,2,"Smart 4,Smart 5,Smart 7,Hot 8,Hot 9,Hot 9 Play,Hot 10 Play,Hot 10S,Hot 11S,Hot 12 Play,Hot 12i,Hot 20i,Hot 30i,Hot 30 Play"],
["Infinix",1,90,4,"Smart 9,Smart 10,Hot 12,Hot 20S,Hot 40i,Hot 50i,Hot 60i,Note 8"],
["Infinix",2,90,6,"Note 10,Note 10 Pro,Note 11,Note 11 Pro,Note 12 Pro,Note 12 G96,Hot 40 Pro,Hot 50 Pro,Hot 60 Pro"],
["Infinix",3,120,8,"Note 30 Pro,Note 30 5G,Note 40 Pro,Note 50 Pro,Zero X,Zero 20,GT 10 Pro"],["Infinix",4,144,12,"Zero Ultra,Zero 30 5G,GT 20 Pro,GT 30 Pro"],
["Tecno",1,60,3,"Spark 6,Spark 7,Spark 9,Spark Go 2024,Spark 20C,Spark 30C,Pop 5,Pop 7,Pop 8,Camon 15,Camon 16,Camon 17"],
["Tecno",2,90,6,"Spark 10 Pro,Spark 20 Pro,Spark 30 Pro,Spark 40,Camon 18,Camon 20 Pro,Camon 30,Pova,Pova 2,Pova 3,Pova Neo,Pova Neo 2,Pova 6 Neo"],
["Tecno",3,120,8,"Pova 5 Pro,Pova 6,Pova 7,Camon 30 Premier,Camon 40 Pro"],["Tecno",4,120,12,"Phantom X,Phantom X2 Pro,Phantom V Flip"],
["OnePlus",2,60,4,"Nord N10,Nord N100,Nord N200,Nord N30,Nord CE 2 Lite,Nord CE 4 Lite"],
["OnePlus",3,90,6,"Nord,Nord CE,Nord CE 2,Nord 2T,6,6T,7,7T"],["OnePlus",4,120,8,"Nord 4,Nord CE 5,8,9R,9RT,10T,10R,12R,13R,7 Pro,8 Pro"],["OnePlus",5,120,12,"7T Pro,Open,13s,Ace 3,Ace 5"],
["Honor",1,60,3,"X5,X6a,X7a,X7b,8X"],["Honor",2,90,6,"X8a,X8b,X9a,50 Lite,10 Lite,Play 40"],["Honor",3,120,8,"50,200,200 Lite,400,View 20,X9c"],
["Honor",5,120,12,"Magic 4 Pro,Magic 7 Pro,Magic V2,Magic V3,200 Pro,400 Pro"],
["Huawei",1,60,3,"Y6s,Y7a,Nova Y70,Nova Y90"],["Huawei",2,60,4,"Y9s,P20 Lite"],["Huawei",3,90,8,"Nova 8,Nova 10,Nova 12,P20,P30,Mate 20"],
["Huawei",4,90,8,"P30 Pro,P40,P50,Mate 20 Pro,Mate 30 Pro"],["Huawei",5,120,12,"P50 Pro,Mate 60 Pro,Mate 70 Pro,Mate X3,Pura 70 Pro,Pura 70 Ultra"],
["OPPO",1,60,3,"A15,A16,A31,A3,A5,A18"],["OPPO",2,60,4,"A52,A53,A54,A55,A57,A60,A74,A76,A77,A96,F19,F21 Pro"],["OPPO",2,90,6,"A98,Reno 4 Lite,Reno 5 Lite"],
["OPPO",3,90,8,"Reno 4,Reno 5,Reno 7,Reno 8 Pro,Reno 10 Pro,Reno 11 Pro,Reno 13,F23,F25 Pro"],["OPPO",4,120,12,"Reno 12 Pro,Reno 13 Pro,Find X2,Find X2 Pro,Find N2 Flip"],
["OPPO",5,120,12,"Find X5,Find X6 Pro,Find X8,Find X8 Pro,Find N3"],
["Vivo",1,60,3,"Y1s,Y01,Y02,Y03,Y04,Y11,Y12,Y12s,Y15,Y17,Y17s,Y18,Y19,Y20"],["Vivo",2,60,4,"Y19s,Y28,Y30,Y33s,Y35,Y51,Y53s,Y55,Y72,Y75,Y100,T1,V20 SE"],
["Vivo",3,90,8,"V20,V21,V25,V25 Pro,V30 Pro,V40,V40 Lite,V50,T2,T3"],["Vivo",4,120,12,"X50 Pro,X60 Pro,X Fold"],["Vivo",5,120,12,"X90 Pro,X100 Pro,X200 Pro,X300,X Fold 3,X Fold 5"],
["iQOO",3,120,8,"Z6,Z7x,Z8,Z9x,Z10"],["iQOO",4,144,12,"3,5,7 Legend,8,9,10,Neo 6,Neo 8,Neo 10"],["iQOO",5,144,16,"Neo 10 Pro,15"],
["ZTE",3,90,8,"Axon 30,Axon 30 Ultra"],["Nubia",5,120,12,"Z40 Pro,Z50S Pro"],["RedMagic",5,144,12,"5G,5S,8S Pro,9S Pro,10S Pro"],
["LG",1,60,3,"K20,K40S,K50S,Q60"],["LG",3,60,6,"G6,V30,V40 ThinQ,V50 ThinQ,V60 ThinQ"],
["Google",3,60,4,"Pixel 3,Pixel 3a,Pixel 4a"],["Google",4,90,6,"Pixel 4,Pixel 5a,Pixel 7a,Pixel 8a,Pixel 9a"],["Google",5,120,12,"Pixel 6 Pro,Pixel 9 Pro XL,Pixel 9 Pro Fold,Pixel 10,Pixel 10 Pro,Pixel Fold"],
["Sony",1,60,3,"Xperia L4,Xperia 10 Plus"],["Sony",3,60,6,"Xperia 10 II,Xperia 10 III,Xperia 10 IV,Xperia 10 V,Xperia 10 VI,Xperia XZ,Xperia XZ1,Xperia XZ2"],
["Sony",5,120,12,"Xperia 1 II,Xperia 1 III,Xperia 1 IV,Xperia 1 V,Xperia 1 VI,Xperia 5 II,Xperia 5 III,Xperia 5 IV,Xperia 5 V,Xperia Pro-I"],
["Nokia",1,60,2,"Nokia C01 Plus,Nokia C2,Nokia C10,Nokia C20,Nokia C21,Nokia C30,Nokia C32,Nokia 1.4,Nokia 2.4,Nokia 3.4"],
["Nokia",2,60,4,"Nokia G10,Nokia G11,Nokia G20,Nokia G21,Nokia G22,Nokia G42 5G,Nokia G50,Nokia X10,Nokia X20,Nokia 5.4,Nokia 7.2,Nokia 8.3 5G"],
["Lenovo",1,60,3,"Lenovo K9,Lenovo K10,Lenovo A7,Lenovo K13"],["Lenovo",3,90,6,"Lenovo Z6 Pro,Lenovo K12 Pro"],["Lenovo",5,144,16,"Legion Phone Duel,Legion Phone Duel 2,Legion Y70,Legion Y90"],
["Alcatel",1,60,2,"Alcatel 1B,Alcatel 1S,Alcatel 1V,Alcatel 3L"],
["Positivo",1,60,2,"Twist 2,Twist 3,Twist 4,Twist 5,Twist 5 Pro,Twist Mini"],["Multilaser",1,60,2,"MS50,MS60,MS70,Multilaser Up"],
["Nothing",4,120,8,"Nothing Phone 1,Nothing Phone 2,Nothing Phone 2a,Nothing Phone 3a,Nothing Phone 3a Pro"],["Nothing",5,120,12,"Nothing Phone 3"],
["Meizu",4,60,8,"Meizu 16,Meizu 17"],["Meizu",5,120,12,"Meizu 18,Meizu 20 Pro,Meizu 21 Pro"],
["TCL",1,60,3,"TCL 20 SE,TCL 30 SE,TCL 40 SE,TCL 50 SE"],["TCL",3,90,6,"TCL 30 Plus,TCL 40 NxtPaper,TCL 50 Pro NxtPaper"],
["Itel",1,60,2,"Itel A49,Itel A58,Itel A60,Itel P40,Itel S23,Itel Vision 3"],["HMD",2,90,4,"HMD Pulse,HMD Pulse Pro,HMD Fusion,HMD Skyline"],
["Black Shark",5,144,12,"Black Shark 3,Black Shark 4,Black Shark 4 Pro,Black Shark 5,Black Shark 5 Pro,Black Shark 5 RS"],
["Ulefone",2,60,8,"Armor 11,Armor 14,Armor 18,Power Armor 16"],["Doogee",2,60,6,"S88 Pro,S100,V30,N50"],["Blackview",1,60,4,"BV6600,BV9300,A55,A96"]
];
var have={};P.forEach(function(p){have[p.n]=1});
G.forEach(function(g){var b=g[0];if(!(b in D))D[b]="";g[4].split(",").forEach(function(s){var n=(PRE[b]||"")+s;if(have[n])return;have[n]=1;P.push({b:b,n:n,t:g[1],hz:g[2],ram:g[3],os:b=="Apple"?"iOS":"Android"})})});
$("sP").textContent=P.length;$("sB").textContent=Object.keys(D).length;

/* ===== gerador por aparelhos parecidos ===== */
var BR={galaxy:"Samsung",iphone:"Apple",moto:"Motorola",xperia:"Sony",pixel:"Google",rog:"ASUS",zenfone:"ASUS",legion:"Lenovo"};
Object.keys(D).forEach(function(k){BR[k.toLowerCase()]=k});
var STOP=/\b(sensi|sensibilidade|para|pra|do|da|de|meu|minha|no|na|um|uma|celular|aparelho|gerar|gere|melhor|qual|free|fire|ff|me|quero|preciso|com|a|ia)\b/g;
function snap(v,a){return a.reduce(function(x,y){return Math.abs(y-v)<Math.abs(x-v)?y:x})}
function ttl(s){return s.split(" ").map(function(w){return/\d/.test(w)?w.toUpperCase():w.charAt(0).toUpperCase()+w.slice(1)}).join(" ")}
function est(text){var t=text.toLowerCase().replace(/[^a-z0-9+ ]/g," ").replace(STOP," ").replace(/\s+/g," ").trim();if(!t)return null;
  var toks=t.split(" "),b=null;toks.forEach(function(w){if(BR[w])b=BR[w]});
  if(!b&&!toks.some(function(w){return/\d/.test(w)&&w.length>1}))return null;
  var qs=toks.map(function(w){var m=/^([a-z]*)(\d+)/.exec(w);return m?[m[1],+m[2]]:null}).filter(Boolean);
  var top=P.map(function(p){var pn=p.n.toLowerCase(),pt=pn.split(" "),s=0;if(b&&p.b==b)s+=3;
    toks.forEach(function(w){if(BR[w])return;if(pt.indexOf(w)>=0)s+=2;else if(w.length>2&&pn.indexOf(w)>=0)s+=1});
    pt.forEach(function(x){var m=/^([a-z]*)(\d+)/.exec(x);if(!m)return;qs.forEach(function(q){if(q[0]==m[1])s+=(m[1]?1:0)+2/(1+Math.abs(q[1]-+m[2]))})});
    return[s,p]}).sort(function(a,c){return c[0]-a[0]}).slice(0,3).filter(function(x){return x[0]>0}).map(function(x){return x[1]});
  var T=3,hz=90,ram=6;if(top.length){var n=top.length,sm=function(k){return top.reduce(function(a,p){return a+p[k]},0)/n};T=sm("t");hz=snap(sm("hz"),[60,90,120,144]);ram=Math.round(sm("ram"))}
  if(/(pro|ultra|max|plus|\+|fold|flip|gt|rog)/.test(t))T+=1;if(/(lite|go|core|play|mini|young)/.test(t))T-=1;
  var os=b=="Apple"?"iOS":"Android",name=ttl((b&&t.indexOf(b.toLowerCase())<0&&!/^(galaxy|iphone|moto|xperia|pixel)/.test(t)?b.toLowerCase()+" ":"")+t);
  return{p:{b:b||"Genérico",n:name,t:Math.max(1,Math.min(5,Math.round(T))),hz:hz,ram:ram,os:os,est:1},sim:top.map(function(p){return p.n})}}
function rep(p,sim){var g=function(k){return vals(p,k)[0][1]};
  return"Esse modelo ainda não está no catálogo, então montei uma estimativa para "+p.n+" com base em aparelhos de desempenho parecido"+(sim.length?" ("+sim.join(", ")+")":" (faixa intermediária)")+".\n\nPerfil Média:\n"+vals(p,"Média").map(function(v){return v[0]+": "+v[1]}).join("\n")+"\n\nGeral por perfil: Baixa "+g("Baixa")+" · Média "+g("Média")+" · Alta "+g("Alta")+"\n\nAjustes do aparelho:\n"+sysCfg(p,"Média").slice(0,4).map(function(r){return r[0]+": "+r[2]}).join("\n")+"\n\nSão valores estimados. Teste no treino e ajuste de 2 a 5 pontos: mira tremendo, diminua; mira lenta, aumente."}
var s0=send,wt=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
send=async function(text){text=(text||$("ci").value).trim();if(!text||busy)return;if(find(text))return s0(text);var e=est(text);if(!e)return s0(text);
  $("ci").value="";$("qs").innerHTML="";add("u",text);busy=true;hist.push({role:"user",content:text});var out=add("a","");
  var st=["Lendo as especificações do aparelho...","Comparando com aparelhos de desempenho parecido...","Calculando os perfis Baixa, Média e Alta..."];
  for(var i=0;i<st.length;i++){out.textContent=st[i];await wt(750)}
  var ans=rep(e.p,e.sim);out.textContent=ans;hist.push({role:"assistant",content:ans});busy=false;$("msgs").scrollTop=1e9};
var r0=render;render=function(){r0();var e=$("grid").querySelector(".empty"),q=$("q").value.trim();
  if(e&&q&&!onlyFav){var b=document.createElement("button");b.className="btn";b.style.cssText="margin:12px auto 0;max-width:320px";b.textContent='Gerar sensi para "'+q+'" com a IA';b.onclick=function(){openChat();send("Gerar sensi para "+q)};e.appendChild(b)}};
$("q").oninput=render;drawChips();render();

/* ===== login simples: a chave vale em qualquer aparelho, para sempre ===== */
async function sha(s){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
var gate=document.createElement("div");gate.id="gate";
gate.innerHTML='<div class="gb"><div class="logo">SYSTEM<b>32</b></div><p class="gs">Acesso exclusivo para clientes</p><input id="gl" placeholder="Login" autocomplete="username" autocapitalize="none"><input id="gp" type="password" placeholder="Senha" autocomplete="current-password"><button class="btn" id="gb1">Entrar</button><p class="ge" id="ge" role="alert"></p></div>';
function err(m){$("ge").textContent=m}
function unlock(){gate.remove();document.body.classList.add("ok");try{if(!pend){sessionStorage.removeItem("s32-dc");$("dc").showModal()}else sessionStorage.setItem("s32-dc",pend)}catch(e){}}
(async function(){
  if(!window.crypto||!crypto.subtle){document.body.appendChild(gate);err("Abra o site pelo link https do GitHub Pages.");return}
  var sv=null;try{sv=localStorage.getItem("s32-k")}catch(e){}
  if(sv&&H.indexOf(sv)>=0){unlock();return}
  document.body.appendChild(gate);
  $("gb1").onclick=async function(){var h=await sha($("gl").value.trim().toLowerCase()+":"+$("gp").value.trim());
    if(H.indexOf(h)<0){err("Login ou senha inválidos.");return}
    try{localStorage.setItem("s32-k",h)}catch(e){}unlock()};
  $("gp").addEventListener("keydown",function(e){if(e.key=="Enter")$("gb1").click()});
})();
})();
