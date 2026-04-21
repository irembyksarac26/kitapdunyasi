/**
 * @file data.js
 * @description Uygulamanın veri kaynağı (SAP ABAP Tabloları Simülasyonu).
 * 11 tablo: countries, states, cities, streets, addresses, authors, publishers, books, customers, orders, orderItems.
 */

export const countries = [
  { id: 'TR', name: 'Türkiye' }
];

export const states = [
  { id: '26', countryId: 'TR', name: 'Eskişehir' },
  { id: '34', countryId: 'TR', name: 'İstanbul' },
  { id: '06', countryId: 'TR', name: 'Ankara' },
  { id: '35', countryId: 'TR', name: 'İzmir' },
  { id: '07', countryId: 'TR', name: 'Antalya' },
  { id: '16', countryId: 'TR', name: 'Bursa' }
];

export const cities = [
  { id: 'T1', stateId: '26', name: 'Tepebaşı' },
  { id: 'O1', stateId: '26', name: 'Odunpazarı' },
  { id: 'K1', stateId: '34', name: 'Kadıköy' },
  { id: 'B1', stateId: '34', name: 'Beşiktaş' },
  { id: 'C1', stateId: '06', name: 'Çankaya' },
  { id: 'K2', stateId: '35', name: 'Konak' },
  { id: 'F1', stateId: '07', name: 'Finike' },
  { id: 'N1', stateId: '16', name: 'Nilüfer' }
];

export const streets = [
  { id: 'S1', cityId: 'T1', name: 'Atatürk Bulv.' },
  { id: 'S2', cityId: 'O1', name: 'Cumhuriyet Cad.' },
  { id: 'S3', cityId: 'K1', name: 'Bağdat Cad.' },
  { id: 'S4', cityId: 'B1', name: 'Barbaros Bulv.' },
  { id: 'S5', cityId: 'C1', name: 'Tunalı Hilmi' },
  { id: 'S6', cityId: 'K2', name: 'Kordon' },
  { id: 'S7', cityId: 'F1', name: 'Sahil Yolu' },
  { id: 'S8', cityId: 'N1', name: 'Fethiye Cad.' }
];

export const addresses = [
  { id: 'ADDR1', streetId: 'S1', doorNo: '26', floor: '3' },
  { id: 'ADDR2', streetId: 'S2', doorNo: '10', floor: '1' },
  { id: 'ADDR3', streetId: 'S3', doorNo: '150', floor: '5' },
  { id: 'ADDR4', streetId: 'S4', doorNo: '88', floor: '2' },
  { id: 'ADDR5', streetId: 'S5', doorNo: '12', floor: 'Giriş' },
  { id: 'ADDR6', streetId: 'S6', doorNo: '44', floor: '4' },
  { id: 'ADDR7', streetId: 'S7', doorNo: '5', floor: 'Zemin' },
  { id: 'ADDR8', streetId: 'S8', doorNo: '19', floor: '2' }
];

