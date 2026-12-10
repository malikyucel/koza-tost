// =====================================================================
//  MENÜ VERİSİ — Sadece bu dosyayı düzenleyerek menüyü değiştirebilirsin.
//  - Fiyatı değiştirmek için "price" sayısını değiştir.
//  - Ürün bittiyse  available: false  yaz (fiyatın üstü çizilir, "bitti" yazar).
//  - "note" isteğe bağlı: ürün adının yanında küçük not, örn. "en çok satan".
//  - "img" isteğe bağlı: images/ klasörüne koyduğun fotoğrafın yolu, örn. "images/burger.jpg".
//    Fotoğraf yoksa hiçbir şey gösterilmez, sorun değil.
// =====================================================================

window.SHOP = {
  name: "Lezzet Durağı",
  phone: "0555 555 55 55",
  hours: "Her gün 11:00 – 02:00",
  address: "Örnek Mah. Lezzet Sk. No:1",
  currency: "₺"
};

window.MENU = [
  {
    category: "Burgerler",
    items: [
      { name: "Klasik Burger", desc: "120 g dana köfte, marul, domates, turşu, özel sos", price: 220 },
      { name: "Cheeseburger", desc: "120 g dana köfte, çedar, karamelize soğan", price: 245 },
      { name: "Double Burger", desc: "2 × 120 g dana köfte, çift çedar, turşu", price: 310 },
      { name: "Tavuk Burger", desc: "Çıtır tavuk göğsü, lahana salatası, ranch sos", price: 195 },
      { name: "Acılı Burger", desc: "Jalapeño, acı sos, biber turşusu", price: 235 }
    ]
  },
  {
    category: "Dürüm ve Döner",
    items: [
      { name: "Tavuk Dürüm", desc: "Lavaşta tavuk döner, patates, turşu", price: 160 },
      { name: "Et Dürüm", desc: "Lavaşta et döner, soğan, domates", price: 210, note: "en çok satan" },
      { name: "Tavuk Döner Porsiyon", desc: "Pilav, patates ve salatayla", price: 230 },
      { name: "İskender", desc: "Pide üstünde et döner, tereyağı, yoğurt", price: 290 }
    ]
  },
  {
    category: "Yanına",
    items: [
      { name: "Patates Kızartması", desc: "Orta boy", price: 75 },
      { name: "Soğan Halkası", desc: "8 adet", price: 85 },
      { name: "Tavuk Nugget", desc: "6 adet, ballı hardal sosla", price: 110 },
      { name: "Çıtır Kanat", desc: "6 adet, barbekü sosla", price: 140 }
    ]
  },
  {
    category: "Menüler",
    items: [
      { name: "Burger Menü", desc: "Klasik Burger, patates, kutu içecek", price: 295 },
      { name: "Dürüm Menü", desc: "Tavuk Dürüm, patates, ayran", price: 225 },
      { name: "Çocuk Menü", desc: "Mini burger, küçük patates, meyve suyu", price: 180 }
    ]
  },
  {
    category: "İçecekler",
    items: [
      { name: "Kola", desc: "33 cl", price: 50 },
      { name: "Ayran", desc: "30 cl", price: 35 },
      { name: "Su", desc: "50 cl", price: 15 },
      { name: "Limonata", desc: "Kendimiz yapıyoruz, 40 cl", price: 60 },
      { name: "Milkshake", desc: "Çikolata, çilek ya da vanilya", price: 95, available: false }
    ]
  },
  {
    category: "Tatlı",
    items: [
      { name: "Sufle", desc: "Sıcak servis", price: 90 },
      { name: "Fırın Sütlaç", price: 70 }
    ]
  }
];
