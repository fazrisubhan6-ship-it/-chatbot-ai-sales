CHATBOT AI SALES — PANDUAN SINGKAT

Apa isi paket:
- public/index.html : halaman chat dan profil produk
- api/chat.js       : backend yang menghubungkan chat ke OpenAI API
- vercel.json       : konfigurasi deployment Vercel

PENTING:
Ini adalah starter project, belum online dan belum tersambung WhatsApp/TikTok.
OpenAI API ditagih terpisah dari langganan ChatGPT. Cek billing/limit API sebelum digunakan.
JANGAN pernah memasukkan API key ke index.html atau membagikannya kepada orang lain.

CARA DEPLOY:
1. Buat akun GitHub dan Vercel, lalu buat API key di platform OpenAI.
2. Upload isi folder project ini ke repository GitHub baru.
3. Di Vercel, pilih Add New Project dan import repository tersebut.
4. Pada Project Settings > Environment Variables, tambahkan:
   OPENAI_API_KEY = API key rahasia Anda
   OPENAI_MODEL = gpt-6.3-astra (ubah ke model yang tersedia di akun API Anda jika perlu)
5. Deploy / redeploy project.
6. Buka URL website Vercel yang diberikan dan coba chatbot.

Catatan:
- Jika API key/model/billing belum siap, chatbot akan menampilkan pesan error.
- Sebelum dipakai pelanggan, tambahkan proteksi spam, batas pemakaian, autentikasi admin, dan kebijakan privasi.
- Untuk WhatsApp otomatis, perlu integrasi WhatsApp Business Platform/provider; proyek ini belum mengirim atau menerima pesan WhatsApp.
- TikTok tidak otomatis terhubung; chatbot hanya bisa menyiapkan jawaban, caption, dan materi promosi.

Referensi API resmi:
https://developers.openai.com/api/docs/quickstart
