import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from './Lightbox';
import { config } from '../config';

const GalleryGrid = ({ categoryId }) => {
  const [selectedImg, setSelectedImg] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const categoryImages = config.imagePaths[categoryId] || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const handleImageClick = (src, index) => {
    setSelectedImg(src);
    setSelectedIndex(index);
  };

  const handleClose = () => {
    setSelectedImg(null);
    setSelectedIndex(null);
  };

  return (
    <>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {categoryImages.map((imageFile, index) => {
          const src = `/images/${categoryId}/${imageFile}`;
          return (
            <motion.div
              key={index}
              className="overflow-hidden rounded-lg shadow-lg cursor-pointer aspect-w-1 aspect-h-1"
              layoutId={src}
              onClick={() => handleImageClick(src, index)}
              variants={itemVariants}
            >
              <motion.img
                src={src}
                alt={`${categoryId} görseli ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                whileHover={{ scale: 1.05 }}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {selectedImg && (
        <Lightbox 
          selectedImg={selectedImg} 
          setSelectedImg={handleClose} 
          images={categoryImages.map(img => `/images/${categoryId}/${img}`)}
          currentIndex={selectedIndex}
          setCurrentIndex={setSelectedIndex}
        />
      )}
    </>
  );
};

export default GalleryGrid; 