import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, Star, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Activity } from '@/types';
import { Button } from '@/components/common/Button';

interface ActivityCardProps {
  activity: Activity;
  layout?: 'grid' | 'list';
  onRegister?: (activityId: number) => void;
  onToggleFavorite?: (activityId: number) => void;
}

const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  layout = 'grid',
  onRegister,
  onToggleFavorite
}) => {
  const isGridLayout = layout === 'grid';
  const isUpcoming = activity.status === 'upcoming';

  const handleRegister = () => {
    if (onRegister) {
      onRegister(Number(activity.id));
    }
  };

  const handleToggleFavorite = () => {
    if (onToggleFavorite) {
      onToggleFavorite(Number(activity.id));
    }
  };

  const cardClasses = cn(
    'bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300',
    isGridLayout ? 'flex flex-col' : 'flex flex-row'
  );

  const imageClasses = cn(
    'object-cover',
    isGridLayout ? 'w-full h-48' : 'w-32 h-32 md:w-40 md:h-40 flex-shrink-0'
  );

  const contentClasses = cn(
    'p-4',
    isGridLayout ? 'flex-1 flex flex-col' : 'flex-1'
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cardClasses}
    >
      {/* 活动图片 */}
      <div className={cn(isGridLayout ? '' : 'relative')}>
        <img
          src={'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=亲子活动插图，温馨手绘风格，柔和色彩&image_size=landscape_4_3'}
          alt={activity.title}
          className={imageClasses}
        />
        
        {/* 状态标签 */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isUpcoming && (
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
              即将开始
            </span>
          )}
        </div>
        
        {/* 收藏按钮 */}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <Heart
            className={cn(
              'w-4 h-4',
              'text-gray-400 hover:text-red-500'
            )}
          />
        </button>
      </div>

      {/* 内容区域 */}
      <div className={contentClasses}>
        {/* 标题 */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2">
            {activity.title}
          </h3>
        </div>

        {/* 描述 */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {activity.description}
        </p>

        {/* 活动信息 */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2 text-secondary-500" />
            <span>{new Date(activity.start_time).toLocaleDateString('zh-CN')} {new Date(activity.start_time).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-2 text-secondary-500" />
            <span>{Math.round((new Date(activity.end_time).getTime() - new Date(activity.start_time).getTime()) / 60000)}分钟</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-2 text-secondary-500" />
            <span>{activity.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Users className="w-4 h-4 mr-2 text-secondary-500" />
            <span>最多{activity.max_participants}人</span>
          </div>
          {activity.organizer && (
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-2">👨‍🏫</span>
              <span>{activity.organizer}</span>
            </div>
          )}
        </div>

        {/* 价格 */}
        <div className={cn(
          'flex items-center justify-between',
          isGridLayout ? 'mt-auto' : ''
        )}>
          <div className="flex items-center">
            <span className="text-xl font-bold text-primary-600">
              ¥{activity.price}
            </span>
          </div>
          
          <Button
            variant="primary"
            size="sm"
            onClick={handleRegister}
            className="px-4 py-2"
          >
            立即报名
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityCard;