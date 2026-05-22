import React, { useState } from 'react';

// --- 1a. COMPONENT HEADER (Modern Premium Corporate Style) ---
function Header() {
  return (
    <header className="bg-white text-slate-900 border-b border-slate-200/80 sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-xl font-sans font-black text-xl shadow-md shadow-blue-500/20">
            M
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Mall's<span className="text-blue-600">WIFI</span>
            </h1>
            <p className="text-slate-400 text-[11px] font-medium uppercase tracking-wider hidden sm:block">
              Enterprise Internet Solution
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-700">
          <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block animate-pulse"></span>
          Semua Jaringan Normal
        </div>
      </div>
    </header>
  );
}

// --- 1b. COMPONENT FOOTER ---
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 text-xs font-sans border-t border-slate-800 mt-auto">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-300">© 2026 Mall'sWIFI Indonesia.</p>
          <p className="text-slate-500 mt-0.5">Infrastruktur Jaringan Digital & Pusat Bantuan Pelanggan.</p>
        </div>
        <div className="text-slate-500 text-right sm:text-right text-[11px] uppercase tracking-wider">
          Mata Kuliah Pemrograman Web • ReactJS + Tailwind CSS
        </div>
      </div>
    </footer>
  );
}

// --- 1c & 2. CONTENT WEBSITE & FORM CONTACT (Dashboard SaaS Modern) ---
function Content() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    judul: 'Aplikasi Lambat / Ping Tinggi (Lag)',
    pesan: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Tiket Pengaduan Berhasil Dibuat!\n\n` +
      `Nama Pelanggan: ${formData.nama}\n` +
      `Email: ${formData.email}\n` +
      `Kategori: ${formData.judul}\n` +
      `Detail Masalah: ${formData.pesan}\n\n` +
      `Laporan Anda telah masuk ke sistem antrean teknisi. Mohon tunggu notifikasi di email Anda.`
    );
    // Reset form setelah submit
    setFormData({ nama: '', email: '', judul: 'Aplikasi Lambat / Ping Tinggi (Lag)', pesan: '' });
  };

  return (
    <main className="flex-grow bg-slate-50/50 py-12 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Banner Selamat Datang */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Pusat Bantuan & Tiket Gangguan
          </h2>
          <p className="mt-3 text-lg text-slate-500">
            Mengalami kendala koneksi? Laporkan masalah Anda langsung ke tim teknisi standby kami atau ikuti panduan mandiri di bawah.
          </p>
        </div>

        {/* Grid System (Biar Gak Kelihatan Kopong) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Kolom Kiri: Informasi Tambahan & Edukasi (40%) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Card Status Respon */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
                Waktu Respons Berjalan
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-500 font-medium">Tiket Kritikal</p>
                  <p className="text-xl font-bold text-slate-800 mt-1">&lt; 15 Menit</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-500 font-medium">Resolusi Teknis</p>
                  <p className="text-xl font-bold text-slate-800 mt-1">1 - 2 Jam</p>
                </div>
              </div>
            </div>

            {/* Card Panduan Mandiri */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-2xl shadow-lg shadow-blue-500/10">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                💡 Solusi Cepat Mandiri
              </h3>
              <p className="text-blue-100 text-xs leading-relaxed mb-4">
                Sebelum membuat laporan, 80% kendala selesai dengan melakukan langkah berikut:
              </p>
              <ol className="space-y-3 text-xs text-blue-50 font-medium">
                <li className="flex gap-2">
                  <span className="bg-blue-500/50 w-5 h-5 flex items-center justify-center rounded-full shrink-0 font-bold">1</span>
                  Matikan saklar daya modem/router Anda.
                </li>
                <li className="flex gap-2">
                  <span className="bg-blue-500/50 w-5 h-5 flex items-center justify-center rounded-full shrink-0 font-bold">2</span>
                  Tunggu selama 30 detik agar sisa memori/cache bersih.
                </li>
                <li className="flex gap-2">
                  <span className="bg-blue-500/50 w-5 h-5 flex items-center justify-center rounded-full shrink-0 font-bold">3</span>
                  Nyalakan kembali dan tunggu indikator lampu stabil.
                </li>
              </ol>
            </div>

          </div>

          {/* Kolom Kanan: Form Laporan Utama (60%) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Buat Laporan Gangguan baru</h3>
              <p className="text-xs text-slate-400 mb-6">Pastikan seluruh data kontak valid agar mudah dihubungi oleh tim lapangan.</p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* 2a. Nama Lengkap */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
                    Nama Lengkap Pelanggan
                  </label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    value={formData.nama} 
                    onChange={(e) => setFormData({...formData, nama: e.target.value})} 
                    required 
                  />
                </div>

                {/* 2b. Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
                    Alamat Email Aktif
                  </label>
                  <input 
                    type="email" 
                    placeholder="budi.santoso@email.com"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    required 
                  />
                </div>

                {/* 2c. Judul Pesan */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
                    Kategori Kendala (Judul Pesan)
                  </label>
                  <div className="relative">
                    <select 
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all appearance-none cursor-pointer"
                      value={formData.judul} 
                      onChange={(e) => setFormData({...formData, judul: e.target.value})}
                    >
                      <option value="Aplikasi Lambat / Ping Tinggi (Lag)">Aplikasi Lambat / Ping Tinggi (Lag)</option>
                      <option value="Modem Mati Total / Lampu Indikator Merah">Modem Mati Total / Lampu Indikator Merah</option>
                      <option value="Koneksi Terputus Secara Berkala">Koneksi Terputus Secara Berkala</option>
                      <option value="Permintaan Ganti Sandi Wi-Fi Router">Permintaan Ganti Sandi Wi-Fi Router</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                {/* 2d. Pesan */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
                    Detail Kronologi Kendala (Pesan)
                  </label>
                  <textarea 
                    rows="4" 
                    placeholder="Mohon deskripsikan detail kendala, sejak kapan terjadi, dan lampu indikator apa saja yang menyala pada modem..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none"
                    value={formData.pesan} 
                    onChange={(e) => setFormData({...formData, pesan: e.target.value})} 
                    required 
                  ></textarea>
                </div>

                {/* 2e. Tombol Kirim Pesan */}
                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-150 transform active:scale-[0.99] text-sm tracking-wide"
                  >
                    Kirim Laporan Gangguan
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}

// --- MAIN WRAPPER COMPONENT ---
export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800 antialiased">
      <Header />
      <Content />
      <Footer />
    </div>
  );
}