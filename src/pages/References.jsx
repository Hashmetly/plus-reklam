import { motion } from 'framer-motion';

const references = [
  { name: 'BAHÇEŞEHİR ÜNİVERSİTESİ' },
  { name: 'ATLAS ÜNİVERSİTESİ' },
  { name: 'ALTINBAŞ ÜNİVERSİTESİ' },
  { name: 'NİŞANTAŞI ÜNİVERSİTESİ' },
  { name: 'HSBC' },
  { name: 'QNB' },
  { name: 'İŞ BANKASI' },
  { name: 'DENİZBANK' },
  { name: 'TUBORG' },
  { name: 'ŞOK MARKET' },
  { name: 'TAB GIDA' },
  { name: 'MUDO' },
  { name: 'TWİGY' },
  { name: 'YATAŞ' },
  { name: 'ENZA HOME' },
  { name: 'GEO KOLEJİ' },
  { name: 'SARAR' },
  { name: 'DAMAT' },
  { name: 'DUFY' },
  { name: 'HATEMOĞLU' },
  { name: 'ENPLUS' },
  { name: 'PAŞABAHÇE' },
  { name: 'KONYALI SAAT' },
  { name: 'FREŞA' },
  { name: 'ALTINBAŞ' },
];

const References = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-center text-brand-primary mb-4">Referanslarımız</h1>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Birlikte çalıştığımız ve değer kattığımız değerli iş ortaklarımızdan bazıları.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {references.map((ref, index) => (
              <motion.div
                key={index}
                className="p-8 bg-gray-50 rounded-lg shadow-md text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h2 className="text-2xl font-bold text-brand-primary">{ref.name}</h2>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default References; 