(() => {
  const OPS_SAVE_KEY = "cauldron_cartel_ops_v1";

  //
  ====================================================================
  //1.Oyun Durumu Ve Veri Tabloları
  //
  ====================================================================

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
merketPrices:{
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
completedMissions[],
crewTrust:{
    cio:65,
    savas:45,
    anafor:55,
    seyfi:30,
    leyla:80,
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
        id:"eferdin",
        name:"Saf Eferdin Bidonu (5L)",
        type:"Hammadde",
        desc:"Mavi Ateş sentezinin ana bileşeni. Eczane depolarından el altından çıkarılır."
    },
    {
        id:"fosfor",
        name:"Kırmızı Fosfor Paketi",
        type:"Hammadde",
        desc:"Reaksiyon hıznı artırır."
    }
]
