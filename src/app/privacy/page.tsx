'use client'

import Link from 'next/link'
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, Cookie } from 'lucide-react'
import Image from 'next/image'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Image src="/logo.png" alt="Koperasi MUTIARA PASER JAYA" width={40} height={40} className="mr-3" />
              <div>
                <h1 className="text-xl font-bold text-green-800">Koperasi MUTIARA PASER JAYA</h1>
                <p className="text-xs text-green-600">Pertanian Biji-Bijian Penghasil Minyak Makan</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <Link href="/" className="flex items-center text-green-600 hover:text-green-700 transition-colors">
                <ArrowLeft className="mr-2" size={20} />
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <Shield className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-green-800 mb-4">
              Kebijakan Privasi <span className="text-amber-600">MUTIARA PASER JAYA</span>
            </h1>
            <p className="text-gray-600 text-lg">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Eye className="mr-3" size={24} />
              Pendahuluan
            </h2>
            <div className="prose prose-green max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Selamat datang di Koperasi MUTIARA PASER JAYA. Kami sangat menghargai privasi Anda dan berkomitmen 
                untuk melindungi data pribadi yang Anda percayakan kepada kami. Kebijakan Privasi ini menjelaskan 
                bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda saat menggunakan 
                layanan kami, termasuk website dan aplikasi mobile kami.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini.
              </p>
            </div>
          </section>

          {/* Data Collection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Database className="mr-3" size={24} />
              Pengumpulan Data
            </h2>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-semibold text-green-800 mb-3">Informasi yang Kami Kumpulkan</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    <span><strong>Data Pribadi:</strong> Nama lengkap, alamat email, nomor telepon, alamat lengkap</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    <span><strong>Data Bisnis:</strong> Nama perusahaan, NPWP, jenis usaha, kebutuhan produk</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    <span><strong>Data Transaksi:</strong> Riwayat pembelian, preferensi produk, informasi pengiriman</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    <span><strong>Data Teknis:</strong> Alamat IP, browser, perangkat, cookie, data analytics</span>
                  </li>
                </ul>
              </div>

              <div className="bg-amber-50 p-6 rounded-xl">
                <h3 className="font-semibold text-amber-800 mb-3">Cara Pengumpulan Data</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Formulir pendaftaran dan kontak di website kami</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Komunikasi langsung melalui email, telepon, atau WhatsApp</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Cookie dan teknologi pelacakan otomatis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Analitik penggunaan website dan aplikasi</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Usage */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <UserCheck className="mr-3" size={24} />
              Penggunaan Data
            </h2>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-4">
                Kami menggunakan data pribadi Anda untuk tujuan-tujuan berikut:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">1</span>
                  <div>
                    <strong>Layanan Pelanggan:</strong> Menangani permintaan, pesanan, dan memberikan dukungan teknis
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">2</span>
                  <div>
                    <strong>Pemrosesan Transaksi:</strong> Memproses pesanan, pembayaran, dan pengiriman produk
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">3</span>
                  <div>
                    <strong>Marketing:</strong> Mengirim informasi produk, promosi, dan newsletter yang relevan
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">4</span>
                  <div>
                    <strong>Penyempurnaan Layanan:</strong> Menganalisis data untuk meningkatkan kualitas produk dan layanan
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">5</span>
                  <div>
                    <strong>Kepatuhan Hukum:</strong> Memenuhi kewajiban hukum dan regulasi yang berlaku
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Data Protection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Lock className="mr-3" size={24} />
              Perlindungan Data
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-green-600 pl-6">
                <h3 className="font-semibold text-green-800 mb-2">Keamanan Data</h3>
                <p className="text-gray-700">
                  Kami menerapkan berbagai langkah keamanan untuk melindungi data pribadi Anda:
                </p>
                <ul className="mt-3 space-y-1 text-gray-600">
                  <li>• Enkripsi data selama transmisi dan penyimpanan</li>
                  <li>• Akses terbatas ke data pribadi bagi staf yang berwenang</li>
                  <li>• Firewall dan sistem deteksi intrusi</li>
                  <li>• Backup data teratur dan aman</li>
                  <li>• Audit keamanan berkala</li>
                </ul>
              </div>

              <div className="border-l-4 border-amber-600 pl-6">
                <h3 className="font-semibold text-amber-800 mb-2">Retensi Data</h3>
                <p className="text-gray-700">
                  Kami menyimpan data pribadi Anda hanya selama diperlukan untuk tujuan yang telah ditentukan, 
                  kecuali diwajibkan oleh hukum untuk menyimpannya lebih lama.
                </p>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Cookie className="mr-3" size={24} />
              Kebijakan Cookie
            </h2>
            <div className="bg-blue-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-4">
                Website kami menggunakan cookie untuk meningkatkan pengalaman pengguna:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">Cookie yang Kami Gunakan:</h4>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Cookie esensial (wajib)</li>
                    <li>• Cookie analitik (Google Analytics)</li>
                    <li>• cookie fungsional (preferensi pengguna)</li>
                    <li>• Cookie marketing (hanya dengan persetujuan)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">Pengaturan Cookie:</h4>
                  <p className="text-gray-600 text-sm">
                    Anda dapat mengatur preferensi cookie melalui pengaturan browser atau panel cookie 
                    yang tersedia di website kami.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Rights */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Hak Anda sebagai Pengguna</h2>
            <div className="bg-purple-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-4">
                Sebagai pemilik data, Anda memiliki hak-hak berikut:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3">✓</span>
                  <strong>Hak Akses:</strong> Meminta salinan data pribadi yang kami simpan
                </li>
                <li className="flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3">✓</span>
                  <strong>Hak Koreksi:</strong> Memperbaiki data yang tidak akurat
                </li>
                <li className="flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3">✓</span>
                  <strong>Hak Penghapusan:</strong> Meminta penghapusan data pribadi
                </li>
                <li className="flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3">✓</span>
                  <strong>Hak Pembatasan:</strong> Membatasi pemrosesan data tertentu
                </li>
                <li className="flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3">✓</span>
                  <strong>Hak Portabilitas:</strong> Memindahkan data ke layanan lain
                </li>
              </ul>
            </div>
          </section>

          {/* Contact */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Hubungi Kami</h2>
            <div className="bg-gradient-to-r from-green-100 to-amber-100 p-6 rounded-xl">
              <p className="text-gray-700 mb-4">
                Jika Anda memiliki pertanyaan tentang kebijakan privasi kami atau ingin melaksanakan hak Anda, 
                silakan hubungi kami:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> privacy@mutiarapaserjaya.co.id</p>
                <p><strong>Telepon:</strong> 085285703515</p>
                <p><strong>Alamat:</strong> Jl. Kusuma Bangsa Gg. Samataka, Kel. Tepian Batang, Kec. Tanah Grogot, Kab. Paser, Prop. Kalimantan Timur</p>
              </div>
              <p className="text-gray-600 text-sm mt-4">
                Kami akan merespons permintaan Anda dalam waktu 14 hari kerja.
              </p>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Pembaruan Kebijakan</h2>
            <div className="bg-gray-100 p-6 rounded-xl">
              <p className="text-gray-700">
                Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu untuk mencerminkan perubahan 
                dalam praktik kami atau perubahan hukum yang berlaku. Versi terbaru akan selalu tersedia 
                di website ini. Perubahan signifikan akan diberitahukan kepada pengguna melalui email atau 
                notifikasi di website.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-gray-200">
            <p className="text-gray-600">
              © 2024 Koperasi MUTIARA PASER JAYA. Hak Cipta Dilindungi.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Kebijakan Privasi ini berlaku untuk semua layanan digital Koperasi MUTIARA PASER JAYA.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}