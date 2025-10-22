'use client';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Code2, Cpu, Wifi, Linkedin, Github } from 'lucide-react';

export default function Profile() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white">
      <Header />
      <section className="flex flex-col md:flex-row items-center justify-center flex-1 px-8 py-12 gap-10">
        
        {/* Avatar / ilustrasi */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-full bg-gray-800 border border-yellow-400 p-6 shadow-lg"
        >
          <Cpu size={120} className="text-yellow-400" />
        </motion.div>

        {/* Info Developer */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl text-center md:text-left"
        >
          <h1 className="text-3xl font-bold text-yellow-400 mb-2">Fitrah Maulana Malik</h1>
          <p className="text-sm text-gray-400 mb-4">NPM: 202043500118</p>
          <p className="text-gray-300 leading-relaxed mb-5">
            Saya adalah seorang <span className="text-yellow-300 font-semibold">Developer IoT & Web</span> 
            yang berfokus pada integrasi antara perangkat cerdas dan aplikasi berbasis web. 
            Project ini merupakan implementasi dari <strong>Smart Lamp System</strong> 
            — sistem otomatisasi pencahayaan rumah menggunakan teknologi 
            <span className="text-yellow-400"> Internet of Things (IoT)</span> 
            dengan ESP8266 dan antarmuka Next.js yang interaktif.
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-4">
            <a href="https://github.com/" target="_blank" className="hover:text-yellow-400 transition">
              <Github size={22} />
            </a>
            <a href="https://linkedin.com/" target="_blank" className="hover:text-yellow-400 transition">
              <Linkedin size={22} />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="bg-gray-800 py-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-semibold text-yellow-400 mb-3"
        >
          ✨ Tentang Proyek
        </motion.h2>
        <p className="max-w-3xl mx-auto text-gray-300 leading-relaxed px-6">
          Smart Lamp Dashboard ini dirancang untuk memudahkan pengguna dalam mengontrol 
          pencahayaan rumah secara otomatis dan manual melalui web. 
          Menggunakan ESP8266 sebagai pusat kontrol IoT, sistem ini memanfaatkan sensor LDR 
          untuk mendeteksi kondisi cahaya dan mengatur lampu secara cerdas.
        </p>
      </section>

      <Footer />
    </main>
  );
}
