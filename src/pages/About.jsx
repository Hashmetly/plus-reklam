import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-center text-brand-primary mb-4">Hakkımızda</h1>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Plus Adv Reklam Ltd. Şti. olarak, ulusal ve uluslararası pek çok firmaya dijital baskı üretimi ve montajı konusunda hizmet vermekteyiz. Dijital baskı alanındaki beklentileri ve ihtiyaçları karşılamaya yönelik oluşturulan profesyonel UV ve solvent teknoloji makinelerimiz ile en kaliteli ürünleri, en hızlı bir şekilde müşterilerimize sunuyoruz.
          </p>
          
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Dış mekan cephe giydirme, bilboard, megalight, duvar giydirme uygulamaları, iç mekan olarak vitrin görselleri, mağaza içi uygulamalar, araç giydirme, fuar standları, roll-up, folyo kesim, örümcek stand, forex karton ayak bunlardan bazılarıdır.
            </p>
            <p className="font-semibold text-center text-brand-primary text-xl">
              “Sizler gibi düşünüp sizin için üretiyoruz.”
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-brand-primary mb-8">Kalite Politikamız</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6 bg-gray-50 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-2">1. Müşteri beklentilerini doğru anlamak</h3>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-2">2. Zamanında üretim, zamanında teslimat</h3>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-2">3. Nitelikli personel, güler yüzlü hizmettir.</h3>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-brand-primary mb-8">Misyonumuz</h2>
            <div className="text-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Rekabet gücünü sağlayacak stratejiler geliştirmek, reklamcılıkta dünyadaki teknolojik gelişmeleri yakından takip ederek müşteri beklentilerine uygun ürünler sunmak, oluşturacağımız ürünlerle müşterilerimizin pazar paylarına katkı sağlamaktır.
              </p>
              <p>
                Bugüne kadar yarattığımız bütün değerlere sahip çıkarak işe odaklanmak, çalıştığımız alanlarda en kaliteli hizmet üretimini sunmak, işimizle ilgili akla gelen ilk isim olmak, müşterilerimizin ve çalışanlarımızın memnuniyetini sürekli kılmaktır.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About; 