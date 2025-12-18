'use client'

import Link from 'next/link'
import { ArrowLeft, FileText, Scale, AlertCircle, Users, Package, CreditCard, Shield } from 'lucide-react'
import Image from 'next/image'

export default function Terms() {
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
              <FileText className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-green-800 mb-4">
              Syarat & Ketentuan <span className="text-amber-600">MUTIARA PASER JAYA</span>
            </h1>
            <p className="text-gray-600 text-lg">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Scale className="mr-3" size={24} />
              Pendahuluan
            </h2>
            <div className="prose prose-green max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Selamat datang di Koperasi MUTIARA PASER JAYA. Syarat dan Ketentuan ini mengatur penggunaan 
                layanan kami, termasuk website, aplikasi mobile, dan semua transaksi yang dilakukan melalui 
                platform kami. Dengan menggunakan layanan kami, Anda setuju untuk terikat oleh syarat dan ketentuan ini.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, harap jangan 
                menggunakan layanan kami.
              </p>
            </div>
          </section>

          {/* Definitions */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Definisi</h2>
            <div className="bg-gray-50 p-6 rounded-xl">
              <ul className="space-y-3 text-gray-700">
                <li><strong>"Koperasi":</strong> Koperasi MUTIARA PASER JAYA</li>
                <li><strong>"Pengguna":</strong> Individu atau entitas yang menggunakan layanan kami</li>
                <li><strong>"Pelanggan":</strong> Pengguna yang melakukan pembelian produk</li>
                <li><strong>"Produk":</strong> Biji-bijian penghasil minyak makan yang kami jual</li>
                <li><strong>"Layanan":</strong> Semua layanan yang disediakan melalui platform kami</li>
                <li><strong>"Platform":</strong> Website dan aplikasi mobile Koperasi MUTIARA PASER JAYA</li>
              </ul>
            </div>
          </section>

          {/* User Responsibilities */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Users className="mr-3" size={24} />
              Tanggung Jawab Pengguna
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-green-600 pl-6">
                <h3 className="font-semibold text-green-800 mb-3">Informasi Akurat</h3>
                <p className="text-gray-700 mb-3">
                  Pengguna wajib memberikan informasi yang akurat, lengkap, dan terkini saat:
                </p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Mendaftar akun di platform kami</li>
                  <li>• Melakukan pemesanan produk</li>
                  <li>• Mengisi formulir kontak atau permintaan</li>
                </ul>
              </div>

              <div className="border-l-4 border-amber-600 pl-6">
                <h3 className="font-semibold text-amber-800 mb-3">Penggunaan Platform</h3>
                <p className="text-gray-700 mb-3">
                  Pengguna setuju untuk tidak:
                </p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Menggunakan platform untuk tujuan ilegal atau tidak sah</li>
                  <li>• Mengirimkan virus, malware, atau kode berbahaya</li>
                  <li>• Mencoba mengakses sistem tanpa otorisasi</li>
                  <li>• Mengganggu operasi platform</li>
                  <li>• Melakukan spam atau penipuan</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Products and Services */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Package className="mr-3" size={24} />
              Produk dan Layanan
            </h2>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-semibold text-green-800 mb-3">Kualitas Produk</h3>
                <p className="text-gray-700 mb-3">
                  Kami berkomitmen untuk menyediakan produk berkualitas tinggi:
                </p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Semua produk memenuhi standar kualitas yang ditetapkan</li>
                  <li>• Produk bersertifikat dan aman untuk konsumsi</li>
                  <li>• Informasi produk disajikan secara transparan</li>
                  <li>• Ketersediaan stok dapat berubah sewaktu-waktu</li>
                </ul>
              </div>

              <div className="bg-amber-50 p-6 rounded-xl">
                <h3 className="font-semibold text-amber-800 mb-3">Deskripsi Produk</h3>
                <p className="text-gray-700">
                  Kami berusaha menyajikan informasi produk yang akurat, namun tidak menjamin bahwa 
                  deskripsi, warna, atau informasi lainnya sepenuhnya akurat. Harga dan ketersediaan 
                  dapat berubah tanpa pemberitahuan sebelumnya.
                </p>
              </div>
            </div>
          </section>

          {/* Orders and Payment */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <CreditCard className="mr-3" size={24} />
              Pemesanan dan Pembayaran
            </h2>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-semibold text-blue-800 mb-3">Proses Pemesanan</h3>
                <ol className="space-y-2 text-gray-700">
                  <li><strong>1. Pemilihan Produk:</strong> Pilih produk yang diinginkan dari katalog kami</li>
                  <li><strong>2. Konfirmasi Stok:</strong> Konfirmasi ketersediaan produk dengan tim kami</li>
                  <li><strong>3. Perjanjian Harga:</strong> Sesuaikan harga dan syarat pembayaran</li>
                  <li><strong>4. Pembayaran:</strong> Lakukan pembayaran sesuai metode yang disepakati</li>
                  <li><strong>5. Pengiriman:</strong> Produk akan dikirim setelah pembayaran dikonfirmasi</li>
                </ol>
              </div>

              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="font-semibold text-purple-800 mb-3">Metode Pembayaran</h3>
                <p className="text-gray-700 mb-3">
                  Kami menerima berbagai metode pembayaran:
                </p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Transfer bank (BCA, BNI, BRI, Mandiri)</li>
                  <li>• Pembayaran tunai (untuk pengambilan langsung)</li>
                  <li>• Pembayaran tempo (untuk pelanggan terverifikasi)</li>
                  <li>• Sistem pembayaran lain yang disepakati</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Shipping and Delivery */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Pengiriman dan Pengantaran</h2>
            <div className="bg-orange-50 p-6 rounded-xl">
              <h3 className="font-semibold text-orange-800 mb-3">Kebijakan Pengiriman</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Pengiriman dilakukan setelah pembayaran dikonfirmasi penuh</li>
                <li>• Waktu pengiriman bervariasi tergantung lokasi dan ketersediaan</li>
                <li>• Biaya pengiriman ditanggung oleh pembeli (kecuali disepakati lain)</li>
                <li>• Resi pengiriman akan diberikan setelah barang dikirim</li>
                <li>• Pembeli bertanggung jawab atas pemeriksaan barang saat diterima</li>
              </ul>
            </div>
          </section>

          {/* Returns and Refunds */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Pengembalian dan Pengembalian Dana</h2>
            <div className="bg-red-50 p-6 rounded-xl">
              <h3 className="font-semibold text-red-800 mb-3">Kebijakan Pengembalian</h3>
              <p className="text-gray-700 mb-3">
                Pengembalian produk diterima dalam kondisi berikut:
              </p>
              <ul className="space-y-1 text-gray-600">
                <li>• Produk tidak sesuai spesifikasi yang disepakati</li>
                <li>• Produk rusak saat diterima (laporkan dalam 24 jam)</li>
                <li>• Produk cacat produksi</li>
              </ul>
              <p className="text-gray-700 mt-3">
                Pengembalian tidak diterima untuk:
              </p>
              <ul className="space-y-1 text-gray-600">
                <li>• Kerusakan akibat penanganan yang salah</li>
                <li>• Produk yang sudah digunakan atau diolah</li>
                <li>• Keluhan yang disampaikan setelah batas waktu yang ditentukan</li>
              </ul>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Hak Kekayaan Intelektual</h2>
            <div className="bg-indigo-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-3">
                Semua konten di platform kami, termasuk namun tidak terbatas pada:
              </p>
              <ul className="space-y-1 text-gray-600 mb-3">
                <li>• Logo dan merek dagang "Koperasi MUTIARA PASER JAYA"</li>
                <li>• Desain website dan tampilan visual</li>
                <li>• Konten teks, gambar, dan video</li>
                <li>• Informasi produk dan harga</li>
              </ul>
              <p className="text-gray-700">
                dilindungi oleh hak cipta dan hak kekayaan intelektual lainnya. 
                Tidak diperbolehkan menggunakan, menyalin, atau mendistribusikan konten kami 
                tanpa izin tertulis dari Koperasi MUTIARA PASER JAYA.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <AlertCircle className="mr-3" size={24} />
              Pembatasan Tanggung Jawab
            </h2>
            <div className="bg-yellow-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-3">
                Sejauh diizinkan oleh hukum, Koperasi MUTIARA PASER JAYA tidak bertanggung jawab atas:
              </p>
              <ul className="space-y-1 text-gray-600">
                <li>• Kerugian tidak langsung, insidental, atau konsekuensial</li>
                <li>• Kehilangan keuntungan atau peluang bisnis</li>
                <li>• Gangguan layanan atau akses platform</li>
                <li>• Keterlambatan pengiriman di luar kendali kami</li>
                <li>• Kesalahan yang disebabkan oleh pihak ketiga (pengiriman, payment gateway, dll)</li>
              </ul>
            </div>
          </section>

          {/* Privacy and Data Protection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <Shield className="mr-3" size={24} />
              Privasi dan Perlindungan Data
            </h2>
            <div className="bg-teal-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-3">
                Perlindungan data pribadi Anda adalah prioritas kami. Penggunaan data Anda diatur oleh:
              </p>
              <ul className="space-y-1 text-gray-600">
                <li>• Kebijakan Privasi kami yang dapat diakses di website</li>
                <li>• Peraturan perlindungan data yang berlaku di Indonesia</li>
                <li>• Standar keamanan industri yang kami terapkan</li>
              </ul>
              <p className="text-gray-700 mt-3">
                Dengan menggunakan layanan kami, Anda menyetujui pengumpulan dan penggunaan data 
                sesuai dengan kebijakan privasi kami.
              </p>
            </div>
          </section>

          {/* Termination */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Pengakhiran Layanan</h2>
            <div className="bg-gray-100 p-6 rounded-xl">
              <p className="text-gray-700 mb-3">
                Kami berhak menghentikan atau menangguhkan layanan kepada pengguna yang:
              </p>
              <ul className="space-y-1 text-gray-600">
                <li>• Melanggar syarat dan ketentuan ini</li>
                <li>• Terlibat dalam aktivitas penipuan atau ilegal</li>
                <li>• Merugikan koperasi atau pengguna lain</li>
                <li>• Tidak memenuhi kewajiban pembayaran</li>
              </ul>
            </div>
          </section>

          {/* Dispute Resolution */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Penyelesaian Sengketa</h2>
            <div className="bg-cyan-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-3">
                Untuk penyelesaian sengketa:
              </p>
              <ol className="space-y-2 text-gray-700">
                <li><strong>1. Negosiasi:</strong> Upaya penyelesaian secara musyawarah</li>
                <li><strong>2. Mediasi:</strong> Melalui pihak ketiga netral jika diperlukan</li>
                <li><strong>3. Litigasi:</strong> Pengadilan Negeri Kabupaten Paser sebagai yurisdiksi</li>
              </ol>
              <p className="text-gray-700 mt-3">
                Semua sengketa akan diselesaikan sesuai dengan hukum yang berlaku di Indonesia.
              </p>
            </div>
          </section>

          {/* Amendments */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Perubahan Syarat dan Ketentuan</h2>
            <div className="bg-lime-50 p-6 rounded-xl">
              <p className="text-gray-700">
                Kami berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan 
                diberitahukan melalui website atau email. Pengguna dianggap menyetujui perubahan 
                jika terus menggunakan layanan setelah pemberitahuan.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Hubungi Kami</h2>
            <div className="bg-gradient-to-r from-green-100 to-amber-100 p-6 rounded-xl">
              <p className="text-gray-700 mb-4">
                Untuk pertanyaan tentang syarat dan ketentuan ini, silakan hubungi kami:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> legal@mutiarapaserjaya.co.id</p>
                <p><strong>Telepon:</strong> 085285703515</p>
                <p><strong>Alamat:</strong> Jl. Kusuma Bangsa Gg. Samataka, Kel. Tepian Batang, Kec. Tanah Grogot, Kab. Paser, Prop. Kalimantan Timur</p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-gray-200">
            <p className="text-gray-600">
              © 2024 Koperasi MUTIARA PASER JAYA. Hak Cipta Dilindungi.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Syarat dan Ketentuan ini berlaku untuk semua layanan digital Koperasi MUTIARA PASER JAYA.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}