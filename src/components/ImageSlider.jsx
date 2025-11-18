import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";

export default function ImageSlider({ images = [], autoplay = true, interval = 3500 }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false); // fullscreen
  const timerRef = useRef();

  useEffect(() => {
    if (!autoplay) return;
    timerRef.current = setInterval(() => {
      setIndex(i => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(timerRef.current);
  }, [images.length, autoplay, interval]);

  useEffect(() => {
    // pause autoplay on mouse over
    const clear = () => clearInterval(timerRef.current);
    return () => clear();
  }, []);

  if (!images || images.length === 0) return null;

  const prev = () => setIndex(i => (i - 1 + images.length) % images.length);
  const next = () => setIndex(i => (i + 1) % images.length);

  return (
    <div className="w-full max-w-md">
      <div className="relative rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[index]}
            src={images[index]}
            alt=""
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45 }}
            className="w-full h-64 object-cover cursor-zoom-in"
          />
        </AnimatePresence>

        <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-full p-2">
          <FiChevronLeft />
        </button>
        <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-full p-2">
          <FiChevronRight />
        </button>

        <button
          onClick={() => setOpen(true)}
          className="absolute right-2 bottom-2 bg-white/90 dark:bg-black/60 text-gray-800 dark:text-gray-100 rounded-md px-2 py-1 flex items-center gap-1"
        >
          <FiMaximize2 /> Voir
        </button>
      </div>

      {/* thumbnails */}
      <div className="flex gap-2 mt-3 justify-center">
        {images.map((img, i) => (
          <img
            key={img}
            src={img}
            onClick={() => setIndex(i)}
            className={`w-14 h-14 object-cover rounded-md cursor-pointer border-2 ${i === index ? 'border-blue-500' : 'border-transparent'}`}
            alt=""
          />
        ))}
      </div>

      {/* Fullscreen modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-w-4xl w-full">
            <button onClick={() => setOpen(false)} className="absolute right-2 top-2 text-white z-10 p-2 rounded-md bg-black/40">
              <FiX size={22} />
            </button>
            <AnimatePresence mode="wait">
              <motion.img
                key={images[index] + "-full"}
                src={images[index]}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="w-full max-h-[80vh] object-contain rounded-md"
                alt=""
              />
            </AnimatePresence>

            {/* Prev/Next in fullscreen */}
            <button onClick={() => setIndex(i => (i - 1 + images.length) % images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 bg-black/40 rounded-full">
              <FiChevronLeft />
            </button>
            <button onClick={() => setIndex(i => (i + 1) % images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 bg-black/40 rounded-full">
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
