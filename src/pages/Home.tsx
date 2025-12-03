import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, BookOpen, Users, Award, Star, Sparkles } from 'lucide-react';
import HeroCarousel from '@/components/home/HeroCarousel';
import FeaturedBooks from '@/components/home/FeaturedBooks';
import RecommendedActivities from '@/components/home/RecommendedActivities';
import HomeSearch from '@/components/home/HomeSearch';
import { Button } from '@/components/common/Button';
import { SearchFilters } from '@/components/home/HomeSearch';
import { useUIStore } from '@/stores/uiStore';

const Home: React.FC = () => {
  const { showSuccess } = useUIStore();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string, filters: SearchFilters) => {
    setSearchQuery(query);
    // 这里可以集成实际的搜索逻辑
    showSuccess(`搜索 "${query}" 的结果将在这里显示`);
    console.log('搜索参数:', { query, filters });
  };

  const stats = [
    {
      icon: BookOpen,
      number: "10,000+",
      label: "精选绘本",
      color: "text-primary-600",
      bgColor: "bg-primary-100"
    },
    {
      icon: Users,
      number: "50,000+",
      label: "快乐家庭",
      color: "text-secondary-600",
      bgColor: "bg-secondary-100"
    },
    {
      icon: Award,
      number: "100+",
      label: "亲子活动",
      color: "text-accent-600",
      bgColor: "bg-accent-100"
    },
    {
      icon: Heart,
      number: "98%",
      label: "用户好评",
      color: "text-pink-600",
      bgColor: "bg-pink-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-25 via-white to-secondary-25">
      {/* Hero区域 */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <HeroCarousel />
      </section>

      {/* 搜索区域 */}
      <section className="container mx-auto px-4 py-8">
        <HomeSearch onSearch={handleSearch} />
      </section>

      {/* 统计数据 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="text-center group"
                >
                  <div className={`${stat.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`${stat.color} w-8 h-8`} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 特色介绍 */}
      <section className="py-16 bg-gradient-to-r from-primary-50 to-secondary-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-accent-600 mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-primary-800">
                为什么选择绘本岛？
              </h2>
              <Sparkles className="w-8 h-8 text-accent-600 ml-3" />
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              专业的内容团队，贴心的服务体验，让每一次阅读都成为美好的回忆
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "专业内容",
                description: "精选全球优质绘本，专业团队严格把关，确保内容健康有益",
                icon: BookOpen,
                color: "primary"
              },
              {
                title: "亲子互动",
                description: "丰富的亲子活动，增进家庭感情，让陪伴更有意义",
                icon: Users,
                color: "secondary"
              },
              {
                title: "成长记录",
                description: "记录孩子的阅读历程，见证每一步成长，培养阅读习惯",
                icon: Award,
                color: "accent"
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              const colorClasses = {
                primary: "bg-primary-100 text-primary-600",
                secondary: "bg-secondary-100 text-secondary-600",
                accent: "bg-accent-100 text-accent-600"
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className={`${colorClasses[feature.color as keyof typeof colorClasses]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 热门绘本推荐 */}
      <FeaturedBooks />

      {/* 亲子活动推荐 */}
      <RecommendedActivities />

      {/* 用户评价 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-4">
              用户真实评价
            </h2>
            <p className="text-lg text-gray-600">
              听听其他家长的使用感受
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "小雨妈妈",
                avatar: "👩",
                rating: 5,
                comment: "绘本岛的绘本质量很高，孩子特别喜欢。亲子活动也很有趣，增进了我们的感情。",
                location: "北京"
              },
              {
                name: "乐乐爸爸",
                avatar: "👨",
                rating: 5,
                comment: "阅读记录功能很棒，可以看到孩子的阅读进步。客服服务也很贴心。",
                location: "上海"
              },
              {
                name: "甜甜妈妈",
                avatar: "👩‍🦰",
                rating: 5,
                comment: "界面设计很温馨，操作简单。孩子自己都能轻松找到喜欢的绘本。",
                location: "广州"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gradient-to-br from-primary-25 to-secondary-25 rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3">{review.avatar}</div>
                  <div>
                    <div className="font-semibold text-gray-800">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.location}</div>
                  </div>
                  <div className="ml-auto flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA区域 */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              开始您的绘本之旅
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              加入绘本岛，让阅读成为孩子最美好的童年回忆
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.location.href = '/register'}
                className="px-8 py-3 text-lg"
              >
                免费注册
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.location.href = '/books'}
                className="px-8 py-3 text-lg bg-white/10 border-white text-white hover:bg-white/20"
              >
                浏览绘本
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 底部信息 */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">绘本岛</h3>
              <p className="text-gray-300 leading-relaxed">
                专注于为家庭提供优质绘本和亲子活动服务，让阅读成为连接亲情的桥梁。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="/books" className="hover:text-primary-300 transition-colors">绘本库</a></li>
                <li><a href="/activities" className="hover:text-primary-300 transition-colors">亲子活动</a></li>
                <li><a href="/reading-records" className="hover:text-primary-300 transition-colors">阅读记录</a></li>
                <li><a href="/profile" className="hover:text-primary-300 transition-colors">个人中心</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">帮助中心</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="/help" className="hover:text-primary-300 transition-colors">使用指南</a></li>
                <li><a href="/faq" className="hover:text-primary-300 transition-colors">常见问题</a></li>
                <li><a href="/contact" className="hover:text-primary-300 transition-colors">联系我们</a></li>
                <li><a href="/feedback" className="hover:text-primary-300 transition-colors">意见反馈</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">联系方式</h4>
              <div className="space-y-2 text-gray-300">
                <p>客服热线：400-123-4567</p>
                <p>工作时间：9:00-18:00</p>
                <p>邮箱：service@huibendao.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 绘本岛. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;