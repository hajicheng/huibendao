import React from 'react';
import { motion } from 'framer-motion';
import { Book, Star, TrendingUp } from 'lucide-react';
import { PictureBookCard } from '@/components/business/PictureBookCard';
import { Button } from '@/components/common/Button';
import { PictureBook } from '@/types';

const featuredBooks: PictureBook[] = [
  {
    id: '1',
    title: "小熊宝宝系列",
    author: "佐佐木洋子",
    cover_image_url: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20cute%20little%20bear%20character%20in%20soft%20pastel%20colors%2C%20gentle%20and%20child-friendly%20style%2C%20perfect%20for%20children%27s%20book%20cover&image_size=portrait_4_3",
    price: 128,
    age_min: 0,
    age_max: 3,
    category: 'cognitive',
    rating: 4.8,
    stock: 50,
    description: "经典宝宝认知绘本，培养宝宝良好生活习惯",
    tags: ["认知", "习惯", "启蒙"],
    created_at: "2024-01-15T08:00:00Z"
  },
  {
    id: '2',
    title: "猜猜我有多爱你",
    author: "山姆·麦克布雷尼",
    cover_image_url: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20two%20rabbits%20showing%20love%20and%20affection%2C%20soft%20warm%20colors%2C%20gentle%20children%27s%20book%20illustration%20style&image_size=portrait_4_3",
    price: 98,
    age_min: 3,
    age_max: 6,
    category: 'emotion',
    rating: 4.9,
    stock: 30,
    description: "经典亲情绘本，表达爱与被爱的美好情感",
    tags: ["亲情", "爱", "情感"],
    created_at: "2024-01-15T08:00:00Z"
  },
  {
    id: '3',
    title: "好饿的毛毛虫",
    author: "艾瑞·卡尔",
    cover_image_url: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20colorful%20hungry%20caterpillar%20with%20bright%20vibrant%20colors%2C%20whimsical%20children%27s%20book%20style%2C%20fun%20and%20educational&image_size=portrait_4_3",
    price: 88,
    age_min: 2,
    age_max: 5,
    category: 'cognitive',
    rating: 4.7,
    stock: 75,
    description: "经典洞洞书，认识数字和食物，培养阅读兴趣",
    tags: ["数字", "食物", "洞洞书"],
    created_at: "2024-01-15T08:00:00Z"
  },
  {
    id: '4',
    title: "我爸爸",
    author: "安东尼·布朗",
    cover_image_url: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=hand-drawn%20illustration%20of%20father%20and%20child%20in%20whimsical%20surreal%20style%2C%20warm%20family%20atmosphere%2C%20children%27s%20book%20illustration&image_size=portrait_4_3",
    price: 108,
    age_min: 3,
    age_max: 6,
    category: 'family',
    rating: 4.8,
    stock: 25,
    description: "幽默温情的父爱绘本，展现爸爸的多才多艺",
    tags: ["父爱", "亲情", "幽默"],
    created_at: "2024-01-15T08:00:00Z"
  }
];

interface FeaturedBooksProps {
  title?: string;
  subtitle?: string;
  showMoreButton?: boolean;
  maxBooks?: number;
}

const FeaturedBooks: React.FC<FeaturedBooksProps> = ({
  title = "热门绘本推荐",
  subtitle = "精选优质绘本，陪伴孩子快乐成长",
  showMoreButton = true,
  maxBooks = 4
}) => {
  const displayBooks = featuredBooks.slice(0, maxBooks);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-primary-25">
      <div className="container mx-auto px-4">
        {/* 标题区域 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary-100 p-3 rounded-full mr-4">
              <Book className="w-6 h-6 text-primary-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-800">
              {title}
            </h2>
            <div className="bg-accent-100 p-2 rounded-full ml-4">
              <Star className="w-5 h-5 text-accent-600" />
            </div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* 书籍网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {displayBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <PictureBookCard book={book} />
            </motion.div>
          ))}
        </div>

        {/* 更多按钮 */}
        {showMoreButton && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center"
          >
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.location.href = '/books'}
              className="group"
            >
              <span>查看更多绘本</span>
              <TrendingUp className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedBooks;