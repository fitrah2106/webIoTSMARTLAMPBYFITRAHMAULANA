'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LampControl() {
  const [lamp1, setLamp1] = useState(false);
  const [lamp2, setLamp2] = useState(false);
  const [autoMode, setAutoMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const espIP = "192.168.100.20"; // Ganti dengan IP ESP8266 kamu

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  const fetchStatus = async () => {
    try {
      const res = await fetch(`http://${espIP}/status`);
      const data = await res.json();
      setLamp1(data.lamp1);
      setLamp2(data.lamp2);
      setAutoMode(data.autoMode);
    } catch (err) {
      console.error("Gagal ambil status:", err);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  const toggleLamp = async (lamp, state) => {
    await fetch(`http://${espIP}/${lamp}${state ? 'on' : 'off'}`);
    fetchStatus();
  };

  const toggleAuto = async () => {
    await fetch(`http://${espIP}/toggleAuto`);
    fetchStatus();
  };

  // 🎨 Variasi tampilan
  if (isMobile) {
    // 📱 Mobile layout (stacked)
    return (
      <div className="w-full max-w-sm mx-auto text-center">
        <motion.h2
          className="text-2xl font-bold mb-6 text-yellow-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Smart Lamp Control
        </motion.h2>

        {/* Lampu 1 */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`p-5 mb-4 rounded-2xl shadow-lg border ${
            lamp1 ? 'bg-yellow-500/20 border-yellow-400' : 'bg-gray-800 border-gray-700'
          }`}
        >
          <h3 className="text-lg font-semibold mb-2">Lampu 1</h3>
          <button
            onClick={() => toggleLamp('lamp1', !lamp1)}
            className={`w-full py-3 font-bold rounded-xl transition ${
              lamp1 ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-white'
            }`}
          >
            {lamp1 ? 'Turn OFF' : 'Turn ON'}
          </button>
        </motion.div>

        {/* Lampu 2 */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`p-5 mb-4 rounded-2xl shadow-lg border ${
            lamp2 ? 'bg-yellow-500/20 border-yellow-400' : 'bg-gray-800 border-gray-700'
          }`}
        >
          <h3 className="text-lg font-semibold mb-2">Lampu 2</h3>
          <button
            onClick={() => toggleLamp('lamp2', !lamp2)}
            className={`w-full py-3 font-bold rounded-xl transition ${
              lamp2 ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-white'
            }`}
          >
            {lamp2 ? 'Turn OFF' : 'Turn ON'}
          </button>
        </motion.div>

        {/* LDR */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`p-5 mb-4 rounded-2xl shadow-lg border ${
            autoMode ? 'bg-yellow-500/20 border-yellow-400' : 'bg-gray-800 border-gray-700'
          }`}
        >
          <h3 className="text-lg font-semibold mb-2">LDR Auto Mode</h3>
          <button
            onClick={toggleAuto}
            className={`w-full py-3 font-bold rounded-xl transition ${
              autoMode ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-white'
            }`}
          >
            {autoMode ? 'Auto ON' : 'Auto OFF'}
          </button>
        </motion.div>
      </div>
    );
  }

  // 💻 Desktop layout (horizontal)
  return (
    <div className="flex flex-col items-center w-full max-w-5xl">
      <motion.h2
        className="text-4xl font-bold text-yellow-400 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Smart Lamp Dashboard 💡
      </motion.h2>

      <div className="grid grid-cols-3 gap-8 w-full px-6">
        {/* Lamp 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-8 rounded-2xl border-2 transition shadow-xl text-center ${
            lamp1
              ? 'border-yellow-400 bg-yellow-500/10'
              : 'border-gray-700 bg-gray-800/60'
          }`}
        >
          <h3 className="text-xl font-semibold mb-3 text-yellow-300">Lampu 1</h3>
          <motion.button
            onClick={() => toggleLamp('lamp1', !lamp1)}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 font-bold rounded-xl transition duration-300 ${
              lamp1 ? 'bg-yellow-400 text-black shadow-lg' : 'bg-gray-700 text-white'
            }`}
          >
            {lamp1 ? 'Turn OFF' : 'Turn ON'}
          </motion.button>
        </motion.div>

        {/* Lamp 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-8 rounded-2xl border-2 transition shadow-xl text-center ${
            lamp2
              ? 'border-yellow-400 bg-yellow-500/10'
              : 'border-gray-700 bg-gray-800/60'
          }`}
        >
          <h3 className="text-xl font-semibold mb-3 text-yellow-300">Lampu 2</h3>
          <motion.button
            onClick={() => toggleLamp('lamp2', !lamp2)}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 font-bold rounded-xl transition duration-300 ${
              lamp2 ? 'bg-yellow-400 text-black shadow-lg' : 'bg-gray-700 text-white'
            }`}
          >
            {lamp2 ? 'Turn OFF' : 'Turn ON'}
          </motion.button>
        </motion.div>

        {/* LDR Auto */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-8 rounded-2xl border-2 transition shadow-xl text-center ${
            autoMode
              ? 'border-yellow-400 bg-yellow-500/10'
              : 'border-gray-700 bg-gray-800/60'
          }`}
        >
          <h3 className="text-xl font-semibold mb-3 text-yellow-300">LDR Auto Mode</h3>
          <motion.button
            onClick={toggleAuto}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 font-bold rounded-xl transition duration-300 ${
              autoMode ? 'bg-yellow-400 text-black shadow-lg' : 'bg-gray-700 text-white'
            }`}
          >
            {autoMode ? 'Auto ON' : 'Auto OFF'}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
