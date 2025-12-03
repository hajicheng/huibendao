import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { BOOK_CATEGORIES, AGE_RANGES } from '@/constants';

interface SearchFilters {
  category: string;
  ageRange: string;
  priceRange: [number, number];
  sortBy: string;
}

interface HomeSearchProps {
  onSearch: (query: string, filters: SearchFilters) => void;
  placeholder?: string;
  showFilters?: boolean;
}

const HomeSearch: React.FC<HomeSearchProps> = ({
  onSearch,
  placeholder = "搜索绘本、活动、作者...",
  showFilters = true
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    category: '',
    ageRange: '',
    priceRange: [0, 200],
    sortBy: 'relevance'
  });

  const handleSearch = () => {
    if (searchQuery.trim() || Object.values(filters).some(v => v !== '' && v !== 0)) {
      onSearch(searchQuery.trim(), filters);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setFilters({
      category: '',
      ageRange: '',
      priceRange: [0, 200],
      sortBy: 'relevance'
    });
  };

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* 搜索栏 */}
      <div className="relative">
        <div className="relative flex items-center bg-white rounded-full shadow-lg border-2 border-primary-100 focus-within:border-primary-300 transition-colors">
          <div className="pl-6 pr-3">
            <Search className="w-5 h-5 text-primary-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            className="flex-1 py-4 pr-12 text-gray-700 bg-transparent outline-none placeholder-gray-400"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-16 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={18} />
            </button>
          )}
          {showFilters && (
            <button
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className={`px-4 py-2 mr-2 rounded-full transition-colors ${
                showFilterPanel 
                  ? 'bg-primary-100 text-primary-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Filter size={18} />
            </button>
          )}
          <Button
            variant="primary"
            onClick={handleSearch}
            className="rounded-l-none rounded-r-full px-8"
          >
            搜索
          </Button>
        </div>

        {/* 热门搜索标签 */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500 mr-2">热门搜索：</span>
          {['小熊宝宝', '猜猜我有多爱你', '亲子手工', '绘本故事会', '烘焙体验'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="px-3 py-1 text-sm bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* 筛选面板 */}
      {showFilterPanel && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 分类筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                绘本分类
              </label>
              <select
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-transparent"
              >
                <option value="">全部分类</option>
                {BOOK_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 年龄筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                适合年龄
              </label>
              <select
                value={filters.ageRange}
                onChange={(e) => updateFilter('ageRange', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-transparent"
              >
                <option value="">全部年龄</option>
                {AGE_RANGES.map((age) => (
                  <option key={age.label} value={age.label}>
                    {age.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 价格范围 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                价格范围
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="最低价"
                  value={filters.priceRange[0]}
                  onChange={(e) => updateFilter('priceRange', [Number(e.target.value), filters.priceRange[1]])}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-transparent"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  placeholder="最高价"
                  value={filters.priceRange[1]}
                  onChange={(e) => updateFilter('priceRange', [filters.priceRange[0], Number(e.target.value)])}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-transparent"
                />
              </div>
            </div>

            {/* 排序方式 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                排序方式
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-300 focus:border-transparent"
              >
                <option value="relevance">相关度</option>
                <option value="price_asc">价格从低到高</option>
                <option value="price_desc">价格从高到低</option>
                <option value="rating">评分最高</option>
                <option value="newest">最新发布</option>
              </select>
            </div>
          </div>

          {/* 筛选操作按钮 */}
          <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-100">
            <Button
              variant="outline"
              onClick={() => {
                setFilters({
                  category: '',
                  ageRange: '',
                  priceRange: [0, 200],
                  sortBy: 'relevance'
                });
              }}
            >
              重置
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                handleSearch();
                setShowFilterPanel(false);
              }}
            >
              应用筛选
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default HomeSearch;
export type { SearchFilters };