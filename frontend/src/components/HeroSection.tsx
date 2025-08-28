import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Gift, Sparkles, Trophy } from 'lucide-react';
import { useConfiguracionPublica } from '@/hooks/useApi';

export function HeroSection() {
  const { data: configuracion } = useConfiguracionPublica();

  return (
    <section className="relative py-20 px-4 text-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 via-purple-100/50 to-pink-100/50" />
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-300/30 rounded-full blur-xl animate-pulse" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-purple-300/30 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-pink-300/30 rounded-full blur-xl animate-pulse delay-2000" />
      
      <div className="relative max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              '¡Gran Sorteo Suerte 360!'
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Registra tus compras, gira la ruleta y participa por increíbles premios. 
            ¡Tu próxima compra podría ser la ganadora!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link href="/registro-cliente">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              <Gift className="w-5 h-5 mr-2" />
              Comenzar Ahora
            </Button>
          </Link>
          <Link href="/sorteo">
            <Button size="lg" variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              <Sparkles className="w-5 h-5 mr-2" />
              Girar Ruleta
            </Button>
          </Link>
        </div>

        {/* Features highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Premios Instantáneos</h3>
            <p className="text-gray-600">Gira la ruleta y gana premios al instante con cada compra registrada</p>
          </div>
          
          <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Fácil de Usar</h3>
            <p className="text-gray-600">Interfaz simple e intuitiva para registrar compras y participar</p>
          </div>
          
          <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Gran Premio Final</h3>
            <p className="text-gray-600">Acumula compras y compite por el gran premio del sorteo</p>
          </div>
        </div>
      </div>
    </section>
  );
}