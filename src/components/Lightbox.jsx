import { motion } from 'framer-motion';

const Lightbox = ({ selectedImg, setSelectedImg, images, currentIndex, setCurrentIndex }) => {
  const handleClick = (e) => {
    if (e.target.classList.contains('backdrop')) {
      setSelectedImg(null);
    }
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(prevIndex);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 backdrop"
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <button 
        onClick={handlePrev} 
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black bg-opacity-50 rounded-full p-2 text-2xl z-50 hover:bg-opacity-75 transition"
      >
        &#10094;
      </button>
      <motion.img
        key={images[currentIndex]}
        src={images[currentIndex]}
        alt="Büyük boyutlu görsel"
        className="max-w-[90%] max-h-[90%] object-contain rounded-lg shadow-2xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      />
      <button 
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black bg-opacity-50 rounded-full p-2 text-2xl z-50 hover:bg-opacity-75 transition"
      >
        &#10095;
      </button>
    </motion.div>
  );
};

export default Lightbox; 