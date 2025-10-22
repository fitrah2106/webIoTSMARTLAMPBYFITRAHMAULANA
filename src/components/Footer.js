export default function Footer() {
  return (
    <footer className="w-full text-center py-3 bg-gray-900 text-gray-400 text-sm">
      © {new Date().getFullYear()} Smart Lamp IoT — Developed by 
      <span className="text-yellow-400 font-semibold"> Fitrah Maulana Malik</span>
    </footer>
  );
}
