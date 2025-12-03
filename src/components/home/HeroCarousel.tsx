import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
  backgroundColor: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "绘本岛",
    subtitle: "陪伴孩子的阅读时光",
    description: "精选优质绘本，培养阅读兴趣，记录成长足迹",
    imageUrl: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20happy%20children%20reading%20books%20together%20in%20a%20cozy%20room%20with%20soft%20warm%20colors%2C%20cartoon%20style%2C%20gentle%20and%20child-friendly&image_size=landscape_16_9",
    buttonText: "开始阅读",
    buttonLink: "/books",
    backgroundColor: "from-primary-100 to-primary-50"
  },
  {
    id: 2,
    title: "亲子活动",
    subtitle: "快乐陪伴每一刻",
    description: "丰富的亲子活动，增进感情，共同成长",
    imageUrl: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20parents%20and%20children%20doing%20crafts%20together%2C%20smiling%20and%20having%20fun%2C%20warm%20family%20atmosphere%2C%20soft%20colors%2C%20cartoon%20style&image_size=landscape_16_9",
    buttonText: "探索活动",
    buttonLink: "/activities",
    backgroundColor: "from-secondary-100 to-secondary-50"
  },
  {
    id: 3,
    title: "阅读记录",
    subtitle: "见证每一步成长",
    description: "记录阅读历程，获得成就奖励，培养阅读习惯",
    imageUrl: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20a%20child%20looking%20proudly%20at%20their%20reading%20progress%20chart%20with%20colorful%20stickers%20and%20medals%2C%20encouraging%20and%20celebratory%20atmosphere&image_size=landscape_16_9",
    buttonText: "查看记录",
    buttonLink: "/reading-records",
    backgroundColor: "from-accent-100 to-accent-50"
  }
];

const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div 
      className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-3xl shadow-lg"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <AnimatePresence mode="wait">
        {heroSlides.map((slide, index) => (
          index === currentSlide && (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`absolute inset-0 bg-gradient-to-br ${slide.backgroundColor}`}
            >
              <div className="container mx-auto h-full px-4 py-8 md:py-12">
                <div className="flex flex-col lg:flex-row items-center justify-between h-full gap-8">
                  {/* 文本内容 */}
                  <div className="flex-1 text-center lg:text-left max-w-2xl">
                    <motion.h1 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      className="text-4xl md:text-6xl font-bold text-primary-800 mb-4"
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.h2 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="text-xl md:text-2xl text-primary-600 mb-6"
                    >
                      {slide.subtitle}
                    </motion.h2>
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed"
                    >
                      {slide.description}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                    >
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={() => window.location.href = slide.buttonLink}
                        className="px-8 py-3 text-lg rounded-full shadow-lg hover:shadow-xl transition-shadow"
                      >
                        {slide.buttonText}
                      </Button>
                    </motion.div>
                  </div>

                  {/* 图片 */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex-1 flex justify-center lg:justify-end"
                  >
                    <img 
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="w-full max-w-md h-64 md:h-80 object-cover rounded-2xl shadow-lg"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* 导航按钮 */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-primary-600 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-primary-600 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
      >
        <ChevronRight size={24} />
      </button>

      {/* 指示器 */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide 
                ? 'bg-white shadow-lg scale-125' 
                : 'bg-white/60 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;