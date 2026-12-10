"use strict";
// Her anahtar bir sahne. Seçeneğin ikinci değeri gidilecek sahnenin anahtarı.
const story = {
  start: {
    place: "19.55 · Okulun sinema salonu",
    title: "Kayıp Yirmi Saniye",
    lines: [
      "Sen Duru’sun. Kardeşin Can’la ilk kısa filminizi çektiniz. Perdede Can sahneye çıkıyor. Salondan bir kahkaha yükseliyor. Yanındaki koltuk birden boş.",
      "Can’ın peşinden kalkarken neyin eksik olduğunu anlıyorsun. O kahkaha çekim günü kaydedilmişti. Mukavva ejderhanın kafası çorba tenceresine düşünce herkes gülmüştü. Filmde tencereyi gösteren yirmi saniye yok. Şimdi herkes Can’a gülmüş gibi.",
      "Ödüller beş dakika sonra açıklanacak. Önce kiminle konuşacaksın?"
    ],
    choices: [
      ["Fuayeye çık, Can’ı bul", "fuaye"],
      ["Gösterim odasına git, hangi kopyanın oynadığını sor", "kabin"]
    ]
  },
  fuaye: {
    place: "19.56 · Fuaye",
    title: "İki bilet",
    lines: [
      "Can biletini ortadan ikiye katlıyor. Sonra bir daha. “Öğretmenime de yer ayırdım,” diyor. İçeriden alkış gelince gözünü kapıya çeviriyor.",
      "“İstersen doğrusunu gösterelim,” diyorsun. Başını sallıyor. “Beni bir daha o perdeye çıkarma. Ama öğretmenim de öyle bilmesin.”"
    ],
    // İlk alıştırma: Can’ın kendi sözünü seçebileceği bir yol ekle.
    choices: [["Can’ın izniyle öğretmenini fuayeye çağır", "bilet"]]
  },
  kabin: {
    place: "19.57 · Gösterim odası",
    title: "İki kopya",
    lines: [
      "Masada iki bellek var. Üzerlerinde aynı el yazısı: “12.20” ve “12.00”. Gösterim görevlisi kısasını çıkarıp avucuna bırakıyor. “Festival on iki dakika kabul ediyor. Kurgu ekibinden Ece bunu getirdi.”",
      "Kapıda Ece beliriyor. “Tencerenin düştüğü yeri ben kestim,” diyor. “Kahkahanın nerede kaldığını şimdi duydum.”"
    ],
    choices: [
      ["Ece’ye, Can’a ne söylemek istediğini sor", "itiraf"],
      ["Ece ile uzun kaydı izle", "ilkKopya"]
    ]
  },
  bilet: {
    place: "20.00 · Fuaye",
    title: "Biletin arkası",
    lines: [
      "Öğretmeni yanınıza gelince Can biletin arkasına koca kulplu bir tencere çiziyor. İçinden çıkan ejderhaya iki çapraz göz ekliyor. İlk kez gülümsüyor.",
      "“Güldükleri yer burasıydı,” diyor. Öğretmeni bileti ceketinin cebine koyuyor. “Bunun tamamını bir gün bana gösterir misin?” Can önce sana bakıyor. “Evde,” diyor. “Patlamış mısırı da ben yaparım.”"
    ]
  },
  itiraf: {
    place: "20.00 · Salon kapısı",
    title: "Kapıyı kim açacak?",
    lines: [
      "Ece elindeki ödül konuşmasını ters çeviriyor. Arkasına iki kelime yazıyor: “Ben kestim.” Sonra kâğıdı cebine koyuyor. “Herkese anlatmadan önce Can’a söylemem gerek.”",
      "Kapıyı onun için aralıyorsun. Ece içeri tek başına giriyor. Sunucu ekibinizin adını ikinci kez okurken ikinizin de sahnede olmaması ilk defa doğru geliyor."
    ]
  },
  ilkKopya: {
    place: "19.59 - Gösterim Odası",
    title: "Tencerenin Sapı",
    lines: [
      "Ece uzun kaydı açıyor. Ejderha tencereye düşüyor. Görüntüyü durdurunca sapın ucunda Can'ın parmaklarını görüyorsun.",

      "Can kapıdan başını uzatıyor. “Onu ben devirdim zaten. Üç kere denedik.” Sandalyeyi çekip yanınıza oturuyor. “Bu sefer başından izleyelim.”"
    ]
  },
};
