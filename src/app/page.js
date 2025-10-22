'use client';
import LampControl from '@/components/LampControl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <Header />
      <section className="flex-1 flex justify-center items-center p-6">
        <LampControl />
      </section>
      <Footer />
    </main>
  );
}
