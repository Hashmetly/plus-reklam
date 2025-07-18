import { useParams, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../../public/images/stand/config';
import GalleryGrid from '../components/GalleryGrid';

const Gallery = () => {
  const { category } = useParams();
  const location = useLocation();
  const currentCategory = config.galleryCategories.find(c => c.id === category) || config.galleryCategories[0];
  
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-brand-primary mb-4">Galeri</h1>
      <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        Projelerimizden seçmeler. Farklı kategorilerdeki çalışmalarımızı incelemek için aşağıdaki menüyü kullanabilirsiniz.
      </p>

      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
        {config.galleryCategories.map(cat => (
          <NavLink
            key={cat.id}
            to={`/galeri/${cat.id}`}
            className={({ isActive }) =>
              `px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-200 ${
                isActive ? 'bg-brand-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-brand-primary hover:text-white'
              }`
            }
          >
            {cat.name}
          </NavLink>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">{currentCategory.name}</h2>
            <p className="text-gray-500 mt-1">{currentCategory.description}</p>
          </div>
          <GalleryGrid categoryId={category} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Gallery; 