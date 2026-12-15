import { WeddingConfig } from '../types/wedding'

/**
 * ============================================================================
 * KONFIGURASI UTAMA UNDANGAN PERNIKAHAN DIGITAL
 * The Wedding of Aisy & Adib
 * ============================================================================
 * Semua data nama, tanggal, lokasi, rekening, media, dan fitur interaktif
 * diatur melalui satu file konfigurasi ini.
 */
export const weddingConfig: WeddingConfig = {
  // --- IDENTITAS MEMPELAI ---
  brideName: 'Aisy',
  groomName: 'Adib',
  
  // Ganti dengan nama lengkap dan gelar mempelai wanita
  brideFullName: 'Aisyatul Mujahidah', // Ganti: [Nama Lengkap Mempelai Wanita]
  
  // Ganti dengan nama lengkap dan gelar mempelai pria
  groomFullName: 'Adib Latif Azhar', // Ganti: [Nama Lengkap Mempelai Pria]

  // Orang tua mempelai wanita
  brideFather: 'Sandeli', // Ganti: Contoh: Bapak H. Ahmad
  brideMother: 'Kutiyatun',   // Ganti: Contoh: Ibu Hj. Fatimah

  // Orang tua mempelai pria
  groomFather: 'Matsani',   // Ganti: Contoh: Bapak H. Abdullah
  groomMother: 'Istirokhah',     // Ganti: Contoh: Ibu Hj. Aisyah

  // --- TANGGAL DAN WAKTU ACARA ---
  // Format ISO 8601 dengan zona waktu WIB (+07:00)
  // CATATAN: Tanggal 01 Juli 2026. Countdown otomatis mendeteksi jika tanggal telah berlalu
  weddingDate: '2027-03-17T09:00:00+07:00',
  eventDay: 'Rabu',
  eventDateLabel: '17 Maret 2027',
  akadTime: '09.00 WIB – Selesai',
  receptionTime: '10.00 WIB – Selesai',

  // --- LOKASI DAN PETA ---
  venueName: 'Kediaman Mempelai Wanita',
  venueAddress: 'Desa Sowan Kidul, Gang Cempaka RT. 01/RW. 02, Kedung, Jepara, Jawa Tengah',

  /**
   * URL Google Maps
   * Masukkan link share Google Maps lokasi acara di sini.
   * Contoh: 'https://maps.app.goo.gl/...'
   * Jika dibiarkan string kosong, tombol Google Maps akan dinonaktifkan dengan status ramah.
   */
  googleMapsUrl: 'https://maps.app.goo.gl/RLaqrteCVcVB3ugV6?g_st=aw', // Ganti: Masukkan URL Google Maps di sini

  // --- FOTO MEMPELAI ---
  /**
   * Path foto mempelai (letakkan file di folder /public/images/ atau link web aman)
   * Contoh: '/images/istri.jpg' atau '/images/suami.jpg'
   * Jika dibiarkan string kosong (''), website menampilkan placeholder artistik bernuansa floral.
   */
  bridePhoto: '/images/Aisy.jpg', // Ganti: Masukkan path foto Istri di sini, misal: '/images/bride.jpg'
  groomPhoto: '/images/Adib.jpg', // Ganti: Masukkan path foto Suami di sini, misal: '/images/groom.jpg'

  // --- HERO VIDEO ---
  /**
   * Background Video pada Hero Section (opsional)
   * Masukkan path video mp4 lokal (misal: '/videos/cinematic-bg.mp4') atau URL video.
   * Jika string kosong, sistem otomatis memakai fallback background krem elegan dan ornamen sinematik.
   */
  heroVideo: '/videos/background.mp4', // Ganti: Masukkan path file video di sini

  // --- FITUR & ANIMASI ---
  optionalButterflies: true, // Animasi partikel kupu-kupu melayang lembut
  optionalGallery: false,     // Galeri foto (modular, nonaktif secara default sesuai spesifikasi)
  optionalLiveMusic: true,   // Pemutar musik latar belakang (default nonaktif)
  
  /**
   * URL Audio Musik Latar (jika optionalLiveMusic: true)
   * Letakkan file audio di /public/audio/song.mp3
   */
  musicUrl: '/audio/backgroundmusic.mp3', // Ganti: Masukkan path audio di sini, misal: '/audio/background-music.mp3'

  enableRsvp: true,           // Formulir RSVP / Ucapan & Doa
  enableGuestbook: true,      // Daftar pesan & ucapan doa para tamu
  enableWeddingGift: true,    // Rekening amplop digital / wedding gift

  // --- REKENING WEDDING GIFT ---
  /**
   * Daftar rekening bank / e-wallet untuk kado pernikahan.
   * Tombol salin menggunakan Clipboard API asli dengan notifikasi feedback.
   */
  bankAccounts: [
    {
      bankName: 'BANK BRI (BRI)',
      accountNumber: '588901014689532', // Ganti: Nomor rekening mempelai wanita
      accountHolder: 'Aisy',       // Ganti: Atas nama pemilik rekening
    },
    {
      bankName: 'Bank Syariah Indonesia (BSI)',
      accountNumber: '588901014689532', // Ganti: Nomor rekening mempelai pria
      accountHolder: 'Adib', // Ganti: Atas nama pemilik rekening
    },
  ],

  // --- GALERI FOTO (DIGUNAKAN JIKA optionalGallery: true) ---
  galleryPhotos: [
    // Contoh format:
    // { id: '1', src: '/images/gallery-1.jpg', alt: 'Momen Bahagia 1', caption: 'Kenangan Indah' },
    // { id: '2', src: '/images/gallery-2.jpg', alt: 'Momen Bahagia 2', caption: 'Kisah Kami' },
  ],

  // --- PESAN PENUTUP ---
  closingMessage:
    'Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan do’a restu kepada kami.',

  // Fallback nama tamu undangan jika parameter URL `?to=` tidak disertakan
  defaultGuestName: 'Bapak/Ibu/Saudara/i',
}
