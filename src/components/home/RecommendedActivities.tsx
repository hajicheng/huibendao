import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, Star } from 'lucide-react';
import ActivityCard from '@/components/business/ActivityCard';
import { Button } from '@/components/common/Button';
import { Activity } from '@/types';

const recommendedActivities: Activity[] = [
  {
    id: '1',
    title: "亲子手工制作 - 纸杯动物",
    description: "和孩子一起用纸杯制作可爱的小动物，培养动手能力和创造力",
    location: "绘本岛活动中心",
    start_time: "2024-01-20T10:00:00Z",
    end_time: "2024-01-20T11:00:00Z",
    age_min: 3,
    age_max: 8,
    max_participants: 15,
    price: 68,
    status: "upcoming",
    organizer: "小美老师",
    created_at: "2024-01-15T08:00:00Z"
  },
  {
    id: '2',
    title: "绘本故事会 - 《彩虹鱼》",
    description: "通过精彩的绘本故事，培养孩子的阅读兴趣和想象力",
    location: "绘本岛阅读室",
    start_time: "2024-01-21T14:30:00Z",
    end_time: "2024-01-21T15:15:00Z",
    age_min: 4,
    age_max: 7,
    max_participants: 20,
    price: 38,
    status: "upcoming",
    organizer: "故事姐姐",
    created_at: "2024-01-15T08:00:00Z"
  },
  {
    id: '3',
    title: "亲子烘焙 - 小熊饼干",
    description: "和孩子一起制作可爱的小熊造型饼干，享受甜蜜时光",
    location: "绘本岛烘焙坊",
    start_time: "2024-01-22T15:00:00Z",
    end_time: "2024-01-22T16:30:00Z",
    age_min: 5,
    age_max: 10,
    max_participants: 8,
    price: 128,
    status: "upcoming",
    organizer: "烘焙老师",
    created_at: "2024-01-15T08:00:00Z"
  },
  {
    id: '4',
    title: "音乐律动 - 小小音乐家",
    description: "通过音乐和律动游戏，培养孩子的音乐感知能力",
    location: "绘本岛音乐室",
    start_time: "2024-01-23T10:30:00Z",
    end_time: "2024-01-23T11:20:00Z",
    age_min: 3,
    age_max: 6,
    max_participants: 12,
    price: 78,
    status: "upcoming",
    organizer: "音乐老师",
    created_at: "2024-01-15T08:00:00Z"
  }
];

interface RecommendedActivitiesProps {
  title?: string;
  subtitle?: string;
  showMoreButton?: boolean;
  maxActivities?: number;
}

const RecommendedActivities: React.FC<RecommendedActivitiesProps> = ({
  title = "亲子活动推荐",
  subtitle = "丰富的亲子时光，陪伴是最好的教育",
  showMoreButton = true,
  maxActivities = 4
}) => {
  const displayActivities = recommendedActivities.slice(0, maxActivities);

  return (
    <section className="py-16 bg-gradient-to-b from-secondary-25 to-white">
      <div className="container mx-auto px-4">
        {/* 标题区域 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="bg-secondary-100 p-3 rounded-full mr-4">
              <Calendar className="w-6 h-6 text-secondary-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-800">
              {title}
            </h2>
            <div className="bg-accent-100 p-2 rounded-full ml-4">
              <Users className="w-5 h-5 text-accent-600" />
            </div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* 活动特色标签 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <MapPin className="w-4 h-4 text-secondary-600 mr-2" />
            <span className="text-sm text-gray-700">专业场地</span>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <Clock className="w-4 h-4 text-secondary-600 mr-2" />
            <span className="text-sm text-gray-700">灵活时间</span>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <Users className="w-4 h-4 text-secondary-600 mr-2" />
            <span className="text-sm text-gray-700">小班教学</span>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
            <Star className="w-4 h-4 text-secondary-600 mr-2" />
            <span className="text-sm text-gray-700">专业导师</span>
          </div>
        </motion.div>

        {/* 活动网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {displayActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <ActivityCard activity={activity} layout="list" />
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
              variant="secondary"
              size="lg"
              onClick={() => window.location.href = '/activities'}
              className="group"
            >
              <span>探索更多活动</span>
              <Calendar className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default RecommendedActivities;