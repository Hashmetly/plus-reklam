import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-neutral-dark text-white mt-12">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white">Plus Adv Reklam</h3>
            <p className="mt-2 text-gray-300">Geniş format dijital baskı çözümleriniz için doğru adres.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Hızlı Linkler</h3>
            <ul className="mt-2 space-y-1">
              <li><Link to="/hakkimizda" className="text-gray-300 hover:text-white">Hakkımızda</Link></li>
              <li><Link to="/hizmetlerimiz" className="text-gray-300 hover:text-white">Hizmetlerimiz</Link></li>
              <li><Link to="/galeri/stand" className="text-gray-300 hover:text-white">Galeri</Link></li>
              <li><Link to="/iletisim" className="text-gray-300 hover:text-white">İletişim</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">İletişim</h3>
            <p className="mt-2 text-gray-300">Plus Adv, 41/B, Gülbahar Mah. Gülbağ Cad. No:41 34381 ŞİŞLİ / İSTANBUL</p>
            <p className="text-gray-300">Telefon: 0 212 266 66 33</p>
            <p className="text-gray-300">WhatsApp: +90 553 925 18 02</p>
            <p className="text-gray-300">Email: info@plus-reklam.com</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Plus Adv Reklam. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 