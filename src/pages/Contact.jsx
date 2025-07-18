import { motion } from 'framer-motion';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mesajınız gönderildi! (Bu form şu an için aktif değildir.)");
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-brand-primary mb-4">İletişim</h1>
      <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        Projeniz hakkında konuşmak veya teklif almak için bize ulaşın. Size yardımcı olmaktan mutluluk duyarız.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-bold mb-4">Bize Yazın</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Adınız Soyadınız</label>
              <input type="text" id="name" name="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-posta Adresiniz</label>
              <input type="email" id="email" name="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mesajınız</label>
              <textarea id="message" name="message" rows="4" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-md hover:bg-brand-primary-dark transition-colors">
                Mesajı Gönder
              </button>
            </div>
          </form>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
            <div>
              <h2 className="text-2xl font-bold mb-4">İletişim Bilgilerimiz</h2>
              <div className="space-y-3 text-lg">
                <p><strong>Adres:</strong> Plus Adv, 41/B, Gülbahar Mah. Gülbağ Cad. No:41 34381 ŞİŞLİ / İSTANBUL</p>
                <p><strong>Telefon:</strong> 0 212 266 66 33</p>
                <p><strong>WhatsApp:</strong> +90 553 925 18 02</p>
                <p><strong>E-posta:</strong> info@plus-reklam.com</p>
              </div>
            </div>
            <div>
                <h2 className="text-2xl font-bold mb-4">Konumumuz</h2>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3007.7493260064725!2d28.99197071283531!3d41.07447177122177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab6f7475bac87%3A0x5bc26a5d76ef870a!2sPlus%20Adv!5e0!3m2!1str!2str!4v1752876560522!5m2!1str!2str" 
                        width="100%" 
                        height="100%" 
                        style={{border:0}} 
                        allowFullScreen="" 
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Harita Konumu"
                    ></iframe>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact; 