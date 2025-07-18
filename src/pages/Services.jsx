import { motion } from 'framer-motion';

const services = [
  {
    title: 'İç Mekan Uygulamaları',
    description: 'Genellikle aşırı sıcak ve yağmur gibi normal hava koşullarının dışındaki kötü hava koşullarına maruz kalmayacak yerler için kullanılacak görsellerde iç mekan dijital baskı tercih edilir. İç mekan baskı, yüksek kalite çözünürlükte baskı olduğu için canlılık ile birlikte mükemmel görünüm sağlar. Farklı şehirlerdeki mağazalarınızın iç mekan görselleri bize emanet.',
  },
  {
    title: 'Etkinlik Çözümleri',
    description: 'PLUS ADV REKLAM olarak; Fuar, konser, konferans, özel günler gibi sahne kullanımı gerektiren organizasyonlarınızda özgün tasarımlar, yüksek kalite ve ebattaki baskı çözümlerini üretimden uygulamaya her aşamasını içeren bir paketle sizlere sunmaktayız.',
  },
  {
    title: 'Cephe Kaplama',
    description: 'Cephe kaplama her türlü firma için düşük maliyetli reklam seçeneklerinin başında gelir. Uzun ömürlü yapısı ile yıllarca değiştirmeden kullanılabildiği gibi istenirse yeni kampanyalar yeni duyurular yapmak amacı ile sökülüp kolaylıkla yenisi ile değiştirilebilir. Kaplama yüzeyine göre çesitli materyaller ve teknikler kullanılarak yapılan uygulamaların basında One Way Vision, Folyo kaplama, Vinil germe, Kumlu Folyo gelmektedir.',
  },
  {
    title: 'Araç Kaplama',
    description: 'Açık hava reklamcılığında reklamın hedefe ulaşması açısından en önemli mecralardan birisi de araç giydirmedir. Araç giydirme bütçesi televizyon, radyo, gazete gibi reklam kurumlarına verilen bütçenin çok daha altındadır. PLUS ADV REKLAM, araç üzerine bölgesel veya komple kaplama ihtiyaçlarınızda daima yanınızdadır.',
  },
  {
    title: 'Pratik Stand Sistemleri',
    description: 'Örümcek Stand, Rollup, Olta Bayrak, Display Ürünler. Müşterilerimizin pratik bir şekilde reklamlarını dikkat çekici ve bulunduğu ortama uygun olarak göstermek amacıyla kullandıkları mekanizmalı veya mekanizmasız sistemlerden oluşur. Reklam, tanıtım, bilgilendirme ve uyarı amaçlı duyuruları uzun ömürlü çerçeve ve display ürünleriyle kolayca gerçekleştirilebilir.',
  },
   {
    title: 'Diğer Hizmetler',
    description: 'Vitrin Uygulama Cephe Giydirme Uygulamaları, One way vision, Etkinlik Çözümleri - Event Sahne Uygulamaları, Display, POP, Billboard - Raket Pano, Fuar - Stand Uygulamaları',
  },
];

const Services = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-center text-brand-primary mb-12">Hizmetlerimiz</h1>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h2 className="text-2xl font-bold text-brand-primary mb-4">{service.title}</h2>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services; 