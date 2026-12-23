
import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Gunakan POST."
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({
      error: "OPENAI_API_KEY belum dipasang di Vercel."
    });
  }

  try {
    const body = req.body || {};

    const message = body.message;
    const history = Array.isArray(body.history)
      ? body.history
      : [];

    const shop = body.shop || "Toko Anda";
    const products =
      body.products ||
      "Panci, toples, dan produk rumah tangga";

    const productInfo =
      body.productInfo ||
      "Harga dan stok dikonfirmasi admin";

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Pesan kosong."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const instructions = `
Kamu adalah AI Sales Indonesia yang ramah dan profesional.

Nama toko: ${shop}
Produk: ${products}
Informasi produk: ${productInfo}

Tugas:
- Menjawab pertanyaan pelanggan.
- Menjelaskan manfaat produk.
- Membantu pelanggan memilih produk.
- Membuat caption dan promosi jika diminta.
- Membantu menangani keberatan pembeli.
- Mengarahkan pelanggan kepada admin untuk pemesanan.

Aturan:
- Gunakan bahasa Indonesia yang natural.
- Jawab dengan ramah, jelas, dan ringkas.
- Jangan memaksa pelanggan membeli.
- Jangan mengarang harga atau stok.
- Jangan mengarang ukuran, garansi, atau klaim produk.
- Jika informasi belum tersedia, arahkan ke admin.
- Jangan mengaku sudah memproses pembayaran atau pesanan.
`;

    const input = [
      ...history
        .filter(m =>
          m &&
          typeof m.content === "string"
        )
        .slice(-10)
        .map(m => ({
          role:
            m.role === "assistant"
              ? "assistant"
              : "user",
          content: m.content
        })),
      {
        role: "user",
        content: message
      }
    ];

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
      instructions,
      input,
      max_output_tokens: 700
    });

    return res.status(200).json({
      reply:
        response.output_text ||
        "Maaf, silakan coba tanyakan kembali."
    });

  } catch (error) {
    console.error("Chat API Error:", error);

    return res.status(500).json({
      error: "Chatbot gagal menjawab.",
      detail: error.message
    });
  }
}