export const authors = [
  { id: 'A1', name: 'Orhan Pamuk', award: 'Nobel Ödüllü', bio: 'Türk edebiyatının dünyaca ünlü kalemlerinden.', img: 'https://picsum.photos/seed/orhan/200/200' },
  { id: 'A2', name: 'Elif Şafak', award: '', bio: 'Modern edebiyatın güçlü seslerinden.', img: 'https://picsum.photos/seed/elif/200/200' },
  { id: 'A3', name: 'Sabahattin Ali', award: 'Klasik', bio: 'Türk edebiyatının unutulmaz ismi.', img: 'https://picsum.photos/seed/sabahattin/200/200' },
  { id: 'A4', name: 'Doğan Cüceloğlu', award: 'Psikolog', bio: 'İnsan psikolojisi ve iletişim üzerine uzman.', img: 'https://picsum.photos/seed/dogan/200/200' },
  { id: 'A5', name: 'Aziz Nesin', award: 'Mizah Üstadı', bio: 'Türk mizahının efsane yazarı.', img: 'https://picsum.photos/seed/aziz/200/200' },
  { id: 'A6', name: 'İlber Ortaylı', award: 'Tarihçi', bio: 'Türkiye\'nin önde gelen tarih profesörlerinden.', img: 'https://picsum.photos/seed/ilber/200/200' },
  { id: 'A7', name: 'Ahmet Ümit', award: 'Polisiye', bio: 'Polisiye romanların usta kalemi.', img: 'https://picsum.photos/seed/ahmet/200/200' },
  { id: 'A8', name: 'Paulo Coelho', award: 'Uluslararası', bio: 'Brezilyalı yazar ve düşünür.', img: 'https://picsum.photos/seed/paulo/200/200' },
  { id: 'A9', name: 'Fyodor Dostoyevski', award: 'Dünya Klasikleri', bio: 'Rus edebiyatının dev ismi.', img: 'https://picsum.photos/seed/dosto/200/200' },
  { id: 'A10', name: 'Antoine de Saint-Exupéry', award: 'Klasik', bio: 'Küçük Prens\'in yaratıcısı.', img: 'https://picsum.photos/seed/antoine/200/200' }
];

export const publishers = [
  { id: 'P1', name: 'Yapı Kredi Yayınları', city: 'İstanbul' },
  { id: 'P2', name: 'Can Yayınları', city: 'İstanbul' },
  { id: 'P3', name: 'İş Bankası Kültür', city: 'İstanbul' },
  { id: 'P4', name: 'Kronik Kitap', city: 'İstanbul' },
  { id: 'P5', name: 'Kırmızı Kedi', city: 'İstanbul' },
  { id: 'P6', name: 'Doğan Kitap', city: 'İstanbul' },
  { id: 'P7', name: 'Epsilon', city: 'İstanbul' },
  { id: 'P8', name: 'Remzi Kitabevi', city: 'İstanbul' }
];

