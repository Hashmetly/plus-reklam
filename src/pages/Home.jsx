import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { config } from '../../public/images/stand/config';

// Icons for services section
const ServiceIcon = ({ d }) => (
  <svg className="w-12 h-12 mb-4 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
  </svg>
);

const Home = () => {
  const heroBackgroundImage = '/images/sahne/67b3e12c-b33e-4dbd-8fed-ad04ff1ba4fd.jpg';

  const services = [
    { title: 'Fuar Standları', description: 'Markanızı öne çıkaran, modüler ve yaratıcı fuar standı tasarımları.', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { title: 'Araç Giydirme', description: 'Şirket araçlarınızı, markanızın gezici reklam panolarına dönüştürün.', icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z' },
    { title: 'Cephe & Tabela', description: 'Bina cephe giydirme ve modern tabela sistemleriyle kalıcı bir iz bırakın.', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' }
  ];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <motion.section
        className="relative bg-cover bg-center bg-no-repeat py-32 md:py-48 text-white"
        style={{ backgroundImage: `url(${heroBackgroundImage})` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative container mx-auto px-4 text-center z-10">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Görsel Çözümlerde Sanat ve Teknoloji
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto mb-8 font-light"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Geniş format dijital baskı, fuar standları ve yaratıcı reklam çözümleriyle markanızın potansiyelini ortaya çıkarıyoruz.
          </motion.p>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link
              to="/galeri/stand"
              className="bg-brand-primary text-white font-bold py-3 px-10 rounded-full text-lg hover:bg-brand-primary-dark transition-colors duration-300 transform hover:scale-105 inline-block"
            >
              Portfolyomuzu Keşfedin
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <section className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-neutral-dark mb-4">Neler Yapıyoruz?</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">İhtiyaçlarınıza özel, yaratıcı ve kaliteli çözümler üretiyoruz.</p>
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="p-8 bg-neutral-light rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <ServiceIcon d={service.icon} />
              <h3 className="text-2xl font-bold text-brand-secondary mb-2">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Gallery Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 text-neutral-dark">Öne Çıkan Çalışmalarımız</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Yaratıcılığın ve kalitenin buluştuğu projelerimizden ilham alın.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {config.galleryCategories.slice(0, 6).map((category, index) => {
              const firstImage = config.imagePaths[category.id]?.[0];
              const imageUrl = firstImage ? `/images/${category.id}/${firstImage}` : `https://via.placeholder.com/400x300/0D47A1/FFFFFF?text=${encodeURIComponent(category.name)}`;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to={`/galeri/${category.id}`} className="block group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                    <div className="relative">
                      <img src={imageUrl} alt={category.name} className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-400"/>
                      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                        <h3 className="text-white text-2xl font-bold">{category.name}</h3>
                        <p className="text-gray-200 text-sm">{category.description}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
          <div className="text-center mt-12">
              <Link to="/galeri/stand" className="text-brand-secondary font-semibold hover:underline text-lg">
                  Tüm Kategorileri Gör →
              </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-brand-secondary text-white rounded-lg p-12 text-center shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Projenizi Hayata Geçirelim</h2>
          <p className="max-w-2xl mx-auto mb-8">Aklınızdaki fikri veya projenizi bizimle paylaşın, size özel çözümlerle hayallerinizi gerçeğe dönüştürelim.</p>
          <Link
            to="/iletisim"
            className="bg-brand-primary text-white font-bold py-3 px-10 rounded-full text-lg hover:bg-brand-primary-dark transition-colors duration-300 transform hover:scale-105 inline-block"
          >
            Ücretsiz Teklif Alın
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 