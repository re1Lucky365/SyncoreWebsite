// src/components/layout/Footer.tsx
import Link from 'next/link'
import { Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 公司信息 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Syncore Electrical</h3>
            <p className="text-sm">
              提供专业的电气安装、维修和咨询服务，
              致力于为客户提供最优质的服务体验。
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="hover:text-white">服务</Link></li>
              <li><Link href="/projects" className="hover:text-white">项目案例</Link></li>
              <li><Link href="/about" className="hover:text-white">关于我们</Link></li>
              <li><Link href="/contact" className="hover:text-white">联系我们</Link></li>
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">联系我们</h3>
            <ul className="space-y-2 text-sm">
              <li>📞 24/7服务热线: 647-936-6822</li>
              <li>📧 Email: info@syncore.com</li>
              <li>📍 地址: 奥克维尔</li>
            </ul>
          </div>

          {/* 社交媒体 */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">关注我们</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white"><Facebook /></a>
              <a href="#" className="hover:text-white"><Instagram /></a>
              <a href="#" className="hover:text-white"><Twitter /></a>
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          © {new Date().getFullYear()} Syncore Electrical. All rights reserved.
        </div>
      </div>
    </footer>
  )
}