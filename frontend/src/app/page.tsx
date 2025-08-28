'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Target, 
  Users, 
  ShoppingCart, 
  Gift,
  Star,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Trophy className="w-8 h-8 text-indigo-600 mr-3" />
              <h1 className="text-2xl font-bold text-indigo-600">Suerte360</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/admin/login">
                <Button variant="outline" size="sm">
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-pink-600/10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="animate-bounce">
                <Sparkles className="w-20 h-20 text-indigo-600" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Bienvenido a{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Suerte360
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              La plataforma definitiva de sorteos donde tus compras se convierten en oportunidades de ganar increíbles premios
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/gran-premio">
                <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg px-8 py-4">
                  <Trophy className="w-5 h-5 mr-2" />
                  Ver Gran Premio
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              
              <Link href="/ruleta">
                <Button size="lg" variant="outline" className="border-indigo-300 text-indigo-600 hover:bg-indigo-50 text-lg px-8 py-4">
                  <Target className="w-5 h-5 mr-2" />
                  Girar Ruleta
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Cómo Funciona?</h2>
            <p className="text-xl text-gray-600">Tres pasos simples para comenzar a ganar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="mx-auto w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Regístrate</h3>
              <p className="text-gray-600 mb-6">
                Crea tu cuenta con tus datos básicos y únete a nuestra comunidad de ganadores
              </p>
              <Link href="/registro-cliente">
                <Button className="bg-indigo-600 hover:bg-indigo-700">
                  Registrarme Ahora
                </Button>
              </Link>
            </div>

            <div className="text-center p-6">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <ShoppingCart className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Compra</h3>
              <p className="text-gray-600 mb-6">
                Realiza tus compras normales y registra tus códigos para participar en los sorteos
              </p>
              <Link href="/registro-compra">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Registrar Compra
                </Button>
              </Link>
            </div>

            <div className="text-center p-6">
              <div className="mx-auto w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6">
                <Gift className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. ¡Gana!</h3>
              <p className="text-gray-600 mb-6">
                Gira la ruleta con tus códigos y participa automáticamente en el gran sorteo
              </p>
              <Link href="/ruleta">
                <Button className="bg-pink-600 hover:bg-pink-700">
                  Girar Ruleta
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <Star className="w-16 h-16 text-yellow-300" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ¡Tu Suerte Te Está Esperando!
          </h2>
          
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            No pierdas más tiempo. Únete a miles de personas que ya están ganando increíbles premios con Suerte360
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/registro-cliente">
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 text-lg px-8 py-4">
                <Users className="w-5 h-5 mr-2" />
                Comenzar Ahora
              </Button>
            </Link>
            
            <Link href="/gran-premio">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600 text-lg px-8 py-4">
                <Trophy className="w-5 h-5 mr-2" />
                Ver Premios
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <Trophy className="w-8 h-8 text-indigo-400 mr-3" />
                <h3 className="text-2xl font-bold">Suerte360</h3>
              </div>
              <p className="text-gray-400 mb-4">
                La plataforma líder en sorteos y premios. Convertimos tus compras en oportunidades de ganar.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/registro-cliente" className="text-gray-400 hover:text-white">
                    Registro de Cliente
                  </Link>
                </li>
                <li>
                  <Link href="/registro-compra" className="text-gray-400 hover:text-white">
                    Registro de Compra
                  </Link>
                </li>
                <li>
                  <Link href="/ruleta" className="text-gray-400 hover:text-white">
                    Ruleta de Premios
                  </Link>
                </li>
                <li>
                  <Link href="/gran-premio" className="text-gray-400 hover:text-white">
                    Gran Premio
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="text-gray-400 space-y-2">
                <p>📧 info@suerte360.com</p>
                <p>📱 +57 300 123 4567</p>
                <p>🏢 Bogotá, Colombia</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Suerte360. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
