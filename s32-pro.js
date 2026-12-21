/* SYSTEM32 PRO: login com ativacao por aparelho + catalogo extra + gerador por aparelhos parecidos */
(function(){
var H=["319252da028bcb25da35fdb62853c5c33a3fc40fb1411ae0ce0278a650ce74df", "93ad619781eb88dd141690c05b108faeb4a8eeddcf07da5948d55ed5114ff3ef", "5e1644a86641cf50414bc70bf2830e6b39da38a1e6f63dcbc8c9a4eab7a8d99b", "5950af971c60eb3aa31c5032c5a54e557b33acf76db72cfff23ac20f8424f029", "643f33e9a960a0a47a518f70cc9e0004b5d697ecc6eba7aebba1a63cf3db8e85", "6f07f59f82d0d195490ffe87b7eeacda606ad4db4a0663b2ca5bc0dd4d1911b4", "bdf8851ebf6ff9f220064e8a0cfecf612ba623b109540a110f39b698479d287e", "eeeac589368607ff586a37509f9ff26b28066f351d19387abce8617cec5921ef", "893e337b6cf6659b9cddefaf5d2535a6c40b4698ee6e94fad6f4a0fa75527af1", "c0d0caddfafbfeafdc0244832684cda5113f0e5c924faa957115e9fa2b97c830", "f2ce557d96de37fe3244359affdbfae9c9f0718fd9f82e3ca699c0949a1072d1", "6293bfbc24c2718e9f323524f0b1f1a880246a954685bcad237976d65cf2e486", "6adf78ea92fd3316addd7f6783999e8813482eb26351f3a8cba7e314d78adb50", "0e04506d508dafadd97b427d860b785bc5c7c9306f32cf2185b2841a7eaf4fb2", "02a57e90fc8cd6b35f9204e6f600254225ca00b9ba6aed18f623209f65586c0a", "6ee449c13c39ed71e89065b6592051989c8ad4e9943ad3a8dc6a359864fbe9d9", "77abf632f11746073df02f8d7f2e82f9820189df57c4b027f494fbc4acaf706e", "149974ae8565f09da8135a93038829c5c2b9f9f33cac25085bc3f51fc4bb5161", "8b21eb4906fff004115fed4641f79230df227033eaa55fe9ab1a91d13a62aad8", "d3109b9c65249780a673a801c56bc53b8b838bee8daadc8b13543ef494115fd9", "515767957868be16ab611211fdbc8f6c8fa259b40115f30d2761bb95e39c825e", "4cdb304a5e1f88d9179567ebc09fc812387ca73d449d4b42308b692f291f7760", "f445c2e9a4e40d629be333c65be5f831a54f970326bc85cf3bf33a1e05b221c2", "5134fc4f0a6c78bae945df158451416e4fb5ce431d025db7efc478e0666fe30f", "34d248824f1b81c78ce9bea2b97a6bb971b04be590ea83f38cdea2fba310f8af", "0b0556d93a17b0a3865bd247cf2284dedcd3ed68e28fcdf32338af9147f8a0a1", "e3c8c0705eb90f325d88459790b3231b29acff8d851477c067c4817098a419ad", "6e3a01489e11943b427c91f7c364971e40ffd799da25f8bdf81b2b28266795e1", "97607120462684221659a5d11690e09cf1868af6537d54dbf884a39f431a4e5a", "e2080f8ec31bf6ff52a2c2a85fafd8173647055354c148fb6e6573a64d69a74b"];
var $=function(i){return document.getElementById(i)};
var pend=null;try{pend=sessionStorage.getItem("s32-dc");sessionStorage.setItem("s32-dc","1")}catch(e){}
var css=document.createElement("style");css.textContent='body:not(.ok) .top,body:not(.ok) main,body:not(.ok) footer,body:not(.ok) .fab,body:not(.ok) #sb,body:not(.ok) #cbar{display:none!important}#gate{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;background:#06030cd9;overflow:auto}.gb{width:min(380px,100%);background:var(--panel);border:1px solid var(--accent);border-radius:12px;padding:24px 20px;box-shadow:0 0 60px color-mix(in srgb,var(--accent) 35%,transparent);display:flex;flex-direction:column;gap:10px;text-align:center}.gb .logo{font-size:30px}.gs{margin:0 0 6px;color:var(--muted);font-size:12px}#gate input,#gate textarea{background:var(--bg);border:1px solid var(--line);color:var(--text);border-radius:6px;padding:12px;font:inherit;font-size:16px;width:100%}#gate .btn{display:block;text-decoration:none;text-align:center}#gate p{margin:0;font-size:13px;color:var(--muted)}.gid{font-family:var(--fd);letter-spacing:1px;font-size:17px;background:var(--panel2);border:1px dashed var(--accent);padding:10px;border-radius:6px;user-select:all;color:var(--text)}.ge{color:var(--pk)!important;min-height:1.2em}';document.head.appendChild(css);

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
["Ulefone",2,60,8,"Armor 11,Armor 14,Armor 18,Power Armor 16"],["Doogee",2,60,6,"S88 Pro,S100,V30,N50"],["Blackview",1,60,4,"BV6600,BV9300,A55,A96"],
["Samsung",1,60,3,"A02,A03 4G,M04,F04,M05,F05,A06 4G"],["Samsung",2,90,4,"M06 5G,F06 5G,M16 5G,F16 5G,A16 4G,A17 4G"],["Samsung",4,120,8,"S22 5G,S23 FE 5G,S24 5G,S25 5G"],
["Samsung",1,60,3,"Tab A7 Lite,Tab A8,Tab A9"],["Samsung",2,90,4,"Tab A9+,Tab S6 Lite,Tab S9 FE,Tab A11"],["Samsung",4,120,8,"Tab S8,Tab S9,Tab S10 FE"],["Samsung",5,120,12,"Tab S9 Ultra,Tab S10 Ultra,Tab S10+,Tab S11"],
["Apple",2,60,3,"iPad 6,iPad 7,iPad 8,iPad 9"],["Apple",4,60,4,"iPad 10,iPad mini 6,iPad Air 4,iPad Air 5"],["Apple",4,60,8,"iPad Air M2,iPad Air M3,iPad mini 7,iPad A16"],["Apple",5,120,8,"iPad Pro 11,iPad Pro 12.9,iPad Pro M4,iPad Pro M5"],
["Xiaomi",3,120,6,"Pad 5"],["Xiaomi",4,144,8,"Pad 6,Pad 7,Pad 6S Pro,Pad 7 Pro"],["Redmi",2,90,4,"Pad,Pad SE,Pad Pro"],
["Redmi",1,90,4,"A3x,A4 5G,A5 4G,14C 5G,15C,Note 14 4G,Note 14S,15"],["Redmi",2,120,6,"Note 13 4G,Note 12 4G,13R,14R,Note 14 SE"],
["POCO",2,90,4,"C75 5G,M6 5G,M7 5G"],["POCO",3,120,8,"F6,F7,X6 Pro,X7"],
["Motorola",1,60,4,"Moto G05,Moto G15,Moto G15 Power,Moto G25,Moto G Play 2024,Moto G Power 2024,Moto E15,Moto E14,Moto E13"],
["Motorola",2,90,6,"Moto G35 5G,Moto G45 5G,Moto G56 5G,Moto G86 Power,Moto G96,Moto G Stylus 5G 2024,Moto G Power 5G 2024"],
["Motorola",3,120,8,"Moto G85 5G,Moto G75 5G,Moto G Stylus 2025,Edge 60 Stylus,Edge 50 Lite,Edge 2024"],["Motorola",5,165,12,"Razr 2025,Razr 60,Razr 50 Ultra"],
["Realme",1,60,4,"C73,C75,C63 5G,Note 60,Note 60x"],["Realme",2,90,6,"13 4G,14x,14T,P1,P2 Pro,P3,P3 Pro,P3x,Narzo 80x,Narzo 80 Pro"],
["Realme",4,120,8,"15 Pro,15,GT 7T,Neo 7,Neo 7 SE,GT 6T"],["Realme",5,144,12,"GT 8 Pro,GT 7 Pro Racing"],
["Infinix",1,90,4,"Smart 9 HD,Hot 50,Hot 40,Hot 30,Note 50x,Note 50s"],["Tecno",2,90,6,"Spark 40 Pro,Spark 40C,Spark Go 5G,Pova 7 Pro,Camon 40,Camon 40 Premier"],
["Honor",2,90,6,"X6b,X7c,X9d,200 Smart,Magic 6 Lite,Magic 7 Lite,400 Smart,Play 60"],["Honor",3,120,8,"Magic 6,Magic 7,X9c Smart,GT,300"],["Honor",5,120,16,"Magic V5,Magic V Flip 2"],
["OPPO",2,90,6,"A5 Pro,A5x,A5i,A3 Pro,A3x,A60 5G,A80,A40,A79"],["OPPO",3,120,8,"Reno 14,Reno 14 F,Reno 13 F,Reno 12 F,Reno 12,Reno 11 F,F27 Pro+"],["OPPO",4,120,12,"Reno 14 Pro,Find X7,Find X8 Ultra,Find X9,Find N5"],["OPPO",5,120,16,"Find X9 Pro"],
["Vivo",1,90,4,"Y04,Y18i,Y19e,Y29,Y29 5G,Y39 5G,Y300,Y300+,Y58,Y200e,T3x,T4x"],["Vivo",3,120,8,"V50e,V50 Lite,V60,V60e,T4,T4 Lite,T4 Pro,V40e,V40 SE,X200 FE,X200s"],["Vivo",5,120,16,"X300 Pro,X200 Ultra"],
["iQOO",3,120,8,"Z9s,Z9 Turbo,Z10x,Z10 Turbo,Neo 9s Pro,Z9 Lite"],["iQOO",5,144,16,"Neo 10R,Neo 11"],
["OnePlus",2,90,6,"Nord N30 SE,Nord CE 3"],["OnePlus",4,120,8,"Nord 5,13R"],["OnePlus",4,144,8,"Pad,Pad 2,Pad 3"],
["Google",5,120,12,"Pixel 10 Pro XL,Pixel 10 Pro Fold,Pixel Tablet"],
["Lenovo",2,90,4,"Tab M10,Tab M11,Tab P11,Tab P12,Idea Tab"],["Lenovo",4,144,12,"Legion Tab,Tab Extreme"],
["ASUS",5,144,12,"ROG Phone 9 FE,Zenfone 12 Ultra"],["Nothing",3,120,8,"CMF Phone 1,CMF Phone 2 Pro,Nothing Phone 3a Lite"],
["Positivo",1,60,2,"Twist 4 Plus,Q20,Q10 Pro,Tab Q10"],
["Samsung",1,60,2,"Galaxy A3,A5 2016,A5 2017,A3 2017,J1 Mini,J1 mini Prime,J2 2016,J2 Pro,J3 2016,J5,J5 2016,J5 Pro,J7 2016,Grand Neo,Grand 2,Core 2,Ace 4,Young 2,Star 2"],
["Samsung",1,60,3,"A7 2016,A7 2017,A8 2016,A9 2016,A5 2018,C5,C7,C9 Pro,On8,J7 Max,J7 Nxt,J7 Prime 2,J4 Core,J2 Ace,M01 Core 4G,A10s 4G"],
["Samsung",2,60,4,"A8 Star,A9 Pro,C8,C7 Pro,A31 5G,A41 Lite,M20 Lite,M30 Lite,F41 5G,M21 2021,M31 Prime,M31s,M51 5G,F52 5G,A23 5G,M23 5G,M13 5G,F13 5G,M04 5G"],
["Samsung",3,90,8,"M52,M54 5G,M44 5G,F44 5G,A55,A35,A34,A54,S20 FE 4G,S21 FE 5G,S23 FE,S24 FE 5G,XCover 5,XCover 6 Pro,XCover 7"],
["Samsung",4,60,12,"S10 Lite,Note 10 Lite 5G,Note 20 FE,Fold,Z Fold 5G 2019,W20 5G,W21 5G"],
["Xiaomi",1,60,2,"Redmi Go,Redmi 5A,Redmi 6 Pro,Redmi Y2,Redmi Y1,Redmi 4A,Redmi 3S,Mi Max,Mi Max 2,Mi 5X,Mi 5s,Mi 4i,Mi 4C"],
["Xiaomi",2,60,4,"Mi Note 2,Mi Note 3,Mi 6X,Mi 8 Explorer,Mi 9 Explorer,Mi CC9,Mi CC9e,Mi 10T Lite,Mi 11X,Mi 11X Pro,11i HyperCharge,11i,Redmi Note 5 Pro,Redmi Note 6,Redmi Note 7S,Redmi K20 Pro,Redmi K30,Redmi K30 Pro,Redmi K30 Ultra,Redmi K30S,Redmi K40 Gaming,Redmi K40 Pro,Redmi K50 Gaming,Redmi K50 Pro,Redmi K60 Pro,Redmi K60E,Redmi K70E"],
["Xiaomi",3,90,6,"13T Lite,13 Lite 5G,Civi 1S,Mi 12 Lite,12 Lite NE,Redmi Note 12 Pro 4G,Redmi Note 12 Pro Speed,Redmi Note 13 Pro 4G,Redmi Note 13 Pro+ 5G,Redmi Note 14 Pro 4G,Redmi Note 14 Pro 5G,Redmi Note 14 Pro+ 5G"],
["POCO",1,60,3,"C3,C31,C33,C35,C40 Plus,C50 Plus,C60,C65 Plus,C70"],["POCO",2,90,4,"M3 Pro 5G,M4 5G,M4 Pro 4G,M5 4G,M6 4G,M6 Plus 5G,X3 4G,X5 5G,X4 NFC,X6 4G"],
["POCO",3,120,8,"F5 5G,F6 5G,F6 Deluxe,X6 5G,X7 5G,X7 Pro 5G,M7 Pro 5G,X4 Pro,F4 5G,X3 Pro 4G,F3 5G"],
["Motorola",1,60,2,"Moto E4,Moto E4 Plus,Moto E5 Play,Moto E5 Plus,Moto E5 Play Go,Moto E6 Play,Moto E6 Plus,Moto E7 Plus,Moto E7i Power,Moto E7 2020,Moto E 2020,Moto E 2022,Moto E22i,Moto E22s,Moto E40 2021,Moto E32s,Moto G4,Moto G4 Play,Moto G4 Plus,Moto G5,Moto G5 Plus,Moto G5S,Moto G5S Plus,Moto G6,Moto G6 Plus,Moto X4,Moto Z Play,Moto Z2 Play,Moto Z3 Play,Moto C,Moto C Plus"],
["Motorola",2,60,4,"Moto G Pure,Moto G Fast,Moto G Play 2021,Moto G Play 2022,Moto G Play 2023,Moto G Power 2021,Moto G Power 2022,Moto G Power 2023,Moto G Stylus 2021,Moto G Stylus 2022,Moto G Stylus 2023,Moto G 5G 2022,Moto G 5G 2023,Moto G 5G Plus,Moto G200 5G,Moto G100 5G,Moto G Stylus 5G 2021,Moto G Stylus 5G 2022,Moto G Stylus 5G 2023,Moto G Power 5G 2024,Moto G Play 2024,Moto G14 4G,Moto G54 5G,Moto G84 5G,Moto G73 5G,Moto G13 4G,Moto G23 4G,Moto G32 4G,Moto G52j,Moto G71s,Moto G82 5G,Moto G200,Moto G9 Power,Moto G9 Play 4G,Moto G Power 2020,Moto G Stylus 2020,Moto G Fast 2020,Moto G Pro,Moto One Zoom,Moto One Macro,Moto One 5G Ace,Moto One Hyper,Moto One 5G UW"],
["Motorola",4,144,8,"Edge 2021,Edge 2022,Edge 2023,Edge 20 Pro,Edge 30 Pro,Edge+ 2020,Edge+ 2022,Edge+ 2023,Edge 40 Neo,Edge 50 Fusion 5G,Edge 50 Pro 5G,Edge 40 5G,Edge 30 Ultra 5G,Razr 5G,Razr 2022,Razr 2023,Razr+ 2023,Razr 40,Razr 50"],
["Nokia",1,60,2,"Nokia C12,Nokia C12 Plus,Nokia C12 Pro,Nokia C22,Nokia C32 2023,Nokia C100,Nokia C200,Nokia C300,Nokia 1 Plus,Nokia 1.3,Nokia 2.2,Nokia 2.3,Nokia 3.1,Nokia 3.2,Nokia 4.2,Nokia 5.1 Plus,Nokia 6.1,Nokia 6.2,Nokia 7.1,Nokia 7 Plus,Nokia 8,Nokia 8.1,Nokia 9 PureView,Nokia X71,Nokia X5,Nokia X6"],
["Nokia",2,60,4,"Nokia G60 5G,Nokia G310 5G,Nokia G400 5G,Nokia G11 Plus,Nokia G42,Nokia G60,Nokia X30 5G,Nokia XR20,Nokia X100,Nokia X30,Nokia 8.3,Nokia G100,Nokia 5.3,Nokia 3.4 Plus"],
["Huawei",1,60,3,"Y5 2018,Y5 2019,Y5p,Y6 2018,Y6 2019,Y6p,Y7 2018,Y7 2019,Y7p,Y8p,Y9 2019,Y6 Prime,Y7 Prime,Y9 Prime 2019,Y6s 2019,Y5 Prime,Y9a,Y8s,Y70,Y71,Y90,Y61,Nova Y61,Nova Y71,Nova Y91,P Smart 2019,P Smart 2020,P Smart 2021,P Smart Z,P Smart Pro,Honor 8A,Honor 8C,Honor 8S,Honor 9A,Honor 9C,Honor 9X,Honor 10X Lite,Honor 10i,Honor 20 Lite,Honor 20i"],
["Huawei",2,90,6,"Nova 5T,Nova 7i,Nova 7 SE,Nova 8i,Nova 9 SE,Nova 10 SE,Nova 11i,Nova 11 SE,Nova 12 SE,Nova 12i,Nova Y91,Mate 20 Lite,Mate 30 Lite,P20 Pro,P30 Lite,P40 Lite,P40 Lite E,P Smart 2019 Plus,Enjoy 20,Enjoy 50"],
["Huawei",4,120,12,"Mate 40,Mate 40 Pro+,Mate 40 RS,Mate 50 Pro,Mate 50 RS,Mate 60,Mate 60 RS,Mate 70,Mate 70 RS,Mate X2,Mate Xs,Mate Xs 2,Mate X5,Mate X6,P60,P60 Art,P50,P50 Pocket,P50 Pro+,Pura 70,Pura 70 Pro+,Pura 80,Pura 80 Pro,Pura X"],
["OPPO",1,60,3,"A1k,A1,A3s,A5s,A7,A7x,A9,A9 2020,A5 2020,A11,A11s,A11k,A12,A12s,A12e,A15s,A17k,A17,A33,A35,A37,A39,A53s,A56,A57e,A57s,A77s,A83,A71,A73"],
["OPPO",2,90,6,"A74 5G,A93,A94,A95,A96 5G,A97,A98 5G,F9,F11,F11 Pro,F15,F17,F17 Pro,F19s,F21s Pro,F23 5G,F25 Pro 5G,K10,K10x,K9,K9s,K11,K11x,K12,Reno 2 Z,Reno 2F,Reno Z,Reno 3,Reno 3 Pro,Reno 4F,Reno 4 SE,Reno 5F,Reno 5 Pro,Reno 6 5G,Reno 6 Pro,Reno 6 Z,Reno 7 Lite,Reno 7 SE,Reno 8T,Reno 8 Lite,Reno 8 Z,Reno 9,Reno 9 Pro+,Reno 10,Reno 10 Pro+,Reno 11,Reno 11 5G,Reno 12 5G,Reno 12 FS"],
["OPPO",4,120,12,"Find X,Find X3,Find X3 Neo,Find X3 Lite,Find X5 Lite,Find X5 Pro,Find X6,Find X7 Ultra,Find N,Find N2,Find N3 Flip"],
["Vivo",1,60,3,"Y3,Y3s,Y5s,Y11 2019,Y12i,Y15s,Y15a,Y16,Y17 2019,Y20i,Y20s,Y20G,Y21s,Y21t,Y21e,Y22s,Y27s,Y30 5G,Y31,Y33T,Y36 5G,Y50,Y51a,Y52 5G,Y52s,Y54s,Y56,Y56 5G,Y73,Y73s,Y76,Y76s,Y77,Y77e,Y78,Y78+,Y79,Y81,Y83,Y85,Y91,Y91i,Y91C,Y93,Y95,Y97,Y02A,Y02t,Y02s,Y03t"],
["Vivo",2,90,6,"V9,V11,V11 Pro,V15,V15 Pro,V17,V17 Pro,V19,V20 Pro,V21e,V21s,V23e,V23 Pro,V25e,V27 Pro,V27e,V29 Pro,V29e,V30e,V30 Lite,V40 Lite 5G,S1,S1 Pro,S5,S6,S7,S9,S9e,S10,S10 Pro,S12,S15,S16,S17,S18,S19,Z1 Pro,Z5,Z6,T1 5G,T1 Pro,T1x,T2 Pro,T2x,T3 Lite,T3 Ultra,U3,U10,U20,iQOO Neo 5,iQOO Neo 6"],
["Vivo",4,120,12,"X21,X23,X27,X30 Pro,X50,X51,X60,X70,X80 Pro,X90,X100,X100 Ultra,X100s,X200,X200 Pro Mini,X Note,X Fold+,X Fold 2,Nex,Nex 3,Apex 2019"],
["Realme",1,60,2,"1,2,2 Pro,3,3i,3 Pro,C1,C2,C3,C3i,C17,C20A,C25Y,C25s 4G,C21Y 4G,C11 2021,C15 Qualcomm,C20 4G,C30 4G,C33 2023,C53 NFC,C55 NFC,C61 4G,Narzo 10,Narzo 10A,Narzo 20A,Narzo 20 Pro,Narzo 30 Pro,Narzo 30 5G,Narzo 50A,Narzo 50A Prime,Narzo 50 Pro,Narzo 50 5G,Narzo 60x,Narzo 60 Pro,Narzo N53,Narzo N55,Narzo N61,Narzo N63,V3,V5,V11,V13,V15,V20,V23,V25,V30"],
["Realme",3,90,8,"X,X2,X2 Pro,X3,X3 SuperZoom,X7,X7 Max,X50,X50 5G,XT,Q,Q2,Q2 Pro,Q3,Q3s,Q3i,Q5,Q5 Pro,Q5i,GT,GT Master,GT Explorer Master,GT Neo,GT Neo 3,GT Neo 3T,GT Neo 5 SE,GT Neo 5,GT Neo 7,Narzo 70 Pro,Narzo 70x,Narzo 70 Turbo,Narzo 80 Pro"],
["Infinix",1,60,2,"Smart,Smart 2,Smart 3,Smart 3 Plus,Smart HD,Smart 6 Plus,Smart 6 HD,Smart 7 HD,Smart 8 HD,Smart 8 Plus,Smart 8 Pro,Hot 4,Hot 5,Hot 6,Hot 6 Pro,Hot 7,Hot 7 Pro,Hot S3,Hot S3X,Hot 8 Lite,Hot 10 Lite,Hot 10i,Hot 11 2022,Hot 11 Play,Hot 12 Pro,Hot 20 Play,Hot 20 5G,Hot 30 5G,Hot 30i NFC,Hot 40 NFC,Hot 50 5G,Hot 60 5G,Note 3,Note 4,Note 4 Pro,Note 5,Note 5 Stylus,Note 6,Note 7,Note 7 Lite,Note 8i,Note 10 Pro NFC,Note 11i,Note 11s,Note 12 5G,Note 12 Turbo,Note 12 VIP,Note 12i,Note 30 VIP,Note 30i,Note 40,Note 40 5G,Note 40X,Note 40S,Note 50"],
["Tecno",1,60,2,"Spark Go,Spark Go 2022,Spark Go 2023,Spark 3,Spark 4,Spark 5,Spark 5 Pro,Spark 6 Go,Spark 6 Air,Spark 7 Pro,Spark 7P,Spark 7T,Spark 8,Spark 8C,Spark 8P,Spark 8T,Spark 9T,Spark 10C,Spark 10 5G,Spark 20 5G,Spark 30 5G,Spark 30C 5G,Pop 2,Pop 3,Pop 4,Pop 4 LTE,Pop 5 LTE,Pop 5P,Pop 6 Pro,Pop 7 Pro,Pop 8 4G,Camon 11,Camon 12,Camon 12 Air,Camon 12 Pro,Camon 15 Pro,Camon 15 Air,Camon 16 Premier,Camon 17 Pro,Camon 18 Premier,Camon 18P,Camon 19,Camon 19 Neo,Camon 19 Pro,Camon 20,Camon 20 Premier,Camon 20 Pro 5G,Camon 30 Pro,Camon 30 5G,Phantom 6,Phantom 8,Phantom 9,Phantom X2,Phantom V Fold 2"],
["Itel",1,60,2,"A14,A15,A16,A17,A18,A25,A26,A27,A33,A35,A36,A37,A47,A48,A56,A57,A60s,A70,A80,A90,P17,P17 Pro,P37,P38,P38 Pro,P55,P55+,P55 5G,P65,P70,S16,S17,S18,S19,S20,S21,S22,S23+,S24,Vision 1,Vision 1 Pro,Vision 2,Vision 2S,Vision 5,Zeno 10,Color Pro 5G,Power 70"],
["Lenovo",1,60,2,"K5,K5 Plus,K5 Pro,K5 Note,K6 Power,K6 Note,K8 Plus,K8 Note,K9 Note,K10 Note,K10 Plus,Z5,Z5s,Z5 Pro,Z5 Pro GT,Z6,Z6 Lite,Z6 Youth,Z2 Plus,P2,A6 Note,A5,A5s,A6 Plus,S5,S5 Pro,Legion Pro,Legion 2 Pro,Legion Duel,K13 Note,K14,K14 Plus,K14 Note,Lemon K3,Lemon K4"],
["LG",1,60,2,"K8,K8 2018,K9,K10,K10 2017,K11,K11+,K12 Plus,K22+,K30,K31,K32,K42,K51,K51S,K52 2021,K61,K71,Q6,Q7,Q8,Q9,Q60 2019,Q70,Q92,Stylo 4,Stylo 5,Stylo 6,Stylo 7,Tribute Empire,Aristo 3,Risio 3,G Pad 5,W10,W30,W31,X Power 3,X Venture,X Cam"],
["LG",3,60,4,"G5,G6+,G7 One,G7 Fit,G8s ThinQ,G8X ThinQ,V20,V30+,V35 ThinQ,V40,V50S ThinQ,V60,Velvet 5G,Wing 5G,Q Stylus,Q Stylo 4,Q Stylus+,Q51,Q52,Q31,Q61,K92 5G,K41S,K50,K50S,K61"],
["Alcatel",1,60,2,"1,1C,1V 2020,1S 2020,1S 2021,1SE,1X 2019,3,3L 2020,3L 2021,3X,3T 10,3V,5,5V,7,Idol 5,Idol 4,Idol 4S,A3,A5,A7,Pixi 4,Pixi 3,U5,U5 HD,Shine Lite,Pop 4,Pop 3,Pop Star,Flash 2,Flash,Go Play,Onetouch Idol 3,Onetouch Pixi 3"],
["ZTE",1,60,2,"Blade A3,Blade A5,Blade A7,Blade A31,Blade A51,Blade A52 Lite,Blade A53,Blade A54,Blade A71,Blade A72,Blade A72S,Blade A73,Blade A7s,Blade V8,Blade V9,Blade V10,Blade V10 Vita,Blade V30 Vita,Blade V40 Vita,Blade V41,Blade V41 Smart,Blade V50 Vita,Blade V50,Blade V60,Blade V70,Blade 20 Smart,Blade 11 Prime,Axon 7,Axon 7 mini,Axon 9 Pro,Axon 10 Pro,Axon 11,Axon 20 5G,Axon 30 5G,Axon 40 Pro,Axon 40 SE,Axon 50 Lite,Axon 60,Libero 5G,Libero 5G II,Libero 5G III,Voyage 20,Voyage 30,Voyage 40 Pro,Voyage 50"],
["ASUS",2,60,4,"Zenfone Go,Zenfone Go ZB500KL,Zenfone Go ZB552KL,Zenfone Go ZB551KL,Zenfone Max ZC550KL,Zenfone Max Plus M1,Zenfone Max Pro M2,Zenfone Max M2,Zenfone Max Shot,Zenfone Live L2,Zenfone Lite L1,Zenfone 4,Zenfone 4 Max,Zenfone 4 Selfie,Zenfone 4 Pro,Zenfone 3,Zenfone 3 Max,Zenfone 3 Laser,Zenfone 3 Zoom,Zenfone 3 Deluxe,Zenfone 2,Zenfone 2 Laser,Zenfone Selfie,Zenfone Zoom,Zenfone AR,Zenfone 5Z,Zenfone 5 Lite,Zenfone 5Q,Zenfone 5,Zenfone 9,Zenfone 8,Zenfone 10,Zenfone 11"],
["Sony",2,60,3,"Xperia E5,Xperia L1,Xperia L2,Xperia L3,Xperia XA,Xperia XA1,Xperia XA1 Plus,Xperia XA1 Ultra,Xperia XA2,Xperia XA2 Plus,Xperia XA2 Ultra,Xperia X,Xperia X Compact,Xperia X Performance,Xperia XZs,Xperia XZ Premium,Xperia XZ2 Compact,Xperia XZ2 Premium,Xperia XZ3,Xperia 1,Xperia 5,Xperia 10,Xperia 10 Plus 2019,Xperia 8,Xperia 8 Lite,Xperia Ace,Xperia Ace II,Xperia Ace III,Xperia Ace IV,Xperia 1 Mark VII,Xperia 10 Mark VII"],
["Google",3,60,4,"Pixel,Pixel XL,Pixel 2,Pixel 2 XL,Pixel 3 XL,Pixel 3a XL,Pixel 4 XL,Pixel 4a 5G,Pixel 5,Pixel 6,Pixel 6a,Pixel 7,Pixel 7 Pro,Pixel 8,Pixel 8 Pro,Pixel 9,Pixel 9 Pro,Pixel 9a"],
["Honor",1,60,3,"Honor 4X,Honor 5X,Honor 6X,Honor 7X,Honor 7A,Honor 7C,Honor 7S,Honor 8,Honor 8 Pro,Honor 9,Honor 9 Lite,Honor 9i,Honor 10,Honor 10 Lite,Honor 20,Honor 20 Pro,Honor Play,Honor Play 3,Honor View 10,Honor View 30,Honor View 30 Pro,Honor 30,Honor 30 Pro+,Honor 30i,Honor 30S,Honor 50 SE,Honor 60,Honor 60 SE,Honor 70,Honor 70 Lite,Honor 80,Honor 80 GT,Honor 90 Lite,Honor 90 GT,Honor X10,Honor X20,Honor X30,Honor X30i,Honor X40,Honor X40i,Honor X50,Honor X50i,Honor X50 GT,Honor X60,Honor X60 GT,Honor X70,Honor Magic 3,Magic 3 Pro,Magic 5,Magic 5 Lite,Magic 6 RSR,Magic Vs,Magic Vs2,Magic Vs3,Magic V Flip"],
["OnePlus",2,60,3,"One,2,3,3T,5,5T,Nord 2 5G,Nord 2T 5G,Nord 3 5G,Nord CE 2 5G,Nord CE 3 Lite 5G,Nord CE 3 5G,Nord CE 4 5G,Nord N20 SE,Nord N20 5G,Nord N300,Nord N30 5G,Nord N10 5G,Nord N200 5G,10 Pro 5G,10T 5G,11 5G,12 5G,13 5G,Ace,Ace Pro,Ace 2,Ace 2 Pro,Ace 3 Pro,Ace 5 Pro,Ace Racing"],
["Meizu",2,60,4,"M6,M6 Note,M6s,M8,M8c,Note 8,Note 9,15,15 Plus,16s,16s Pro,16X,16T,16Xs,17 Pro,18s,18s Pro,18X,20,20 Infinity,21,21 Note,Pro 7,Pro 7 Plus,MX6,MX5,Pro 6"],
["TCL",1,60,3,"10 Pro,10L,10 5G,10 Plus,20 5G,20 Pro 5G,20S,20L,20 Y,20 R 5G,30,30 5G,30 V 5G,30 XE,30 XL,40 X 5G,40 R 5G,40 NxtPaper,40 Z,50 5G,50 LE,50 XL NxtPaper,505,Plex,10 SE,Stylus 5G,A3"],
["Nubia",2,60,4,"Z17,Z17 Lite,Z17 mini,Z18,Z18 Mini,Z20,Z30 Pro,Z40,Z50,Z50 Ultra,Z60 Ultra,Neo 3,Neo 3 5G,Music,N1,N2,N3,V18,Play 5G,Focus Pro"],
["Black Shark",4,90,6,"Black Shark,Black Shark 2,Black Shark 2 Pro,Black Shark Helo,Black Shark 3S,Black Shark 4S,Black Shark 4S Pro"],
["RedMagic",5,144,12,"3,3S,5G Lite,5S,6,6 Pro,6R,6S Pro,7,7 Pro,7S,7S Pro,8 Pro,8S,9 Pro,9S Pro,10 Pro,10S"],
["iQOO",3,90,6,"Z1,Z1x,Z3,Z5,Z5x,Z6 Lite,Z6 Pro,Z6x,Z7,Z7 Pro,Z7s,Z9 Turbo+,Z10R,Z10 Lite,Neo 3,Neo 5,Neo 5S,Neo 5 SE,Neo 6 SE,Neo 7 SE,Neo 7 Racing,Neo 9,Neo 9S,Neo 9 Pro,Neo 10 5G,Neo 10 Pro+,U1,U1x,U3,U3x,U5,U5x,9 SE,9 Pro,9T,11S,12 Pro,13 Pro"],
["Apple",3,60,3,"iPhone 5,iPhone 5c,iPhone 5s,iPhone SE 2016,iPhone SE 2022,iPhone SE 2020,iPhone XS,iPhone 11 Pro,iPhone 12 Pro Max,iPhone 13 mini,iPhone 14 Plus,iPhone 15 Plus,iPhone 16 Plus,iPhone 16 Pro Max,iPhone 17 Air,iPhone 17e,iPad 5,iPad Pro 9.7,iPad Pro 10.5,iPad Pro 12.9 2017,iPad Pro 11 2018,iPad Pro 11 2020,iPad Pro 11 2021,iPad Pro 11 2022,iPad Air 2,iPad Air 3,iPad mini 4,iPad mini 5,iPad mini 3,iPad mini 2,iPad 2,iPad 3,iPad 4"],
["Samsung", 5, 120, 12, "S26 Ultra,S25 Edge,S25 FE,Z Flip 7,Z Fold 7,Z Flip 7 FE,Z Fold 6,Z Flip 6"],
["Samsung", 4, 120, 8, "A57 5G,A37 5G,A56 5G,A36 5G,A26 5G,M36 5G,M56 5G,F36 5G"],
["Samsung", 2, 90, 6, "A17 5G,A07 5G,A16 4G,M17 5G,F17 5G"],
["Xiaomi", 5, 120, 16, "17,17 Pro,17 Pro Max,15 Ultra,15T,15T Pro,Mix Flip 2"],
["Redmi", 3, 120, 8, "Note 15,Note 15 Pro,Note 15 Pro+,Note 15 5G,15C,15,15R,A5,A6"],
["Redmi", 2, 90, 6, "14C 5G,A5 5G,15C 5G,Note 14 5G"],
["POCO", 4, 120, 12, "F8,F8 Pro,F8 Ultra,X8 Pro,X8 Pro Max,M7 Pro,M8"],
["POCO", 2, 90, 6, "C85,M7,M7 Plus,M8 5G,C71"],
["Motorola", 3, 120, 8, "Moto G86,Moto G96,Moto G75,Moto G06,Moto G05,Moto G15,Moto G56,Moto G67,Moto G77"],
["Motorola", 4, 144, 12, "Edge 60,Edge 60 Pro,Edge 60 Fusion,Edge 60 Neo,Edge 70,Razr 60,Razr 60 Ultra,Razr Fold"],
["Realme", 3, 120, 8, "14 Pro,14 Pro+,14x,15,15 Pro,15T,16 Pro,16 Pro+,P3,P3 Ultra,C75,C71,C73,Note 70"],
["Realme", 5, 144, 16, "GT 7,GT 7 Pro,GT 8,GT 8 Pro,Neo 7"],
["OnePlus", 5, 120, 16, "13R,13s,15,15R,Ace 6 Ultra,Nord 5,Nord CE 5,Nord 4"],
["Vivo", 5, 144, 16, "X300,X300 Pro,X300 Ultra,X200 Pro,X200 FE,X Fold 5,V60,V50,T4,T4 Ultra,Y400,Y300"],
["iQOO", 5, 144, 16, "15,15 Ultra,13,Neo 10,Neo 10R,Z10,Z10R,Neo 11"],
["OPPO", 5, 144, 16, "Find X9,Find X9 Pro,Find X9 Ultra,Find N6,Find N5,Reno 14,Reno 14 Pro,Reno 15,Reno 15 Pro,A5 Pro,A6 Pro,F29"],
["Honor", 5, 120, 16, "Magic 7 Pro,Magic 8,Magic 8 Pro,Magic V5,400,400 Pro,X9c,X7c,X6c,X5c"],
["Huawei", 5, 120, 12, "Pura 80 Pro,Pura 70,Pura 90 Pro,Pura 90 Pro Max,Mate 70,Mate 70 Pro,Mate XT,Nova 14,Nova 13"],
["Infinix", 3, 120, 8, "Hot 60i,Hot 60 Pro,Note 50,Note 50 Pro,Note 50s,Zero 40 5G,GT 30 Pro,GT 30,Smart 10"],
["Tecno", 3, 120, 8, "Spark 40,Spark 40 Pro,Pova 7,Pova 7 Pro,Camon 40,Camon 40 Pro,Phantom V Flip 2"],
["ASUS", 5, 185, 16, "ROG Phone 9 Pro,ROG Phone 10,Zenfone 12 Ultra"],
["Nubia", 5, 144, 16, "RedMagic 10 Pro,RedMagic 10S Pro,RedMagic 11 Pro,Z70S Ultra,Neo 3"],
["Google", 5, 120, 12, "Pixel 9,Pixel 9 Pro,Pixel 9 Pro XL,Pixel 9 Pro Fold,Pixel 9a,Pixel 10,Pixel 10 Pro,Pixel 10 Pro XL,Pixel 10a,Pixel 8,Pixel 8 Pro,Pixel 8a"],
["Sony", 5, 120, 12, "Xperia 1 VI,Xperia 1 VII,Xperia 5 V,Xperia 10 VI"],
["Nothing", 4, 120, 8, "Nothing Phone 2,Nothing Phone 3,Nothing Phone 3a,Nothing Phone 3a Pro,CMF Phone 2 Pro,Nothing Phone 2a Plus"],
["Apple", 5, 120, 8, "iPhone 17e,iPhone 16e"]
];
var have={};P.forEach(function(p){have[p.n]=1});
G.forEach(function(g){g[4].split(",").forEach(function(s){s=s.trim();if(!s)return;var b=g[0],m=/^(Redmi|iQOO|POCO|Honor|Xiaomi) /.exec(s);if(m&&m[1]!="Xiaomi")b=m[1];if(!(b in D))D[b]="";var pre=PRE[b]||"",n=(/^iPad/.test(s)||(pre&&s.toLowerCase().indexOf(pre.trim().toLowerCase()+" ")==0)?"":pre)+s;if(have[n])return;have[n]=1;P.push({b:b,n:n,t:g[1],hz:g[2],ram:g[3],os:b=="Apple"?"iOS":"Android"})})});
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
  return"Esse modelo ainda não está no catálogo, então montei uma estimativa para "+p.n+" com base em aparelhos de desempenho parecido"+(sim.length?" ("+sim.join(", ")+")":" (faixa intermediária)")+".\n\nPerfil "+defP(p)+":\n"+vals(p,defP(p)).map(function(v){return v[0]+": "+v[1]}).join("\n")+"\n\nGeral por perfil: "+Object.keys(PF(p)).map(function(k){return k+" "+g(k)}).join(" · ")+"\n\nAjustes do aparelho:\n"+sysCfg(p,"Média").slice(0,4).map(function(r){return r[0]+": "+r[2]}).join("\n")+"\n\nSão valores estimados. Teste no treino e ajuste de 2 a 5 pontos: mira tremendo, diminua; mira lenta, aumente."}
var s0=send,wt=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
send=async function(text){text=(text||$("ci").value).trim();if(!text||busy)return;if(find(text))return s0(text);var e=est(text);if(!e)return s0(text);
  $("ci").value="";$("qs").innerHTML="";add("u",text);busy=true;hist.push({role:"user",content:text});var out=add("a","");
  var st=["Lendo as especificações do aparelho...","Comparando com aparelhos de desempenho parecido...","Calculando os perfis Baixa, Média e Alta..."];
  for(var i=0;i<st.length;i++){out.textContent=st[i];await wt(750)}
  var ans=rep(e.p,e.sim);out.textContent=ans;hist.push({role:"assistant",content:ans});busy=false;$("msgs").scrollTop=1e9};
var r0=render;render=function(){r0();var e=$("grid").querySelector(".empty"),q=$("q").value.trim();
  if(e&&q&&!onlyFav){var b=document.createElement("button");b.className="btn";b.style.cssText="margin:12px auto 0;max-width:320px";b.textContent='Gerar sensi para "'+q+'" com a IA';b.onclick=function(){openChat();send("Gerar sensi para "+q)};e.appendChild(b)}};
$("q").oninput=qin;drawChips();render();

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
