import { cn } from '@/lib/utils'
import { PictureBook } from '@/types'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { ShoppingCart, Heart, Star, Clock, Users } from 'lucide-react'
import { formatPrice, getAgeRange } from '@/lib/utils'

interface PictureBookCardProps {
  book: PictureBook
  onAddToCart?: (book: PictureBook) => void
  onToggleFavorite?: (bookId: string) => void
  onViewDetail?: (book: PictureBook) => void
  isFavorite?: boolean
  showActions?: boolean
  className?: string
}

export function PictureBookCard({ 
  book, 
  onAddToCart, 
  onToggleFavorite, 
  onViewDetail, 
  isFavorite = false,
  showActions = true,
  className 
}: PictureBookCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    onAddToCart?.(book)
  }
  
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggleFavorite?.(book.id)
  }
  
  const handleViewDetail = () => {
    onViewDetail?.(book)
  }
  
  return (
    <Card 
      className={cn('overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105', className)}
      hover
      onClick={handleViewDetail}
    >
      {/* 封面图片 */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={book.cover_image_url || 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=温馨可爱的绘本封面，手绘风格，柔和色彩，童趣设计&image_size=portrait_4_3'}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        
        {/* 收藏按钮 */}
        {showActions && (
          <button
            onClick={handleToggleFavorite}
            className={cn(
              'absolute top-3 right-3 p-2 rounded-full transition-all duration-200',
              'bg-white/80 backdrop-blur-sm shadow-soft hover:shadow-soft-lg',
              isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
            )}
          >
            <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
          </button>
        )}
        
        {/* 年龄标签 */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            {getAgeRange(book.age_min, book.age_max)}
          </span>
        </div>
        
        {/* 评分 */}
        {book.rating > 0 && (
          <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs font-medium text-gray-700">{book.rating}</span>
          </div>
        )}
      </div>
      
      {/* 内容区域 */}
      <CardContent className="space-y-3">
        {/* 标题和作者 */}
        <div>
          <CardTitle className="text-base line-clamp-2">{book.title}</CardTitle>
          {book.author && (
            <CardDescription className="text-sm text-gray-600">
              作者：{book.author}
            </CardDescription>
          )}
        </div>
        
        {/* 描述 */}
        {book.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {book.description}
          </p>
        )}
        
        {/* 标签 */}
        {book.tags && book.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {book.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* 价格和库存 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-primary-600">
              {formatPrice(book.price)}
            </span>
            {book.stock <= 5 && book.stock > 0 && (
              <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                仅剩{book.stock}本
              </span>
            )}
          </div>
          
          {showActions && (
            <Button
              size="sm"
              variant="primary"
              onClick={handleAddToCart}
              disabled={book.stock === 0}
              className="flex items-center space-x-1"
            >
              <ShoppingCart className="w-3 h-3" />
              <span>{book.stock === 0 ? '缺货' : '加入购物车'}</span>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// 书单卡片（横向布局）
export function PictureBookListCard({ 
  book, 
  onAddToCart, 
  onToggleFavorite, 
  onViewDetail, 
  isFavorite = false,
  showActions = true,
  className 
}: PictureBookCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    onAddToCart?.(book)
  }
  
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggleFavorite?.(book.id)
  }
  
  const handleViewDetail = () => {
    onViewDetail?.(book)
  }
  
  return (
    <Card 
      className={cn('flex space-x-4 cursor-pointer transition-all duration-300 hover:shadow-soft-lg', className)}
      hover
      onClick={handleViewDetail}
    >
      {/* 封面图片 */}
      <div className="relative w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden">
        <img
          src={book.cover_image_url || 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=温馨可爱的绘本封面，手绘风格，柔和色彩，童趣设计&image_size=portrait_4_3'}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        
        {/* 收藏按钮 */}
        {showActions && (
          <button
            onClick={handleToggleFavorite}
            className={cn(
              'absolute top-2 right-2 p-1 rounded-full transition-all duration-200',
              'bg-white/80 backdrop-blur-sm shadow-soft',
              isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
            )}
          >
            <Heart className={cn('w-3 h-3', isFavorite && 'fill-current')} />
          </button>
        )}
      </div>
      
      {/* 内容区域 */}
      <CardContent className="flex-1 p-0 space-y-2">
        {/* 标题和作者 */}
        <div>
          <CardTitle className="text-base line-clamp-2">{book.title}</CardTitle>
          {book.author && (
            <CardDescription className="text-sm">
              作者：{book.author}
            </CardDescription>
          )}
        </div>
        
        {/* 描述 */}
        {book.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {book.description}
          </p>
        )}
        
        {/* 元信息 */}
        <div className="flex items-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3" />
            <span>{getAgeRange(book.age_min, book.age_max)}</span>
          </div>
          
          {book.rating > 0 && (
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 text-yellow-400 fill-current" />
              <span>{book.rating}</span>
            </div>
          )}
        </div>
        
        {/* 价格和操作 */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-primary-600">
              {formatPrice(book.price)}
            </span>
            {book.stock <= 5 && book.stock > 0 && (
              <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                仅剩{book.stock}本
              </span>
            )}
          </div>
          
          {showActions && (
            <Button
              size="sm"
              variant="primary"
              onClick={handleAddToCart}
              disabled={book.stock === 0}
              className="flex items-center space-x-1"
            >
              <ShoppingCart className="w-3 h-3" />
              <span>{book.stock === 0 ? '缺货' : '加入购物车'}</span>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}