'use client'

import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

export default function Footer() {
  const quickLinks = [
    { name: 'Tentang Kami', href: '#' },
    { name: 'Cara Pembelian', href: '#' },
    { name: 'Metode Pembayaran', href: '#' },
    { name: 'Syarat & Ketentuan', href: '#' },
    { name: 'Kebijakan Privasi', href: '#' },
    { name: 'FAQ', href: '#' }
  ]

  const gameCategories = [
    { name: 'Mobile Legends', count: '15+' },
    { name: 'PUBG Mobile', count: '12+' },
    { name: 'Free Fire', count: '10+' },
    { name: 'Genshin Impact', count: '8+' },
    { name: 'Call of Duty', count: '6+' },
    { name: 'Lainnya', count: '50+' }
  ]

  const paymentMethods = [
    { name: 'BCA', icon: '🏦' },
    { name: 'Mandiri', icon: '🏦' },
    { name: 'BNI', icon: '🏦' },
    { name: 'BRI', icon: '🏦' },
    { name: 'GoPay', icon: '💳' },
    { name: 'OVO', icon: '💳' },
    { name: 'DANA', icon: '💳' },
    { name: 'ShopeePay', icon: '💳' }
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'Youtube' }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-orange-500 mb-2">popbayar</h3>
              <p className="text-gray-400 text-sm">
                Platform top up game terpercaya di Indonesia. Proses cepat, aman, dan harga terjangkau.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-4 w-4" />
                <span className="text-sm">support@popbayar.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+62 812-3456-7890</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Jakarta, Indonesia</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3 mt-6">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full bg-gray-800 hover:bg-orange-600 text-gray-400 hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Link Cepat</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Game Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Kategori Game</h4>
            <ul className="space-y-2">
              {gameCategories.map((category) => (
                <li key={category.name}>
                  <a 
                    href="#"
                    className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex justify-between"
                  >
                    <span>{category.name}</span>
                    <span className="text-xs bg-gray-800 px-2 py-1 rounded">
                      {category.count}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Dapatkan penawaran terbaik dan informasi promo terbaru
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Email Anda"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                Subscribe
              </Button>
            </div>

            {/* Payment Methods */}
            <div className="mt-6">
              <h5 className="text-sm font-medium mb-3 text-gray-300">Metode Pembayaran</h5>
              <div className="grid grid-cols-4 gap-2">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="bg-gray-800 rounded p-2 text-center text-xs hover:bg-gray-700 transition-colors cursor-pointer"
                    title={method.name}
                  >
                    <div className="text-lg">{method.icon}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <Separator className="bg-gray-800" />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 popbayar. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Powered by</span>
              <span className="text-orange-500 font-semibold">Z.ai</span>
            </div>
            
            {/* Back to Top Button */}
            <Button
              onClick={scrollToTop}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-orange-500 hover:bg-gray-800"
            >
              <ArrowUp className="h-4 w-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}