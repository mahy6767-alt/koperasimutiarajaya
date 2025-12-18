'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Leaf, Users, Award, Sprout } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#home" className="text-gray-700 hover:text-green-600 transition-colors">Beranda</Link>
              <Link href="#about" className="text-gray-700 hover:text-green-600 transition-colors">Tentang</Link>
              <Link href="#products" className="text-gray-700 hover:text-green-600 transition-colors">Produk</Link>
              <Link href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privasi</Link>
              <Link href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Syarat & Ketentuan</Link>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-green-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="#home" className="block px-3 py-2 text-gray-700 hover:text-green-600">Beranda</Link>
              <Link href="#about" className="block px-3 py-2 text-gray-700 hover:text-green-600">Tentang</Link>
              <Link href="#products" className="block px-3 py-2 text-gray-700 hover:text-green-600">Produk</Link>
              <Link href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-green-600">Privasi</Link>
              <Link href="/terms" className="block px-3 py-2 text-gray-700 hover:text-green-600">Syarat & Ketentuan</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-green-800 mb-6">
                Koperasi <span className="text-amber-600">MUTIARA PASER JAYA</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Pionir pertanian biji-bijian penghasil minyak makan terpercaya di Kalimantan Timur. 
                Menyediakan produk pertanian berkualitas tinggi dengan standar internasional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                  Hubungi Kami
                  <ChevronRight className="ml-2" size={20} />
                </button>
                <button className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors">
                  Lihat Produk
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-400 to-amber-400 rounded-2xl p-8 text-white">
                <Leaf className="w-16 h-16 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Kualitas Terjamin</h3>
                <p className="text-green-50">Produk pertanian pilihan dengan kualitas terbaik untuk kebutuhan industri minyak makan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-800 mb-4">Tentang Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Koperasi MUTIARA PASER JAYA adalah koperasi pertanian yang berfokus pada budidaya biji-bijian 
              penghasil minyak makan dengan komitmen terhadap kualitas dan keberlanjutan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <Users className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-800 mb-2">Anggota Terpercaya</h3>
              <p className="text-gray-600">Ribuan petani mitra yang tersebar di seluruh Kalimantan Timur</p>
            </div>
            <div className="text-center p-6 bg-amber-50 rounded-xl">
              <Award className="w-16 h-16 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-amber-800 mb-2">Sertifikasi Berkualitas</h3>
              <p className="text-gray-600">Produk bersertifikat dan memenuhi standar industri nasional</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <Sprout className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-800 mb-2">Pertanian Berkelanjutan</h3>
              <p className="text-gray-600">Metode pertanian yang ramah lingkungan dan berkelanjutan</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-amber-600 rounded-2xl p-8 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Visi & Misi Kami</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-amber-200 mb-2">Visi</h4>
                    <p className="text-green-50">Menjadi koperasi pertanian terdepan dalam penyediaan biji-bijian penghasil minyak makan berkualitas tinggi di Indonesia.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-200 mb-2">Misi</h4>
                    <ul className="text-green-50 space-y-1">
                      <li>• Meningkatkan kesejahteraan anggota melalui pertanian modern</li>
                      <li>• Menyediakan produk berkualitas dengan harga kompetitif</li>
                      <li>• Mendukung ketahanan pangan nasional</li>
                      <li>• Mengembangkan pertanian berkelanjutan</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <h4 className="font-semibold mb-4">Informasi Kontak</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3" />
                    <span className="text-sm">Jl. Kusuma Bangsa Gg. Samataka, Kel. Tepian Batang, Kec. Tanah Grogot, Kab. Paser, Prop. Kalimantan Timur</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-3" />
                    <span>085285703515</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-3" />
                    <span>info@mutiarapaserjaya.co.id</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-800 mb-4">Produk Unggulan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami menyediakan berbagai jenis biji-bijian berkualitas tinggi untuk industri minyak makan
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-2">🌻</div>
                  <h3 className="text-xl font-bold">Biji Bunga Matahari</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">Biji bunga matahari pilihan dengan kandungan minyak tinggi, cocok untuk industri minyak makan berkualitas.</p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Kadar minyak 45-50%</li>
                  <li>• Kualitas Grade A</li>
                  <li>• Bersertifikat halal</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-2">🥜</div>
                  <h3 className="text-xl font-bold">Kacang Tanah</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">Kacang tanah berkualitas premium dengan ukuran seragam dan kandungan minyak optimal.</p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Kadar minyak 40-45%</li>
                  <li>• Ukuran seragam</li>
                  <li>• Bebas kontaminan</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-2">🌰</div>
                  <h3 className="text-xl font-bold">Biji Kedelai</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">Biji kedelai unggul dengan protein tinggi, sangat cocok untuk berbagai industri olahan.</p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Protein 35-40%</li>
                  <li>• Non-GMO</li>
                  <li>• Kualitas ekspor</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-amber-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Siap Bekerja Sama dengan Kami?</h2>
          <p className="text-xl mb-8 text-green-50">
            Bergabunglah dengan ribuan mitra kami yang telah mempercayakan kebutuhan biji-bijian kepada Koperasi MUTIARA PASER JAYA
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold">
              Hubungi Sales Kami
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-semibold">
              Menjadi Anggota
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Image src="/logo.png" alt="Koperasi MUTIARA PASER JAYA" width={32} height={32} className="mr-2" />
                <h3 className="text-xl font-bold text-amber-400">MUTIARA PASER JAYA</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Koperasi pertanian terpercaya untuk biji-bijian penghasil minyak makan berkualitas tinggi.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Layanan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Penjualan Biji-Bijian</li>
                <li>Konsultasi Pertanian</li>
                <li>Pelatihan Petani</li>
                <li>Pengolahan Hasil</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/privacy" className="hover:text-white">Kebijakan Privasi</Link></li>
                <li><Link href="/terms" className="hover:text-white">Syarat & Ketentuan</Link></li>
                <li>Tentang Kami</li>
                <li>Karir</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Kontak</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <p className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Jl. Kusuma Bangsa Gg. Samataka
                </p>
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  085285703515
                </p>
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  info@mutiarapaserjaya.co.id
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Koperasi MUTIARA PASER JAYA. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}