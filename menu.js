// =====================================================================
//  MENÜ VERİSİ — Sadece bu dosyayı düzenleyerek menüyü değiştirebilirsin.
//  - Fiyatı değiştirmek için "price" sayısını değiştir.
//  - Ürünü geçici kaldırmak için  available: false  yaz (listede "Tükendi" görünür).
//  - "badge" isteğe bağlı: "Yeni", "Acılı", "Popüler" gibi kısa etiket.
//  - "img" isteğe bağlı: images/ klasörüne koyduğun fotoğrafın yolu, örn. "images/burger.jpg".
//    Fotoğraf yoksa "emoji" gösterilir.
// =====================================================================

window.SHOP = {
  name: "Lezzet Durağı",
  slogan: "Hızlı, sıcak, taze",
  phone: "0555 555 55 55",
  hours: "Her gün 11:00 – 02:00",
  address: "Örnek Mah. Lezzet Sk. No:1",
  currency: "₺"
};

window.MENU = [
  {
    category: "Burgerler",
    icon: "🍔",
    items: [
      { name: "Klasik Burger", desc: "120 g dana köfte, marul, domates, turşu, özel sos", price: 220, emoji: "🍔", badge: "Popüler" },
      { name: "Cheeseburger", desc: "120 g dana köfte, çedar peyniri, karamelize soğan", price: 245, emoji: "🧀" },
      { name: "Double Burger", desc: "2 × 120 g dana köfte, çift çedar, turşu", price: 310, emoji: "🍔" },
      { name: "Tavuk Burger", desc: "Çıtır tavuk göğsü, coleslaw, ranch sos", price: 195, emoji: "🐔" },
      { name: "Acılı Burger", desc: "Jalapeño, acı sos, biber turşusu", price: 235, emoji: "🌶️", badge: "Acılı" }
    ]
  },
  {
    category: "Dürüm & Döner",
    icon: "🌯",
    items: [
      { name: "Tavuk Dürüm", desc: "Lavaşta tavuk döner, patates, turşu", price: 160, emoji: "🌯" },
      { name: "Et Dürüm", desc: "Lavaşta et döner, soğan, domates", price: 210, emoji: "🌯", badge: "Popüler" },
      { name: "Tavuk Döner Porsiyon", desc: "Pilav, patates ve salata ile", price: 230, emoji: "🍛" },
      { name: "İskender", desc: "Pide üzerinde et döner, tereyağı, yoğurt", price: 290, emoji: "🥩" }
    ]
  },
  {
    category: "Yan Ürünler",
    icon: "🍟",
    items: [
      { name: "Patates Kızartması", desc: "Orta boy, çıtır", price: 75, emoji: "🍟" },
      { name: "Soğan Halkası", desc: "8 adet, sos ile", price: 85, emoji: "🧅" },
      { name: "Tavuk Nugget", desc: "6 adet, ballı hardal sos", price: 110, emoji: "🍗" },
      { name: "Çıtır Kanat", desc: "6 adet, barbekü sos", price: 140, emoji: "🍗", badge: "Yeni" }
    ]
  },
  {
    category: "Menüler",
    icon: "🍱",
    items: [
      { name: "Burger Menü", desc: "Klasik Burger + patates + içecek", price: 295, emoji: "🍱", badge: "Avantajlı" },
      { name: "Dürüm Menü", desc: "Tavuk Dürüm + patates + ayran", price: 225, emoji: "🍱" },
      { name: "Çocuk Menü", desc: "Mini burger + küçük patates + meyve suyu", price: 180, emoji: "🧒" }
    ]
  },
  {
    category: "İçecekler",
    icon: "🥤",
    items: [
      { name: "Kola", desc: "33 cl kutu", price: 50, emoji: "🥤" },
      { name: "Ayran", desc: "30 cl", price: 35, emoji: "🥛" },
      { name: "Su", desc: "50 cl", price: 15, emoji: "💧" },
      { name: "Limonata", desc: "Ev yapımı, 40 cl", price: 60, emoji: "🍋" },
      { name: "Milkshake", desc: "Çikolata / Çilek / Vanilya", price: 95, emoji: "🥤", available: false }
    ]
  },
  {
    category: "Tatlılar",
    icon: "🍰",
    items: [
      { name: "Sufle", desc: "Sıcak çikolatalı", price: 90, emoji: "🍫" },
      { name: "Sütlaç", desc: "Fırın sütlaç", price: 70, emoji: "🍮" }
    ]
  }
];
