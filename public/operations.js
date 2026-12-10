"use strict";

(() => {
const OPS_SAVE_KEY = "cauldron_cartel_ops_v1";

  //

  //1.Oyun Durumu Ve Veri Tabloları
  //


const opsState = {
    day: 1,
    reputation: 10,
    totalCookedGrams: 150,
    activeTab: "market",
    inventory: {
    efedrin: 2,
    fosfor: 1,
    katalizor: 1,
    mavi_parti: 1
    },
marketPrices:{
    efedrin:3200,
    fosfor:4500,
    katalizor:6800,
    mavi_parti:22000
},

priceHistory:{
    efedrin:[3000,3100,2900,2400,3200],
    fosfor:[4200,4600,4800,4400,4500],
    katalizor:[6500,6200,7100,6900,6800],
    mavi_parti:[19000,20500,21000,23500,22000]
},
marketNews:"Adana piyasası sakin. Limandan yeni hammadde sevkiyatı bekleniyor",
completedMissions: [],
crewTrust:{
    cio:65,
    savas:45,
    leyla:80,
    anafor: 0,
    seyfi: 0,
},

interrogation:{
    active:false,
    questionIndex:0,
    bpm:78,
    suspicionPoints:0,
    calming:false,
    log:[]
    }
};

const ITEMS_META=[
    {
        id:"efedrin",
        name:"Saf Eferdin Bidonu (5L)",
        type:"Hammadde",
        desc:"Mavi Ateş sentezinin ana bileşeni. Eczane depolarından el altından çıkarılır."
    },
    {
        id:"fosfor",
        name:"Kırmızı Fosfor Paketi",
        type:"Hammadde",
        desc:"Reaksiyon hıznı artırır.Sanayideki kaynak atölyelerinden temin edilir"

    },
    {
        id:"katalizor",
        name:"Mavi Kristal Katalizör",
        type:"Nadir Hammade",
        desc:"Üründe o meşhur %99.1 berraklığını ve buz mavisi rengini veren gizli bileşen."

    },
    {
        id:"mavi_parti",
        name:"Hazır Mavi Ateş(100g)",
        type:"Bitmiş Ürün",
        desc:"Sokakta veya Seyfi Dayı'nın adamlarına doğrudan okutulmaya hazır saf kristal"
    }
];
const MARKET_NEWS_POOL=[
    {
        text:"Mersin Limanı'nda gümrük denetimi skılaştı!Efedrin fiyatları tavan yaptı",
        mods:{efedrin:1.45,fosfor:1.05,katalizor:1.1,mavi_parti:1.15}
    },
    {
        text:"Hürriyet Mahllesi'nde torbacılar yakalandı.Sokakta saf mala talep patladı!",
        mods:{efedrin:0.95,fosfor:1.0,katalizor:1.05,mavi_parti:1.38}
    },
    {
        text:"Yeşiloba Sanayi'ye yüklü kimyasal girişi oldu. Hammadde fiyatları düştü.",
        mods:{efedrin:0.75,fosfor:0.72,katalizor:0.85,mavi_parti:0.95}
    },
    {
        text:"Seyfi Dayı piyasadaki sahte malları toplattı. Saf Mavi Ateş altın değerinde!",
        mods:{efedrin:1.1,fosfor:1.1,katalizor:1.25,mavi_parti:1.45}
    },
    {
        text:"Narkotik gece devriyelerini artırdı. Alıcıları tedirgin,fiyatlar gevşedi. ",
        mods:{efedrin:0.9,fosfor:0.9,katalizor:0.95,mavi_parti:0.82}
    }
];

// ===========================================================================
// 2. MÜRETTEBAT & RACON GÖREVLERİ 
// ===========================================================================

const CREW_MISSIONS=[
    {
        id:"m_cio_1",
        character:"Cio",
        role:"Ortak//Hürriyet Mahallesi",
        title:"Eski Okul Arkadşının İhbarı",
        desc:"Cio mahallede eski bir tanıdığım Narkotike muhbirlik yaptığını duydu.Adam konuşmadan susturlması ya da şehirden gönderilmesi lazım.",
        cost:4000,
        rewardCash:11000,
        repGain:12,
        trustKey:"cio",
        trustGain:15,
        heatGain:5,
        outcomeText:"Cio meseleyi gürltü çıkarmadan çözdü. Muhbir gece otobüsüyle Adana!yı terk etti."

    },
    {
        id:"m_savas_1",
        character:"Savaş",
        role:"DAĞITIM// MAHALLE RACONU",
        title:"Yüreğir Köprüsü Gece BAskını",
        desc:"Karşı yakadaki rakip grup Savaş!ın kuryelerinin önünü kesip mallara çökmüş.Savaş tezgahı geri almak için destek istiyor.",
        cost:8000,
        rewardCash:24000,
        repGain:20,
        trustKey:"savas",
        trustGain:18,
        heatGain:12,
        outcomeText:"Gece yarısı baskınıyla emanetler geri alındı. Yüreğir'de artık herkes Hoca adını konuşuyor"

    },
    {
        id:"m_anafor_1",
        character:"Anafor",
        role:"Aracı//Eski Avukat",
        title:"Emniyet Arşivinden Dosya Silme",
        desc:"Anafor'un adliyede tanıdığı bir katip,okul deposundan kaybolan kimyasal tutanağının sümen altı etmek için avanta istiyor.",
        cost:12000,
        rewardCash:0,
        repGain:8,
        trustKey:"anafor",
        trustGain:15,
        heatGain:-25,
        outcomeText:"Tutanak arşivde 'yanlış tasnif' olarak kayboldu. Hakan'ın elindeki en somut ipucu yok edildi."
    },
    {
        id:"m_seyfi_1",
        character:"Seyfi Dayı ",
        role:"Büyük Patron// Kozan Yolu",
        title:"Özel VIP Parti(200g Saf Kristal)",
        desc:"Seyfi Dayı şehir dışından gelen misafirleri için kusursuz özel bir parti istiyor.Ödemesi Peşin ve yüklü",
        cost:15000,
        rewardCash:48000,
        repGain:28,
        trustKey:"seyfi",
        trustGain:20,
        heatGain:8,
        outcomeText:"Seyfi Dayı malı görünce tespihi masaya bıraktı:'Sen bu işin pirisin Hoca.'"
    },
    {
        id:"m_leyla_1",
        character:"Leyla",
        role:"Aile//Seyhan",
        title:"Özel Hastane ve Bebek Hazırlığı",
        desc:"Leyla'ya belli etmeden Anafor üzerinden 'üniversite danışmalık ikramiyesi'adı altında özel hastane masrafları yatır",
        cost:18000,
        rewardCash:0,
        repGain:5,
        trustKey:"leyla",
        trustGain:25,
        heatGain:-5,

        outcomeText:"Leyla gözleri dolarak boynuna sarıldı. En azından evde her şey yolunda görünüyor."

    }
];
  // ===========================================================================
  // 3. BAŞKOMİSER HAKAN SORGU SENARYOLARI (POLİGRAF / NABIZ DÜELLOSU)
  // ===========================================================================

const INTERROGATION_QUESTIONS=[
    {
        q:"Başkomiser Hakan: 'Enişte, geçen hafta senin okulun kimya deposunda üç tane damıtma balonu ve sülfürik asit eksilmiş.Anahtar sadece sende varmış,ne diyorsun?",
        options:[
            {
                text:"Gülümseyerek:'Hakan,yirmi yıllık öğretmene hırsız mı diyorsun? Öğrenciler deneyde kırıp korkudan saklamıştır.",
                bpmDelta:-6,
                suspicion:0,
                reply:"Hakan kahkaha attı:'Haklısın be enişte, bizim meslek paranoyak yaptı beni'"
            },
            {
                text:"Gergin bir şekilde: 'Bana ne soruyorsun Hakan, okulun bekçisine sor!'",
                bpmDelta:18,
                suspicion:2,
                reply:"Hakan gözlerini kıstı 'Niye bu kadar parladın enişte? Alt tarafı bir soru sorduk.'"

            },
            {
                text:"Soğukkanlılıkla:'İstersen yarın gelip depodki kırık cam tutanaklarına birlikte bakalım.'",
                bpmDelta:-10,
                suspicion:-1,
                reply:"Hakan başını salladı:'Eyvallah hocam,gerek kalmadı."
            }
        ]
    },
    {
        q:"Başkomiser Hakan:'Hürriyet'te yakaladığımız bir torbacı, malı pişiren adama Hoca dediklerini söyledi.Üstelik adam kimyayı su gibi biliyormuş...'",
        options:[
            {
                text:"Adana'da lakabı Hoca olan yüz tane adam vardır Hakan, her sakallıyı deden sanma.'",
                bpmDelta:-4,
                suspicion:0,
                reply:"Hakan sigarasında derin bir nefes çekti:'Orası da doğru, sokakta herkes birbirine hoca diyor.'"
            },
            {
                text:"Yutkunarak:'Ben...ben nereden bileyin o adamları Hakan, hiç işim olmaz.'",
                bpmDelta:22,
                suspicion:2,
                reply:"Hakan alanındaki ter damlasına baktı:'Klima açık ama sen terliyorsun enişte?'"
            },
            {
                text:"Kimyayı bilen biri olsaydı şimdiye kadar çoktan izini kaybettirirdi,yakalanmazdı.'",
                bpmDelta:6,
                suspicion:1,
                reply:"Hakan kaşlarını çattı:'Adamı övüyor musun enişte?'"
            }
        ]
    },
    {
        q:"Başkomiser Hakan:'Son bir şey... Geçen gece telefon sinyalin Karataş Yolu'ndaki portakal behçelerinin orada baz istasyonu vermiş. Gece iki de ne işin vardı orada?'", 

    options:[
        {
            text:"Uyku tutmadı Hakan, arabaya atlayıp hava almaya çıktım. Hastalık stresi işte...'",
            bpmDelta:-8,
            suspicion:0,
            reply:"Hakan'ın yüz yumuşadı:'Ah be enişte, keşke bana haber verdeydin, birlikte çıkardık'"
        },
        {
            text:"Telefonumu okulda unutmuşum, ertesi sabah aldım.'",
            bpmDelta:16,
            suspicion:2,
            reply:"Hakan sertçe:'Okul Seyhan'da enişte,sşnyal Karataş'tan gelmiş!'"
        },
        {
            text:"Eski bir öğrencimin başı dertteydi, ona nasihat vermeye gittim.'",
            bpmDelta:4,
            suspicion:1,
            reply:"Hakan not defterini kapattı: Bu iyi niyetin bir gün başına iş açacak Kemal."
        }
    ]
}
];
})();
