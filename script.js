const form = document.getElementById("order-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Ambil data form
    const nama = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value.trim();
    const budget = document.getElementById("budget").value.trim();
    const deadline = document.getElementById("deadline").value.trim();
    const details = document.getElementById("details").value.trim();

    // Nomor WhatsApp Admin
    const nomorAdmin = "62895359734795";

    // Isi pesan WhatsApp
    const pesan = [
      "Halo Pratama Digital 👋",
      "",
      "Ada pesanan baru:",
      "",
      "👤 Nama:",
      nama || "-",
      "",
      "📧 Email:",
      email || "-",
      "",
      "📱 WhatsApp:",
      phone || "-",
      "",
      "🛠 Layanan:",
      service || "-",
      "",
      "💰 Budget:",
      budget || "-",
      "",
      "⏰ Target selesai:",
      deadline || "-",
      "",
      "📝 Detail kebutuhan:",
      details || "-",
      "",
      "Terima kasih."
    ].join("\n");

    // Kirim ke WhatsApp
    const url = `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;
    const statusEl = document.getElementById("form-status");

    if (statusEl) {
      statusEl.innerHTML = "Mengalihkan ke WhatsApp...";
    }

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    form.reset();
  });
}