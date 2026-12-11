"use strict";

const story = {
  // ===========================================================================
  // BÖLÜM 1: TEŞHİS VE KIRILMA (ORTAK BAŞLANGIÇ)
  // ===========================================================================
  start: {
    chapter: "Bölüm 1: Teşhis",
    place: "St. Jude Hastanesi · Onkoloji",
    title: "Altı Ay",
    bg: "hospital",
    leftChar: "arthur",
    rightChar: "",
    hotspots: [
      {
        label: "Patoloji Raporu",
        x: 32,
        y: 44,
        title: "Evre III-B Akciğer Karsinomu",
        description: "Sol akciğer lobunda yaygın tutulum. Ameliyat şansı yok. Özel immünoterapi uygulanmazsa beklenen yaşam süresi 6-8 ay. Aylık ilaç bedeli: $45,000."
      },
      {
        label: "Banka İhtar Mektubu",
        x: 68,
        y: 48,
        title: "Gecikmiş Ev İpoteği",
        description: "Toplam borç: $185,000. Lisede bilgisayar bilimi öğretmenliği ve hafta sonu sunucu bakımıyla bu borcu kapatman imkansız."
      }
    ],
    dialogue: [
      {
        speaker: "Dr. Mercer",
        role: "ONKOLOJİ UZMANI",
        text: "Raporlar kesin Bay Vance. Tümör lenf düğümlerine sıçramış, ameliyat şansını kaçırmışız. Kemoterapiye yarın başlasak bile en iyi ihtimalle altı ay, belki bir yıl vaktiniz var."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Duvardaki ışıklı röntgen panosunda sol akciğerimdeki karanlık lekeye bakıyorum. Doktorun sesi suyun altından geliyormuş gibi boğuk. Yirmi yıl önce dünyanın en hızlı şifreleme çekirdeğini yazmıştım; şimdi kendi sistemim çöküyor."
      },
      {
        speaker: "Arthur",
        text: "Eşim yedi aylık hamile doktor. Ben gittikten sonra ona ve oğluma sadece hastane faturaları ve banka icrası bırakamam."
      },
      {
        speaker: "Dr. Mercer",
        text: "Sizi anlıyorum Bay Vance. Özel bir immünoterapi protokolü süreci uzatabilir ama sigortanız karşılamıyor. Aylık maliyeti kırk beş bin doları buluyor."
      }
    ],
    choices: [
      {
        text: "Soğukkanlı kal, raporu cebine katla ve okuldaki son dersine yetiş",
        effects: {
          ego: 5,
          journalNote: "Hastalığı Claire'den gizledim. Ona acıma değil, borçsuz bir gelecek bırakmalıyım."
        },
        whisper: "Gerçeği ailenden gizlemeye karar verdin.",
        next: "ch1_school"
      },
      {
        text: "Acı bir tebessümle: 'İyi bir adam olmanın faturası ağırmış doktor.'",
        effects: {
          ego: 12,
          journalNote: "Yirmi yıl kurallara uydum. Karşılığında elimde sadece röntgen filmleri kaldı."
        },
        whisper: "İçindeki öfke birikmeye başladı.",
        next: "ch1_school"
      }
    ]
  },

  ch1_school: {
    chapter: "Bölüm 1: Teşhis",
    place: "J.P. Wynne Lisesi · Bilgisayar Laboratuvarı",
    title: "Kırk Dolarlık Mesai",
    bg: "office",
    leftChar: "arthur",
    rightChar: "",
    hotspots: [
      {
        label: "Eski ThinkPad & Not Defteri",
        x: 52,
        y: 50,
        title: "Çekirdek Bellek Analizi",
        description: "Gece uykusuz kaldığın saatlerde bulduğun kritik bir sistem açığı notu. Küresel finans sunucularının tamamında çalışan çekirdek modülünde kimsenin fark etmediği bir bellek taşması var."
      }
    ],
    dialogue: [
      {
        speaker: "Arthur",
        role: "BİLGİSAYAR ÖĞRETMENİ",
        text: "Bakın çocuklar, bellek yönetimi sadece performans değildir; güvenliğinizin sınırıdır. Tek bir işaretçi hatası bütün sistemi dışarıya açar..."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Arka sıradaki iki öğrenci telefonundan gülüşerek video izliyor. Ders bittikten sonra okulun ağ kablolarını tamir etmem için müdür elli dolarlık ek fiş uzattı. Bir zamanlar MIT sempozyumlarında ayakta alkışlanan ben, kırık ethernet uçları sıkıyorum."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Çantamdaki eski ThinkPad'in içinde aylardır gizlediğim o dosya duruyor: 'Cauldron'. Küresel bankacılık çekirdeğindeki en temiz sıfırıncı gün açığı. Doğru ellere geçerse bir servet, yanlış ellere geçerse bir felaket."
      }
    ],
    choices: [
      {
        text: "ThinkPad'i kilitle ve eve, doğum günü yemeğine geç",
        next: "ch1_dinner"
      }
    ]
  },

  ch1_dinner: {
    chapter: "Bölüm 1: Teşhis",
    place: "Vance Evi · Akşam Yemeği",
    title: "Karanlık Ağdaki Milyonlar",
    bg: "home",
    leftChar: "arthur",
    rightChar: "hank",
    hotspots: [
      {
        label: "Televizyondaki FBI Haberi",
        x: 66,
        y: 44,
        title: "Siber Suçlar Operasyonu",
        description: "Bacanağın Hank Miller'ın siber ekibi bir kripto borsasını soyan amatör gruba baskın düzenledi. Ekranda ele geçirilen üç milyon dolarlık soğuk cüzdan ve nakit balyaları dönüyor."
      }
    ],
    dialogue: [
      {
        speaker: "Hank Miller",
        role: "FBI SİBER SUÇLAR",
        text: "Bakın şu akşam haberlerine! Tek bir sıfırıncı gün (zero-day) açığıyla üç milyon dolar boşaltmışlar! Karanlık ağdaki çoluk çocuk bile çalıntı script'lerle servet kazanıyor."
      },
      {
        speaker: "Claire",
        role: "EŞİN",
        text: "Hank, yemek masasında bari şu iş muhabbetini açma. Arthur zaten bütün gün okulda ve ek işte perişan oluyor, rengi bembeyaz baksana."
      },
      {
        speaker: "Arthur",
        text: "Sorun değil Claire... Merak ettim Hank. Sistem mimarisini gerçekten bilen biri, hiçbir güvenlik duvarının yakalayamayacağı bir çekirdek açığı yazsa piyasada ne kadar eder?"
      },
      {
        speaker: "Hank Miller",
        text: "Hahaha! Sen mi yazacaksın Arthur? Lisede çocuklara C++ öğretmeye benzemez o işler. Ama canın sıkılıyorsa yarın gece bizim siber baskına gel, ekip aracından uzaktan izlersin."
      }
    ],
    choices: [
      {
        text: "'Aslında fena fikir değil Hank, yarın gece seninle geleyim.'",
        effects: { heat: 5 },
        whisper: "Hank'in baskın teklifini kabul ettin.",
        next: "ch1_offer"
      },
      {
        text: "'Bana göre işler değil Hank, ben kara tahtadan şaşmam.'",
        effects: { heat: -5 },
        whisper: "Hank senin tamamen zararsız olduğuna emin.",
        next: "ch1_offer"
      }
    ]
  },

  ch1_offer: {
    chapter: "Bölüm 1: Teşhis",
    place: "Santa Fe · Sterling Cybernetics Malikanesi",
    title: "Eski Ortağın Sadakası",
    bg: "office",
    leftChar: "arthur",
    rightChar: "david",
    dialogue: [
      {
        speaker: "David Sterling",
        role: "ESKİ ORTAK & CEO",
        text: "Arthur, hastalığını duyduk. Yıllar önce şirket hisselerini beş bin dolara bırakıp çıkmasaydın bu milyarların yarısı senindi. Eski günlerin hatırına tedavin için ne gerekiyorsa şirket kasasından karşılayacağım."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Benim yazdığım kriptografi çekirdeğinin adını değiştirip patentini üstlerine aldılar. Şimdi bana gözlerimin içine bakıp acıyarak sadaka uzatıyorlar."
      },
      {
        speaker: "David Sterling",
        text: "Gurur yapmanın sırası değil Arthur. Claire'i ve doğacak bebeğini düşün. İmzayı at, yarın sabah en iyi onkoloji merkezinde tedavine başla."
      }
    ],
    choices: [
      {
        text: "Gururunu yut ve David'in tedavi teklifini kabul et",
        whisper: "Yardımı kabul ettin.",
        next: "ending_peaceful"
      },
      {
        text: "'Paranı kendine sakla David. Ben kimseye borçlu ölmeyeceğim.'",
        effects: {
          ego: 20,
          journalNote: "David'in sadakasını reddettim. Kendi emeğimle ayakta kalacağım."
        },
        next: "ch1_crossroads"
      }
    ]
  },

  ending_peaceful: {
    chapter: "Final",
    place: "Albuquerque · İki Yıl Sonra",
    title: "SON: SIRADAN AMA HUZURLU",
    bg: "home",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Anlatıcı",
        text: "Özel immünoterapi işe yaradı, tümör geriledi. Kızın sağlıklı dünyaya geldi ve evin ipoteği kapandı."
      },
      {
        speaker: "Anlatıcı",
        text: "Her sabah aynı okul zilini duyarak, kimsenin adını bilmediği sıradan bir bilgisayar öğretmeni olarak yaşadın. 'Architect' efsanesi hiç doğmadı. Belki de en doğrusu buydu."
      }
    ],
    choices: [{ text: "Farklı kararlar için hikayeyi yeniden başlat", next: "start" }]
  },

  // ===========================================================================
  // BÜYÜK YOL AYRIMI: KARANLIK YOL (BLACK HAT) vs. TEMİZ YOL (WHITE HAT)
  // ===========================================================================
  ch1_crossroads: {
    chapter: "Bölüm 2: Kırılma Noktası",
    place: "Vance Garajı · Gece 01:15",
    title: "İnternete Bağlı Olmayan Terminal",
    bg: "home",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Garajın tek sarı ampulü altında ThinkPad ekranına bakıyorum. 'Cauldron' çekirdek açığı karşımda duruyor. Önümde iki kesin yol var."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Ya eski öğrencim Jesse Reyes'i bulup yeraltı dünyasına kimsenin yakalayamayacağı dijital silahlar satacağım... ya da tek satır zararlı kod satmayı reddedip bu açığı kapatan sıfır bilgi (Zero-Knowledge) güvenlik yamasını geliştirerek resmi Bug Bounty ödülleriyle onurlu bir çıkış arayacağım."
      }
    ],
    choices: [
      {
        text: "[KARANLIK YOL] Jesse'yi bul, Faraday kafesli karavanda Cauldron'u hazırla ve yeraltına sat",
        effects: {
          ego: 25,
          cleanPath: false,
          sketch: "rv",
          journalNote: "Kararı verdim. İnternetten kopuk bir karavanda Cauldron çekirdeğini hazırlayıp karanlık ağa açılacağız."
        },
        whisper: "Karanlık yola girdin.",
        next: "bh_raid"
      },
      {
        text: "[TEMİZ YOL] Dijital silah satmayı reddet! Sıfır bilgi güvenlik yaması geliştir ve Bug Bounty kovala",
        effects: {
          ego: -10,
          cleanPath: true,
          sketch: "clean",
          journalNote: "Kimsenin hesabını boşaltmayacağım. Açığı kapatan yamayı geliştirip resmi güvenlik ödülleriyle ailemi kurtaracağım."
        },
        whisper: "Temiz yolu seçtin. Tek satır zararlı kod satmayacaksın.",
        next: "wh_garage_plan"
      }
    ]
  },

  // ===========================================================================
  // DAL A — KARANLIK YOL (BLACK HAT / SİBER KARTEL)
  // ===========================================================================
  bh_raid: {
    chapter: "Bölüm 2: Çöldeki Sunucu",
    place: "Güney Vadisi · FBI Baskını (Gece 01:40)",
    title: "Yangın Merdivenindeki Gölge",
    bg: "night",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Hank Miller",
        role: "FBI TELSİZİ",
        text: "Koçbaşı hazır! Sunucu odasının kapısını kırın! Arthur, araçtan sakın inme!"
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Kırmızı mavi çakarlar dar sokağı aydınlatırken yan binanın yangın merdiveninden sırtında iki sabit diskle aşağı atlayan genci görüyorum. Sokak lambası yüzüne vuruyor... Bu Jesse Reyes! Üç yıl önce dersten bıraktığım, kafası zehir gibi çalışan ama sokağa düşen eski öğrencim."
      },
      {
        speaker: "Jesse Reyes",
        role: "FISILTIYLA",
        text: "Hassiktir... Bay Vance?! Ne işiniz var lan FBI aracında?!"
      }
    ],
    choices: [
      {
        text: "Başınla ara sokağı işaret edip 'kaç' de ve Hank'e tek kelime etme",
        effects: { jesseLoyalty: 20, heat: 5 },
        whisper: "Jesse hayatını kurtardığını fark etti.",
        next: "bh_jesse_door"
      },
      {
        text: "Plakasını ve kaçtığı yönü aklına kazı, yüzünü belli etme",
        effects: { jesseLoyalty: 5, ego: 10 },
        whisper: "Jesse'nin izini buldun.",
        next: "bh_jesse_door"
      }
    ]
  },

  bh_jesse_door: {
    chapter: "Bölüm 2: Çöldeki Sunucu",
    place: "Jesse'nin Dairesi · Ertesi Gece",
    title: "Namlunun Ucunda Ortaklık",
    bg: "night",
    leftChar: "arthur",
    rightChar: "jesse",
    timer: 8,
    timeoutTarget: "bh_jesse_timeout",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        role: "GRİ ŞAPKALI HACKER",
        text: "Kıpırdama! Tek adım atarsan sıkarım! ...Bay Vance?! Dün gece beni görüp ele vermediniz, şimdi niye kapıma dayandınız?!"
      }
    ],
    choices: [
      {
        text: "'İndir o silahı Jesse. Seni yakalatmak isteseydim dün gece Hank'e verirdim.'",
        effects: { jesseLoyalty: 15, ego: 10 },
        whisper: "Jesse soğukkanlılığından etkilendi.",
        next: "bh_rv_setup"
      },
      {
        text: "'Sen karanlık ağdaki alıcıları biliyorsun, ben çekirdek mimarisini. İkimizi de zengin edeceğim.'",
        effects: { ego: 15, jesseLoyalty: 5 },
        whisper: "Kontrolü doğrudan eline aldın.",
        next: "bh_rv_setup"
      }
    ]
  },

  bh_jesse_timeout: {
    chapter: "Bölüm 2: Çöldeki Sunucu",
    place: "Jesse'nin Dairesi · Ertesi Gece",
    title: "Öksürük Krizi",
    bg: "night",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Oğlum manyak mısınız siz? Niye dikiliyorsunuz öyle ölü gibi! Konuşsanıza, aynasız mısınız?!"
      },
      {
        speaker: "Arthur",
        text: "Öhö... İndir şunu evlat. Öğretmenine silah doğrultulmaz. Sana reddedemeyeceğin bir iş teklifi getirdim."
      }
    ],
    choices: [
      {
        text: "Nefesini topla ve Cauldron projesini anlat",
        effects: { jesseLoyalty: -10, health: -5 },
        whisper: "Jesse ilk başta seni zayıf gördü.",
        next: "bh_rv_setup"
      }
    ]
  },

  bh_rv_setup: {
    chapter: "Bölüm 2: Çöldeki Sunucu",
    place: "Tohajiilee Çölü · 1986 Faraday Karavanı",
    title: "Sinyal Sızıntısı Testi",
    bg: "desert",
    leftChar: "arthur",
    rightChar: "jesse",
    phoneTrigger: {
      sender: "Jesse Reyes (Kapaklı Telefon)",
      message: "Hocam karavanın içini bakır tel örgüyle kapladım, jeneratör çalışıyor ama içerisi fırın gibi. İlk derleme öncesi Faraday dengesini test etmemiz lazım.",
      replies: [
        { text: "Ağ kablolarını kes Jesse, kontrol paneline geçiyorum.", effects: { jesseLoyalty: 10 } },
        { text: "Bir daha bu hattan ayrıntı yazma. Sadece 'hazır' de yeter.", effects: { ego: 15, jesseLoyalty: -10 } }
      ]
    },
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Vay canına Bay Vance... Eski bir karavanı yürüyen bir veri kasasına çevirdik! Ama jeneratör yüklenince ısı fırlıyor."
      },
      {
        speaker: "Arthur",
        text: "Bu karavan kusursuz bir Faraday kafesi gibi çalışmalı Jesse. Tek bir elektromanyetik sızıntı FBI tarayıcılarını tepemize indirir. Şimdi güç ve ısı dengesini oturtacağız."
      }
    ],
    choices: [
      {
        text: "Faraday Kafesi & Jeneratör Yük Dengesini Yönet (Simülasyon)",
        taskType: "faraday_grid",
        effects: { sketch: "kernel" },
        next: "bh_first_test"
      }
    ]
  },

  bh_first_test: {
    chapter: "Bölüm 2: Çöldeki Sunucu",
    place: "Tohajiilee Çölü · Gün Batımı",
    title: "İlk Karanlık Ağ Satışı",
    bg: "desert",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Hocam inanamıyorum! Karanlık ağdaki kapalı açık artırmaya koyduğumuz deneme anahtarı dört dakikada sekiz bin dolara satıldı! Forumdakiler çıldırdı, herkes bunu yazan 'Architect' kim diye soruyor!"
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Sekiz bin dolar... Yıllardır ek mesai yaparak bir yılda biriktiremediğim parayı tek bir öğleden sonra kazandık. Ama bu sadece küçük bir denemeydi."
      },
      {
        speaker: "Jesse Reyes",
        text: "Büyük oynamak istiyorsak Tuco Vega ile masaya oturmalıyız hocam. Bölgedeki en büyük kripto takas ve botnet ağı onun elinde. Ama adam tamamen dengesiz, şakası yok."
      }
    ],
    choices: [
      {
        text: "'Randevuyu ayarla Jesse. Küçük forumlarla kaybedecek vaktim yok.' (+$8,000)",
        effects: {
          cash: 8000,
          ego: 15,
          journalNote: "İlk test anahtarı satıldı. Artık sokaktaki amatörlerden çıkıp Tuco Vega ile büyük masaya oturuyoruz."
        },
        whisper: "İlk büyük paranı kazandın (+$8,000).",
        next: "bh_tuco_meet"
      }
    ]
  },

  bh_tuco_meet: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Tuco'nun Kripto Takas Merkezi · Eski Depo",
    title: "Soğuk Cüzdan ve Bıçak",
    bg: "office",
    leftChar: "architect",
    rightChar: "tuco",
    timer: 8,
    timeoutTarget: "bh_tuco_timeout",
    hotspots: [
      {
        label: "Şifreli Donanım Diski",
        x: 48,
        y: 54,
        title: "Cauldron v1.0 Çekirdek Anahtarı",
        description: "Titanyum muhafazalı, tek kullanımlık donanım anahtarı. Tuco masadaki bıçağının ucuyla diski çeviriyor."
      }
    ],
    dialogue: [
      {
        speaker: "Tuco Vega",
        role: "BOTNET & KRİPTO BARONU",
        text: "Benim karanlık ağ forumlarımda benden habersiz sıfırıncı gün satmaya kalktınız, şimdi de karşıma geçip bu titanyum disk için otuz beş bin dolar nakit mi istiyorsunuz?!"
      },
      {
        speaker: "Arthur",
        role: "ARCHITECT",
        text: "O diskin içindeki kod üç dakikada merkez bankası sunucularına kök erişimi verir Tuco. Adım Architect. Haftada bir yama güncellemesi veririm; peşin otuz beş bin dolar isterim."
      },
      {
        speaker: "Tuco Vega",
        text: "Ya parayı vermeyip diski alırsam ihtiyar?! Elimdeki bıçağı görüyor musun?!"
      }
    ],
    choices: [
      {
        text: "Gözünü kırpmadan: 'Diski ben şifre çözmeden takarsan tüm sunucu çiftliğin saniyesinde yanar Tuco. Seçim senin.'",
        effects: { cash: 35000, ego: 25, jesseLoyalty: 10 },
        whisper: "Tuco gözündeki soğukkanlılığı gördü ve parayı masaya fırlattı (+$35,000).",
        next: "bh_lenny_office"
      },
      {
        text: "Jesse'ye işaret ver ve ilk lisansı yarı fiyatına bırakıp geri çekil",
        effects: { cash: 18000, ego: 5 },
        whisper: "Canını kurtardın ama Tuco seni kolay lokma sandı (+$18,000).",
        next: "bh_lenny_office"
      }
    ]
  },

  bh_tuco_timeout: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Tuco'nun Kripto Takas Merkezi · Eski Depo",
    title: "Zoraki Anlaşma",
    bg: "office",
    leftChar: "arthur",
    rightChar: "tuco",
    dialogue: [
      {
        speaker: "Tuco Vega",
        text: "Hahaha! Dondun kaldın ihtiyar! Ama yazdığın kod gerçekten ateş ediyor. Al şu yirmi bini, haftaya daha temiz bir açık getirmezsen ikinizi de çöle gömerim!"
      }
    ],
    choices: [
      {
        text: "Nakit çantasını al ve depodan çık (+$20,000)",
        effects: { cash: 20000, ego: -5 },
        whisper: "Tuco kontrolü elinde tuttu.",
        next: "bh_lenny_office"
      }
    ]
  },

  bh_lenny_office: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Lenny Brooks Hukuk & Danışmanlık Bürosu",
    title: "Suçlu Avukat",
    bg: "office",
    leftChar: "architect",
    rightChar: "lenny",
    hotspots: [
      {
        label: "Paravan Yazılım Şirketi Tapusu",
        x: 62,
        y: 52,
        title: "Vance Danışmanlık Ltd. Şti.",
        description: "Nakit ve kripto gelirlerini sahte web tasarım faturaları üzerinden vergilendirip yasal banka hesabına aktarma planı."
      }
    ],
    dialogue: [
      {
        speaker: "Lenny Brooks",
        role: "SİBER CEZA AVUKATI",
        text: "Hoş geldiniz Bay Architect! Jesse'nin bir aracısı dün gece yakalandı ama ağzını sıkı tuttu. Yine de dev bir sorununuz var: Bu nakit dağını aklamazsanız FBI vergi dairesinden önce kapınıza dayanır."
      },
      {
        speaker: "Arthur",
        role: "ARCHITECT",
        text: "Benim gerçek kimliğimi nereden biliyorsun Lenny?"
      },
      {
        speaker: "Lenny Brooks",
        text: "Eski savcıyım hocam, kokusunu alırım! Merak etmeyin, sır bende mezara gider. Yüzde on beş komisyonla size paravan bir bilişim ofisi kuralım. İşler çok sarpa sararsa sizi yeni kimlikle ortadan kaybedecek bir adamım bile var."
      }
    ],
    choices: [
      {
        text: "'Anlaştık Lenny. Paravan şirketi kur ama bir yanlışını görürsem avukatlık kurtarmaz.'",
        effects: {
          ego: 10,
          heat: -10,
          journalNote: "Lenny Brooks ile anlaştık. Nakit akışı artık sahte yazılım faturalarıyla temizleniyor."
        },
        whisper: "Lenny artık seninle çalışıyor. İz riski azaldı.",
        next: "bh_budget_night"
      },
      {
        text: "'Komisyon yüzde on. İşine gelirse masada kalırsın.'",
        effects: { cash: 5000, ego: 18 },
        whisper: "Lenny'yi köşeye sıkıştırdın (+$5,000).",
        next: "bh_budget_night"
      }
    ]
  },

  bh_budget_night: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Vance Evi · Gece Yarısı Muhasebesi",
    title: "Hayatta Kalma ve Bütçe",
    bg: "home",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Kasadaki para büyüyor ama öksürük krizleri her gece daha da ağırlaşıyor. Özel immünoterapi dozumu almazsam sonunu göremeyeceğim; evin ipoteğini ödemezsem Claire banka ihtarını bulacak."
      }
    ],
    choices: [
      {
        text: "Aylık Bütçe, İlaç Tedavisi ve İpotek Planını Yönet (Simülasyon)",
        taskType: "budget_life",
        next: "bh_jesse_crisis"
      }
    ]
  },

  bh_jesse_crisis: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Jesse'nin Dairesi · Gece 02:40",
    title: "Sadakat mi, İmparatorluk mu?",
    bg: "night",
    leftChar: "architect",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Büyük teslimata bir saat kala kapıyı kırıp içeri girdim. Jesse aşırı stres ve uykusuzluktan masanın başına yığılmış, elindeki şifreli disk masadan sarkıyor. Kız arkadaşıyla kaçıp bu işten çıkmak için bavul toplamış."
      },
      {
        speaker: "Jesse Reyes",
        text: "Bay Vance... Yapamıyorum artık. Tuco'nun adamları her yerde, uyuyamıyorum. Payımı verin, ben çıkıyorum bu karanlıktan."
      }
    ],
    choices: [
      {
        text: "Teslimatı ertele, Jesse'yi toparla ve ona güvende olacağına söz ver (Sadakat +35)",
        effects: {
          jesseLoyalty: 35,
          ego: -10,
          cash: -10000,
          journalNote: "Jesse'yi yüzüstü bırakmadım. Bu yolda en azından tek bir gerçek dostum kaldı."
        },
        whisper: "Jesse bunu asla unutmayacak.",
        next: "bh_hank_dinner"
      },
      {
        text: "Sadece şifreli diski al ve sertçe kapıyı vurup çık: 'Benden izinsiz kimse çıkamaz.' (Ego +30)",
        effects: {
          ego: 30,
          jesseLoyalty: -35,
          cash: 25000,
          journalNote: "Duygusallığa yer yok. Jesse artık sadece bir çalışan."
        },
        whisper: "Artık tamamen Architect oldun. Jesse sana kırıldı.",
        next: "bh_hank_dinner"
      }
    ]
  },

  bh_hank_dinner: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Vance Evi · Pazar Öğleden Sonra",
    title: "Eksik Donanım Anahtarları",
    bg: "home",
    leftChar: "arthur",
    rightChar: "hank",
    timer: 8,
    timeoutTarget: "bh_hank_timeout",
    dialogue: [
      {
        speaker: "Hank Miller",
        role: "FBI SİBER SUÇLAR",
        text: "Arthur, geçen ay senin lisenin sunucu odasından kaybolan şifreleme modüllerinin seri numarası bizim çölde yakaladığımız sinyallerle eşleşti. Tesadüfe bak değil mi?"
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Hank kahvesini yudumlarken gözlerini gözlerimden ayırmıyor. Tek bir yanlış kelime her şeyi bitirir."
      }
    ],
    choices: [
      {
        text: "Gülerek: 'Sunucu odasının anahtarı okul hademesinde bile var Hank, eski öğrenciler aşırmıştır.'",
        effects: { heat: -10, ego: 10 },
        whisper: "Hank'i ustaca geçiştirdin.",
        next: "bh_victor_invite"
      },
      {
        text: "Soğukkanlılıkla: 'Kendi evimde FBI sorgusuna mı çekiliyorum Hank?'",
        effects: { heat: 18, ego: 20 },
        whisper: "Sert çıkışın Hank'in kafasında soru işareti bıraktı.",
        next: "bh_victor_invite"
      }
    ]
  },

  bh_hank_timeout: {
    chapter: "Bölüm 3: Karanlık Ağ",
    place: "Vance Evi · Pazar Öğleden Sonra",
    title: "Tereddüt",
    bg: "home",
    leftChar: "arthur",
    rightChar: "hank",
    dialogue: [
      {
        speaker: "Hank Miller",
        text: "Niye dondun kaldın enişte? Şaka yaptım yahu, senin ne işin olur siber kartellerle! Ama okulun kilitlerini değiştirin bence."
      }
    ],
    choices: [
      {
        text: "Başını salla ve konuyu değiştir",
        effects: { heat: 15 },
        whisper: "Hank sessizliğinden şüphelendi.",
        next: "bh_victor_invite"
      }
    ]
  },

  bh_victor_invite: {
    chapter: "Bölüm 4: Yeraltı Veri Merkezi",
    place: "Endüstriyel Çamaşırhane Altı · Sunucu Çiftliği",
    title: "Victor Morales'in İmparatorluğu",
    bg: "lab",
    leftChar: "architect",
    rightChar: "victor",
    hotspots: [
      {
        label: "Sıvı Soğutmalı Çekirdek Sütunu",
        x: 50,
        y: 46,
        title: "Kuantum Seviyesinde Kırma Kümesi",
        description: "Dışarıdan sıradan bir çamaşırhane gibi görünen binanın iki kat altında milyon dolarlık özel işlemci kümeleri çalışıyor."
      }
    ],
    dialogue: [
      {
        speaker: "Victor Morales",
        role: "VERİ MERKEZİ BARONU",
        text: "Gündüzleri ticari bulut sunucu kiralarım, geceleri ise küresel istihbarat ağlarını yönetirim Bay Vance. Tuco gibi amatörler gürültü çıkarır, FBI çeker. Ama siz bir sanatçısınız."
      },
      {
        speaker: "Victor Morales",
        text: "Bu yeraltı veri merkezinde üç ay boyunca Cauldron'un kurumsal sürümünü yönetin, size on beş milyon dolar ödeyeyim. Tek şartım: Sadece benimle çalışacaksınız."
      },
      {
        speaker: "Arthur",
        role: "ARCHITECT",
        text: "Böyle bir donanım... Hayatımda gördüğüm en temiz mimari. Kabul ediyorum Victor."
      }
    ],
    choices: [
      {
        text: "Yeraltı Veri Merkezinde Göreve Başla (+$150,000 Avans)",
        effects: {
          cash: 150000,
          ego: 15,
          journalNote: "Victor Morales'in yeraltı veri merkezine indim. Artık sokaklardan çıktık, en üst ligdeyiz."
        },
        next: "bh_victor_trace"
      }
    ]
  },

  bh_victor_trace: {
    chapter: "Bölüm 4: Yeraltı Veri Merkezi",
    place: "Yeraltı Veri Merkezi · Acil Alarm",
    title: "FBI İz Tarayıcısı",
    bg: "lab",
    leftChar: "architect",
    rightChar: "victor",
    phoneTrigger: {
      sender: "Lenny Brooks (Kapaklı Telefon)",
      message: "Architect dikkat et! Tuco'nun çetesi Victor'la anlaştığını duymuş, ayrıca FBI dış ağ düğümlerinden birini dinlemeye almış!",
      replies: [
        { text: "Anlaşıldı Lenny, bağlantıyı şimdi saptırıyorum.", effects: { ego: 10 } }
      ]
    },
    dialogue: [
      {
        speaker: "Victor Morales",
        text: "Dış çıkış düğümümüzde federal bir sinyal tarayıcısı belirdi Bay Vance! Eğer konumu sabitlerlerse ikimiz de biteriz."
      },
      {
        speaker: "Arthur",
        role: "ARCHITECT",
        text: "Bu Hank'in ekibi... Çekilin başımdan, bağlantıyı üç kıtadan geçen şifreli aktarma düğümlerinden saptıracağım!"
      }
    ],
    choices: [
      {
        text: "FBI İz Takibini Şifreli Düğümlerden Saptır (OPSEC Simülasyonu)",
        taskType: "trace_reroute",
        next: "bh_cartel_twist"
      }
    ]
  },

  bh_cartel_twist: {
    chapter: "Bölüm 4: Yeraltı Veri Merkezi",
    place: "Yeraltı Veri Merkezi · Gece Yarısı",
    title: "İki Ateş Arasında",
    bg: "lab",
    leftChar: "architect",
    rightChar: "victor",
    dialogue: [
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Sunucu loglarında Victor'un gizli yazışmalarını yakaladım. Sözleşmem bittiği gün beni ortadan kaldırıp Cauldron'un tüm kaynak kodunu kendi mühendislerine devretmeyi planlıyor. Tuco'nun çetesi ise dışarıda intikam için pusuda."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Önümde son bir büyük hamle var. Ya Victor ile Tuco'nun şifreli konumlarını birbirine sızdırıp iki karteli birbirine kırdıracağım, ya da paranı alıp bu gece sessizce masadan kalkacağım."
      }
    ],
    choices: [
      {
        text: "Tuco'nun çetesiyle Victor'u birbirine kırdır ve aradan sıyrıl!",
        effects: {
          ego: 30,
          heat: 15,
          journalNote: "İki devi birbirine düşürdüm. Toz duman dağıldığında ayakta sadece ben kalacağım."
        },
        whisper: "Yeraltı ağında büyük bir savaş başlattın!",
        next: "ch5_confrontation"
      },
      {
        text: "Savaşa girme, mevcut servetini al ve emekli olmaya hazırlan",
        effects: {
          ego: -15,
          journalNote: "Bu kadarı yeter. Ailem için gerekenin fazlasını kazandım, çekiliyorum."
        },
        whisper: "Zirvedeyken durmaya karar verdin.",
        next: "ch5_confrontation"
      }
    ]
  },

  ch5_confrontation: {
    chapter: "Bölüm 5: Son Hesaplaşma",
    place: "Vance Evi · Gece 03:00",
    title: "İmzalı Assembly Kitabı",
    bg: "home",
    leftChar: "architect",
    rightChar: "hank",
    dialogue: [
      {
        speaker: "Hank Miller",
        role: "FBI SİBER SUÇLAR",
        text: "Banyodaki kitapta buldum Arthur... 'Sevgili A.V.'ye, seninle kod yazmak onurdu.' Başından beri tüm ülkenin aradığı Architect öz bacanağımmış!"
      },
      {
        speaker: "Arthur",
        role: "ARCHITECT",
        text: "Benim yerimde olsaydın ne yapardın Hank? Ölüyorum ben! Geride Claire'e ve çocuklarıma bir gelecek bırakmak zorundaydım."
      },
      {
        speaker: "Hank Miller",
        text: "Şu an özel harekat sokaklarda. Tuco ve Victor'un adamları birbirine girdi. Senin için son bir karar kaldı Arthur. Ne yapacaksın?"
      }
    ],
    choices: [
      { text: "Lenny'nin adamını ara: Sahte kimlikle tüm dijital izleri silip kaç", next: "ending_disappear" },
      { text: "Ellerini kaldır ve Hank'e teslim ol: 'Aileme dokunma, her şeyi anlatacağım.'", next: "ending_confess" },
      { text: "Paravan hesapları kilitle, kimseye bulaşmadan sessizce gölgelere çekil", next: "ending_quiet_rich" },
      { text: "Tüm rakipleri sistem dışına itip Cauldron ağının tek hakimi kal", next: "ending_empire" }
    ]
  },

  ending_traced: {
    chapter: "Final",
    place: "FBI Siber Suçlar Gözaltı Merkezi",
    title: "SON: İZ SÜRÜLDÜ",
    bg: "office",
    leftChar: "arthur",
    rightChar: "hank",
    dialogue: [
      {
        speaker: "Hank Miller",
        text: "Karavandaki elektromanyetik sızıntı ve proxy hataların seni doğrudan ele verdi Arthur. Bütün sunuculara el koyduk."
      },
      {
        speaker: "Anlatıcı",
        text: "Dahi bir mimardın ama operasyon güvenliğindeki küçük çatlaklar seni mahkeme koridoruna getirdi."
      }
    ],
    choices: [{ text: "Farklı kararlarla yeniden dene", next: "start" }]
  },

  ending_disappear: {
    chapter: "Final",
    place: "New Hampshire · Bağlantısız Kulübe",
    title: "SON: YENİ KİMLİKLE FİRAR",
    bg: "night",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Anlatıcı",
        text: "Lenny'nin adamı seni sahte kimlikle karla kaplı bir dağ kulübesine kaçırdı. Ailene soğuk cüzdanlarda milyonlar bıraktın ama internete bir daha asla bağlanamadın ve onları bir daha göremedin."
      }
    ],
    choices: [{ text: "Yeniden oyna", next: "start" }]
  },

  ending_confess: {
    chapter: "Final",
    place: "Albuquerque Federal Mahkemesi",
    title: "SON: KELEPÇE VE İTİRAF",
    bg: "office",
    leftChar: "arthur",
    rightChar: "hank",
    dialogue: [
      {
        speaker: "Hank Miller",
        text: "Teslim ettiğin şifreler sayesinde hem Victor'un hem Tuco'nun ağı tamamen çökertildi. Savcılık Claire'e ve çocuklara dokunmayacak."
      },
      {
        speaker: "Anlatıcı",
        text: "Bileklerinde kelepçeyle yürürken ilk kez omuzlarındaki ağır yükün kalktığını hissettin."
      }
    ],
    choices: [{ text: "Yeniden oyna", next: "start" }]
  },

  ending_quiet_rich: {
    chapter: "Final",
    place: "Albuquerque · Sessiz Sabah",
    title: "SON: SESSİZ MİLYONER",
    bg: "home",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Bütün logları ve sunucuları erittik Bay Vance. Kimse Architect'in kim olduğunu kanıtlayamayacak. Kalan vaktinizi ailenizle geçirin."
      },
      {
        speaker: "Anlatıcı",
        text: "Zirvedeyken durmayı başardın. Paravan bilişim şirketi üzerinden aklanan servetinle ailene ömür boyu yetecek bir hayat bıraktın."
      }
    ],
    choices: [{ text: "Yeniden oyna", next: "start" }]
  },

  ending_empire: {
    chapter: "Final",
    place: "Yeraltı Veri Merkezi",
    title: "SON: GÖLGELERİN MİMARI",
    bg: "lab",
    leftChar: "architect",
    rightChar: "",
    dialogue: [
      {
        speaker: "Arthur",
        role: "ARCHITECT",
        text: "Artık bu ağda tek bir imza var. Benim imzam."
      },
      {
        speaker: "Anlatıcı",
        text: "Victor da gitti, Tuco da. Küresel ağların şifresini elinde tutan tek isim oldun ama soğuk sunucu odasında yanında oturacak tek bir dostun kalmadı."
      }
    ],
    choices: [{ text: "Yeniden oyna", next: "start" }]
  },

  // ===========================================================================
  // DAL B — TEMİZ YOL (WHITE HAT / SİLAH YAZMAYI REDDETME)
  // ===========================================================================
  wh_garage_plan: {
    chapter: "Bölüm 2: Beyaz Şapka",
    place: "Vance Garajı · Gece 02:30",
    title: "Zehri Reddetmek",
    bg: "home",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Hayır. Yirmi yıl boyunca öğrencilere sistemleri korumayı öğrettim. Öleceksem bile insanların birikimlerini çalan bir suçlu olarak ölmeyeceğim. Eğer 'Cauldron' bellek taşmasını sıfır bilgi (Zero-Knowledge) mimarisiyle kapatan evrensel yamayı yazarsam, küresel bankaların Bug Bounty programları bunun için yüz binlerce dolar öder."
      },
      {
        speaker: "Arthur",
        role: "İÇ SES",
        thought: true,
        text: "Ama önce bu ayı atlatmam lazım. Banka ipoteği ve ilaç masrafları kapıda bekliyor."
      }
    ],
    choices: [
      {
        text: "Bütçeni, İlaç Tedavini ve Gece Mesaini Planla (Simülasyon)",
        taskType: "budget_life",
        next: "wh_jesse_recruit"
      }
    ]
  },

  wh_jesse_recruit: {
    chapter: "Bölüm 2: Beyaz Şapka",
    place: "Güney Vadisi · Eski Bilgisayar Tamirhanesi",
    title: "Temiz Bir Ortaklık",
    bg: "night",
    leftChar: "arthur",
    rightChar: "jesse",
    phoneTrigger: {
      sender: "Jesse Reyes (Kapaklı Telefon)",
      message: "Bay Vance, dediğiniz gibi izole test sunucularını kurdum. Ama yeraltı forumlarında Tuco'nun adamları 'bu hoca kırılmaz bir banka açığı yazmış' diye dedikodu çıkarmış!",
      replies: [
        { text: "Kimseye tek kelime etme Jesse, yamayı izole ağda test edelim.", effects: { jesseLoyalty: 15 } }
      ]
    },
    dialogue: [
      {
        speaker: "Jesse Reyes",
        role: "ESKİ ÖĞRENCİ",
        text: "Ciddi misiniz Bay Vance? Yani kimseyi hacklemeyeceğiz, bankaların açığını kapatıp resmi ödül parası mı alacağız? İlk defa FBI kapıyı kıracak korkusu olmadan kod yazacağım!"
      },
      {
        speaker: "Arthur",
        text: "Aynen öyle Jesse. Senin donanım ve ağ bilgine güveniyorum. Gel, bu yamayı birlikte kusursuzlaştıralım."
      }
    ],
    choices: [
      {
        text: "Jesse ile el sıkış ve izole test sunucusunu kur",
        effects: {
          jesseLoyalty: 25,
          journalNote: "Jesse'yi karanlık forumlardan çekip yasal siber güvenlik projeme ortak ettim."
        },
        whisper: "Jesse sana minnettar. Temiz ortaklık kuruldu.",
        next: "wh_test_network"
      }
    ]
  },

  wh_test_network: {
    chapter: "Bölüm 2: Beyaz Şapka",
    place: "Vance Garajı · İzole Test Ağı",
    title: "Canlı Trafik Doğrulaması",
    bg: "lab",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Hocam simülasyon düğümleri hazır! Banka sunucularının işlem hızını düşürmeden yamayı üç aktarma noktasında birden kilitlememiz lazım."
      }
    ],
    choices: [
      {
        text: "İzole Test Ağında Güvenlik Yaması Doğrulamasını Başlat (Simülasyon)",
        taskType: "trace_reroute",
        next: "wh_david_sabotage"
      }
    ]
  },

  wh_david_sabotage: {
    chapter: "Bölüm 3: Kurumsal Sabotaj",
    place: "Santa Fe · Sterling Cybernetics Hukuk Odası",
    title: "Patent Kumpası",
    bg: "office",
    leftChar: "arthur",
    rightChar: "david",
    hotspots: [
      {
        label: "Avukat İhtar Dosyası",
        x: 56,
        y: 50,
        title: "Fikri Mülkiyet İhlali İddiası",
        description: "David Sterling, 20 yıl önceki şirket sözleşmesindeki belirsiz bir maddeyi bahane ederek Arthur'un yeni yamasının satışını durdurmaya çalışıyor."
      }
    ],
    dialogue: [
      {
        speaker: "David Sterling",
        role: "ESKİ ORTAK & CEO",
        text: "Kulağıma geldi Arthur... Bankalara sunacağın güvenlik yamasının temeli yıllar önce bizim şirkette kurduğun algoritmaya dayanıyormuş. Eğer yamayı bana devretmezsen avukatlarım ödül sürecini yıllarca mahkemede kilitler."
      },
      {
        speaker: "Arthur",
        text: "Önce sadaka teklif ettin, reddedince şimdi de emeğime çökmeye mi çalışıyorsun David? Bu yamada senin şirketinden tek bir satır bile yok!"
      }
    ],
    choices: [
      {
        text: "Teknik kanıtları ve zaman damgalarını bağımsız hakem heyetine gönder (+$15,000 Ön Hibe)",
        effects: {
          cash: 15000,
          ego: 10,
          journalNote: "David'in patent blöfünü kriptografik zaman damgalarıyla çürüttüm."
        },
        whisper: "David'in hukuki tuzağını boşa çıkardın!",
        next: "wh_tuco_raid"
      },
      {
        text: "David'in yüzüne karşı: 'Mahkemede görüşürüz David, ama önce şu maskeni düşüreceğim.'",
        effects: { ego: 18 },
        whisper: "David geri adım attı ama sana diş biliyor.",
        next: "wh_tuco_raid"
      }
    ]
  },

  wh_tuco_raid: {
    chapter: "Bölüm 3: Yanlış Anlaşılma",
    place: "Vance Garajı · Gece Baskını",
    title: "Tuco'nun Yanılgısı",
    bg: "night",
    leftChar: "arthur",
    rightChar: "tuco",
    timer: 8,
    timeoutTarget: "wh_tuco_timeout",
    dialogue: [
      {
        speaker: "Tuco Vega",
        role: "BOTNET BARONU",
        text: "Bana bak ihtiyar! Bütün karanlık ağ senin kırılmaz bir banka açığı yazdığını konuşuyor! Ya o kaynak kodunu bana verirsin ya da bu garajı başına yıkarım!"
      },
      {
        speaker: "Arthur",
        text: "Tuco, ekrandaki mimariye iyi bak! Burada tek satır saldırı aracı yok! Bu senin botnet ağını da çökerten savunma yaması!"
      }
    ],
    choices: [
      {
        text: "Tezgahtaki yüksek voltajlı EMP bobinini tetikleyip Tuco'nun cihazlarını yak ve Hank'e konum at",
        effects: {
          ego: 10,
          journalNote: "Donanım bilgimi kullanarak Tuco'yu püskürttüm ve FBI'a ihbar gönderdim."
        },
        whisper: "EMP darbesi Tuco'yu şaşkına çevirdi!",
        next: "wh_hank_alliance"
      }
    ]
  },

  wh_tuco_timeout: {
    chapter: "Bölüm 3: Yanlış Anlaşılma",
    place: "Vance Garajı · Gece Baskını",
    title: "Jesse'nin Müdahalesi",
    bg: "night",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Eğilin Bay Vance! Ana şalteri indirip sigorta panosunu patlattım, karanlıkta dışarı kaçtılar! Ama Hank'i hemen aramamız lazım!"
      }
    ],
    choices: [
      {
        text: "Jesse'ye teşekkür et ve Hank ile temasa geç",
        effects: { jesseLoyalty: 15 },
        next: "wh_hank_alliance"
      }
    ]
  },

  wh_hank_alliance: {
    chapter: "Bölüm 4: Ortak Operasyon",
    place: "Tohajiilee Çölü · FBI Mobil Komuta",
    title: "Sinyal Tuzağı",
    bg: "desert",
    leftChar: "arthur",
    rightChar: "hank",
    dialogue: [
      {
        speaker: "Hank Miller",
        role: "FBI SİBER SUÇLAR",
        text: "Helal olsun enişte! Meğer aylardır karanlık ağın peşinde olduğu o yamayı garajda yazan senmişsin. Tuco'nun botnet sunucularını tek seferde düşürmek için şu Faraday sinyal tuzağını dengelemen gerekiyor!"
      }
    ],
    choices: [
      {
        text: "FBI Komuta Aracında Sinyal Tuzağını Yönet (Simülasyon)",
        taskType: "faraday_grid",
        effects: {
          journalNote: "Hank ile omuz omuza çalışıp Tuco'nun siber suç ağını çökerttik."
        },
        next: "wh_summit"
      }
    ]
  },

  wh_summit: {
    chapter: "Bölüm 4: Temiz Miras",
    place: "Albuquerque · Küresel Güvenlik Zirvesi",
    title: "Üç Temiz Gelecek",
    bg: "desert",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Jesse Reyes",
        text: "Bay Vance, başardık! Tuco tutuklandı, David'in davası düştü. Üç büyük finans kuruluşu derlediğimiz sıfır bilgi güvenlik yamasının lisansı için üç yüz elli bin dolar ödül onayladı!"
      },
      {
        speaker: "Arthur",
        text: "Tek bir insanın bile hayatını karartmadan buraya geldik Jesse. Şimdi bu mirasla ne yapacağımıza karar verme zamanı."
      }
    ],
    choices: [
      {
        text: "Lisansı devret, borçları kapat ve tamamen ailene ve tedavine odaklan",
        effects: { cash: 350000 },
        next: "ending_honorable"
      },
      {
        text: "Jesse ile birlikte kendi bağımsız siber güvenlik şirketini kur",
        effects: { cash: 220000 },
        next: "ending_clean_company"
      },
      {
        text: "Büyük ödülü reddet ve yamayı tüm dünyaya ücretsiz Açık Kaynak (Open Source) yayınla",
        effects: { ego: -20 },
        next: "ending_open_source"
      }
    ]
  },

  ending_honorable: {
    chapter: "Final",
    place: "Albuquerque · Yeni Sabah",
    title: "SON: ONURLU MİRAS",
    bg: "home",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Anlatıcı",
        text: "Tek satır bile yasa dışı kod satmadan evinin ipoteğini kapattın ve özel tedavini karşıladın. Claire'e her şeyi anlattın; gözlerindeki gurur çektiğin bütün acılara değdi."
      }
    ],
    choices: [{ text: "Farklı yolları denemek için yeniden başla", next: "start" }]
  },

  ending_clean_company: {
    chapter: "Final",
    place: "Vance & Reyes Güvenlik Laboratuvarı",
    title: "SON: TEMİZ ORTAKLIK",
    bg: "desert",
    leftChar: "arthur",
    rightChar: "jesse",
    dialogue: [
      {
        speaker: "Anlatıcı",
        text: "Jesse yeraltı forumlarından tamamen kopup baş güvenlik mühendisin oldu. İkiniz birlikte sıfırdan saygın bir siber güvenlik şirketi kurdunuz. Adın suç dosyalarında değil, güvenlik konferanslarında anıldı."
      }
    ],
    choices: [{ text: "Farklı yolları denemek için yeniden başla", next: "start" }]
  },

  ending_open_source: {
    chapter: "Final",
    place: "Küresel İnternet Ağı · Ertesi Sabah",
    title: "SON: ÖZGÜR KODUN MİMARI",
    bg: "lab",
    leftChar: "arthur",
    rightChar: "",
    dialogue: [
      {
        speaker: "Anlatıcı",
        text: "Yamanın tüm kaynak kodunu ücretsiz açık kaynak olarak yayınladın. David Sterling'in güvenlik tekeli bir gecede çöktü; dünyanın dört bir yanından geliştiriciler ve kurumlar tedavin için bağış kampanyası başlattı. Milyoner olmadın ama adını tarihe temiz harflerle kazıdın."
      }
    ],
    choices: [{ text: "Farklı yolları denemek için yeniden başla", next: "start" }]
  }
};