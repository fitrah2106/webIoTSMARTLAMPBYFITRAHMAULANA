'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="w-full bg-gray-900 text-white shadow-lg p-4 flex justify-between items-center">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl font-bold text-yellow-400 tracking-wide"
      >
        💡 Smart Lamp Dashboard
      </motion.h1>
      <nav className="flex gap-5 text-sm">
        <Link href="/" className="hover:text-yellow-400 transition">Dashboard</Link>
        <Link href="/profile" className="hover:text-yellow-400 transition">Developer</Link>
      </nav>
    </header>
  );
}