export const books = [
  { id: 1, title: 'Masumiyet Müzesi', authorId: 'A1', publisherId: 'P1', date: '20080829', price: 125, desc: 'Bir aşk ve takıntı hikayesi.', emoji: '🏛️', category: 'Roman', stock: 15, pages: 592 },
  { id: 2, title: 'İstanbul Hatıralar', authorId: 'A1', publisherId: 'P1', date: '20031201', price: 95, desc: 'Şehrin ve bir yazarın hikayesi.', emoji: '🌉', category: 'Anı', stock: 8, pages: 400 },
  { id: 3, title: 'Benim Adım Kırmızı', authorId: 'A1', publisherId: 'P1', date: '19980101', price: 145, desc: 'Osmanlı nakkaşları arasında bir cinayet.', emoji: '🖌️', category: 'Roman', stock: 12, pages: 472 },
  { id: 4, title: 'Aşk', authorId: 'A2', publisherId: 'P6', date: '20090301', price: 110, desc: 'Doğu ve Batı aşkının kesişimi.', emoji: '🌹', category: 'Roman', stock: 20, pages: 420 },
  { id: 5, title: '10 Minutes 38 Seconds', authorId: 'A2', publisherId: 'P2', date: '20190101', price: 135, desc: 'Hayatın son dakikaları.', emoji: '⏱️', category: 'Roman', stock: 5, pages: 312 },
  { id: 6, title: 'Kürk Mantolu Madonna', authorId: 'A3', publisherId: 'P2', date: '19430101', price: 45, desc: 'İçsel bir aşk trajedisi.', emoji: '🧥', category: 'Klasik', stock: 50, pages: 160 },
  { id: 7, title: 'Havada Bulut', authorId: 'A3', publisherId: 'P2', date: '19450101', price: 38, desc: 'Kısa ama vurucu öyküler.', emoji: '☁️', category: 'Roman', stock: 10, pages: 180 },
  { id: 8, title: 'İçimizdeki Çocuk', authorId: 'A4', publisherId: 'P8', date: '19920101', price: 85, desc: 'Kişisel gelişim ve iyileşme.', emoji: '👶', category: 'Psikoloji', stock: 25, pages: 250 },
  { id: 9, title: 'İnsan İnsana', authorId: 'A4', publisherId: 'P8', date: '19910101', price: 75, desc: 'Sağlıklı iletişim rehberi.', emoji: '🤝', category: 'Psikoloji', stock: 18, pages: 300 },
  { id: 10, title: 'Simyacı', authorId: 'A8', publisherId: 'P2', date: '19880101', price: 65, desc: 'Kendi efsaneni gerçekleştirmek.', emoji: '⚗️', category: 'Roman', stock: 40, pages: 188 },
  { id: 11, title: 'On Bir Dakika', authorId: 'A8', publisherId: 'P2', date: '20030101', price: 88, desc: 'Aşk ve cinselliğin sınırlarında.', emoji: '🕚', category: 'Roman', stock: 15, pages: 280 },
  { id: 12, title: 'Türklerin Tarihi', authorId: 'A6', publisherId: 'P4', date: '20150101', price: 165, desc: 'Geniş kapsamlı bir tarih yolculuğu.', emoji: '🐎', category: 'Tarih', stock: 10, pages: 520 },
  { id: 13, title: 'Osmanlı\'yı Yeniden Keşfetmek', authorId: 'A6', publisherId: 'P4', date: '20060101', price: 155, desc: 'Osmanlı mirasına derin bir bakış.', emoji: '🕌', category: 'Tarih', stock: 7, pages: 400 },
  { id: 14, title: 'Suç ve Ceza', authorId: 'A9', publisherId: 'P3', date: '18660101', price: 120, desc: 'Vicdan ve ceza üzerine başyapıt.', emoji: '⚖️', category: 'Klasik', stock: 30, pages: 700 },
  { id: 15, title: 'Karamazov Kardeşler', authorId: 'A9', publisherId: 'P3', date: '18800101', price: 160, desc: 'Derin karakter tahlilleri ve felsefe.', emoji: '👨‍👦‍👦', category: 'Klasik', stock: 12, pages: 800 },
  { id: 16, title: 'Yaşar Ne Yaşar Ne Yaşamaz', authorId: 'A5', publisherId: 'P5', date: '19770101', price: 78, desc: 'Bürokrasi ve insan üzerine mizah.', emoji: '🤡', category: 'Mizah', stock: 22, pages: 320 },
  { id: 17, title: 'Beyoğlu Rapsodisi', authorId: 'A7', publisherId: 'P6', date: '20030101', price: 92, desc: 'Beyoğlu sokaklarında gizemli bir vaka.', emoji: '🏙️', category: 'Polisiye', stock: 14, pages: 450 },
  { id: 18, title: 'Sefiller', authorId: 'A9', publisherId: 'P3', date: '18620101', price: 165, desc: 'Adalet ve merhamet destanı.', emoji: '🇫🇷', category: 'Klasik', stock: 20, pages: 1200 },
  { id: 19, title: 'Küçük Prens', authorId: 'A10', publisherId: 'P2', date: '19430101', price: 55, desc: 'Gözle görülmeyen kalple görülür.', emoji: '👑', category: 'Klasik', stock: 100, pages: 96 },
  { id: 20, title: 'İçimdeki Ses', authorId: 'A4', publisherId: 'P8', date: '19950101', price: 82, desc: 'Kendini tanıma yolculuğu.', emoji: '🗣️', category: 'Psikoloji', stock: 15, pages: 270 }
];

