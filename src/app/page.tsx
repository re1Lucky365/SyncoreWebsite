// src/app/page.tsx
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-2 md:py-24 hero-section" style={{
  backgroundImage: `url('/images/as_slide-2.jpg')`,  // 修改这行
  
}}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl space-y-0 sm:space-y-1 md:space-y-4 lg:space-y-6 sm:pt-2 md:pt-8 lg:pt-12 m-0">
            <h1 className="text-1xl sm:text-3xl md:text-5xl font-bold m-3">
              专业的电气服务解决方案
            </h1>
            <p className=" text-sm sm:text-base">
              提供全方位的电气安装、维修和咨询服务，
              为您的家居和商业空间保驾护航。
            </p>
            <div className="flex gap-4">
              <Link 
                href="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-md font-medium hover:bg-blue-50 transition-colors"
              >
                联系我们
              </Link>
              <Link 
                href="/services"
                className="border border-white px-6 py-3 rounded-md font-medium hover:bg-white/10 transition-colors"
              >
                了解更多
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 服务特点 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">我们的服务</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: '电气安装',
                description: '专业的商业和住宅电气安装服务',
                link: '/services#installation'
              },
              {
                title: '维修保养',
                description: '24/7紧急维修和定期保养服务',
                link: '/services#maintenance'
              },
              {
                title: '安全检测',
                description: '全面的电气安全检测和评估',
                link: '/services#inspection'
              }
            ].map((service) => (
              <div 
                key={service.title}
                className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link 
                  href={service.link}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700"
                >
                  了解更多 <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 联系我们 */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">需要专业的电气服务？</h2>
          <p className="text-xl text-gray-600 mb-8">
            我们随时准备为您提供专业的解决方案
          </p>
          <Link 
            href="/contact"
            className="bg-custom-green text-white px-8 py-4 rounded-md font-medium hover:bg-blue-700 transition-colors inline-flex items-center"
          >
            立即联系 <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}