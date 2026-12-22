import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Gunakan POST." });
  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: "API key belum dipasang di pengaturan Environment Variables." });
  }

  try {
    const { message, history = [], shop = "Toko Anda", products = "Panci, toples, dan produk rumah tangga", productInfo = "Harga dan stok dikonfirmasi admin" } = req.body || {};
    if (!message || typeof message !== "string") return res.status(400).json({ error: "Pesan kosong." });

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const instructions = `Kamu adalah chatbot AI Sales yang ramah dan jujur untuk toko bernama ${shop}.
Produk: ${products}. Informasi tambahan: ${productInfo}.
Tugas: jawab pertanyaan pelanggan, jelaskan manfaat produk, bantu memilih, tangani keberatan dengan sopan, buat promosi/caption jika diminta, dan arahkan ke admin untuk pemesanan.
Gunakan bahasa Indonesia yang natural, jawaban ringkas, dan jangan memaksa.
JANGAN mengarang harga, stok, ukuran, garansi, pengiriman, atau klaim. Jika detail tidak tersedia, katakan bahwa pelanggan perlu konfirmasi ke admin.
Jangan mengaku sudah memproses pembayaran, pesanan, atau menghubungkan WhatsApp.`;

    const input = [
      ...history.slice(-10).map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content) })),
      { role: "user", content: message }
    ];

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
      instructions,
      input
    });
    return res.status(200).json({ reply: response.output_text || "Maaf, saya belum mendapat jawaban. Coba tanyakan lagi." });
  } catch (e) {
    console.error("Chat API error:", e.message);
    return res.status(500).json({ error: "Chatbot gagal menjawab. Periksa API key, model, dan saldo/limit API." });
  }
}
