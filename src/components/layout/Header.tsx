// src/components/layout/Header.tsx
'use client'
import { Mail, Phone, Clock } from 'lucide-react'

// src/components/layout/Header.tsx
export default function Header() {
  return (
    <div className="bg-primary">
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-between items-center px-4 py-2">
          {/* 中间联系信息 */}
          <div className="flex-1 flex flex-wrap justify-center items-center gap-6">
            {/* 电话 */}
            <a 
              href="tel:647-936-6822" 
              className="flex items-center text-white hover:text-yellow-300 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              <span>24/7 紧急服务热线: 647-936-6822</span>
            </a>

            {/* 邮箱 */}
            <a 
              href="mailto:info@aselectrical.com" 
              className="flex items-center text-white hover:text-yellow-300 transition-colors"
            >
              <Mail className="w-4 h-4 mr-2" />
              <span>info@syncore.com</span>
            </a>
          </div>

          {/* 右侧营业时间 */}
          <div className="ml-auto hidden md:flex items-center text-white whitespace-nowrap">
            <Clock className="w-4 h-4 mr-2" />
            <span>营业时间: 周一至周五 8:00-18:00</span>
          </div>
        </div>
      </div>
    </div>
  )
}