export const customers = [
  { id: 'CUST1', name: 'Ayşe Yılmaz', phone: '0532 111 22 33', addressId: 'ADDR1' },
  { id: 'CUST2', name: 'Mehmet Demir', phone: '0533 222 33 44', addressId: 'ADDR2' },
  { id: 'CUST3', name: 'Fatma Kaya', phone: '0535 333 44 55', addressId: 'ADDR3' },
  { id: 'CUST4', name: 'Ali Öztürk', phone: '0542 444 55 66', addressId: 'ADDR4' },
  { id: 'CUST5', name: 'Zeynep Arslan', phone: '0532 555 66 77', addressId: 'ADDR5' },
  { id: 'CUST6', name: 'Emre Şahin', phone: '0536 666 77 88', addressId: 'ADDR6' },
  { id: 'CUST7', name: 'Elif Çelik', phone: '0543 777 88 99', addressId: 'ADDR7' },
  { id: 'CUST8', name: 'Burak Aydın', phone: '0532 888 99 00', addressId: 'ADDR8' }
];

export const orders = [
  { id: 'ORD1', customerId: 'CUST1', date: '20240315', status: 'T' },
  { id: 'ORD2', customerId: 'CUST2', date: '20240320', status: 'K' },
  { id: 'ORD3', customerId: 'CUST3', date: '20240401', status: 'H' },
  { id: 'ORD4', customerId: 'CUST4', date: '20240405', status: 'T' },
  { id: 'ORD5', customerId: 'CUST5', date: '20240410', status: 'K' },
  { id: 'ORD6', customerId: 'CUST6', date: '20240412', status: 'H' },
  { id: 'ORD7', customerId: 'CUST7', date: '20240415', status: 'T' },
  { id: 'ORD8', customerId: 'CUST8', date: '20240418', status: 'K' },
  { id: 'ORD9', customerId: 'CUST1', date: '20240420', status: 'H' }
];

export const orderItems = [
  { id: 'ITEM1', orderId: 'ORD1', bookId: 1, qty: 1, price: 125 },
  { id: 'ITEM2', orderId: 'ORD1', bookId: 2, qty: 1, price: 95 },
  { id: 'ITEM3', orderId: 'ORD2', bookId: 3, qty: 1, price: 145 },
  { id: 'ITEM4', orderId: 'ORD2', bookId: 6, qty: 2, price: 45 },
  { id: 'ITEM5', orderId: 'ORD3', bookId: 19, qty: 3, price: 55 },
  { id: 'ITEM6', orderId: 'ORD4', bookId: 12, qty: 1, price: 165 },
  { id: 'ITEM7', orderId: 'ORD4', bookId: 13, qty: 1, price: 155 },
  { id: 'ITEM8', orderId: 'ORD5', bookId: 4, qty: 2, price: 110 },
  { id: 'ITEM9', orderId: 'ORD6', bookId: 8, qty: 1, price: 85 },
  { id: 'ITEM10', orderId: 'ORD6', bookId: 9, qty: 1, price: 75 },
  { id: 'ITEM11', orderId: 'ORD7', bookId: 14, qty: 1, price: 120 },
  { id: 'ITEM12', orderId: 'ORD7', bookId: 15, qty: 1, price: 160 },
  { id: 'ITEM13', orderId: 'ORD8', bookId: 10, qty: 1, price: 65 },
  { id: 'ITEM14', orderId: 'ORD8', bookId: 11, qty: 1, price: 88 },
  { id: 'ITEM15', orderId: 'ORD9', bookId: 20, qty: 1, price: 82 },
  { id: 'ITEM16', orderId: 'ORD1', bookId: 18, qty: 1, price: 165 },
  { id: 'ITEM17', orderId: 'ORD2', bookId: 17, qty: 1, price: 92 },
  { id: 'ITEM18', orderId: 'ORD3', bookId: 16, qty: 2, price: 78 },
  { id: 'ITEM19', orderId: 'ORD4', bookId: 5, qty: 1, price: 135 },
  { id: 'ITEM20', orderId: 'ORD5', bookId: 7, qty: 1, price: 38 }
];
