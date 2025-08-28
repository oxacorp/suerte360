'use client'

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Calendar, 
  Gift, 
  Star, 
  ArrowLeft,
  Clock,
  Award,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

interface SorteoConfig {
  tituloSorteo: string;
  nombreSorteo: string;
  nombreMarca: string;
  fechaInicioSorteo: string;
  fechaFinSorteo: string;
  fechaValidezSorteo: string;
  fechaEntregaPremio: string;
  premioNavidenoTitulo: string;
  premioNavidenoDesc: string;
  premiosIncluidos: string;
  sorteoActivo: boolean;
  montoMinimoCompra: number;
}

export default function GranPremioPage() {
  const [config, setConfig] = useState<SorteoConfig>({
    tituloSorteo: "Gran Sorteo Navideño 2024",
    nombreSorteo: "Suerte360 Navidad",
    nombreMarca: "Suerte360",
    fechaInicioSorteo: "2024-12-01",
    fechaFinSorteo: "2024-12-31",
    fechaValidezSorteo: "2025-01-15",
    fechaEntregaPremio: "2025-01-20",
    premioNavidenoTitulo: "¡Premio Mayor Navideño!",
    premioNavidenoDesc: "Gana increíbles premios en nuestro sorteo navideño",
    premiosIncluidos: "• Electrodomésticos de última generación\n• Bonos de compra\n• Experiencias únicas\n• Y muchos premios más",
    sorteoActivo: true,
    montoMinimoCompra: 50000
  });

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(dateString));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const isActive = () => {
    const now = new Date();
    const inicio = new Date(config.fechaInicioSorteo);
    const fin = new Date(config.fechaFinSorteo);
    return now >= inicio && now <= fin && config.sorteoActivo;
  };

  const getTimeRemaining = () => {
    const now = new Date();
    const fin = new Date(config.fechaFinSorteo);
    const timeLeft = fin.getTime() - now.getTime();
    
    if (timeLeft <= 0) return null;
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    return { days, hours };
  };

  const timeRemaining = getTimeRemaining();

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('/api/placeholder/1200/800')] bg-cover bg-center opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="animate-bounce">
                <Trophy className="w-20 h-20" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              {config.tituloSorteo}
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-yellow-100">
              {config.premioNavidenoDesc}
            </p>

            {isActive() && timeRemaining && (
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-8 inline-block">
                <p className="text-lg mb-2">¡Tiempo restante para participar!</p>
                <div className="flex items-center justify-center space-x-4 text-2xl font-bold">
                  <div className="text-center">
                    <div>{timeRemaining.days}</div>
                    <div className="text-sm font-normal">Días</div>
                  </div>
                  <div>:</div>
                  <div className="text-center">
                    <div>{timeRemaining.hours}</div>
                    <div className="text-sm font-normal">Horas</div>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {isActive() ? (
                <>
                  <Link href="/registro-cliente">
                    <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8 py-4 mr-4">
                      <Gift className="w-5 h-5 mr-2" />
                      ¡Regístrate Ahora!
                    </Button>
                  </Link>
                  
                  <Link href="/ruleta">
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 text-lg px-8 py-4">
                      <Sparkles className="w-5 h-5 mr-2" />
                      Girar Ruleta
                    </Button>
                  </Link>
                </>
              ) : (
                <div className="bg-red-500/80 rounded-lg p-4 text-white">
                  <p className="text-lg font-bold">Sorteo Finalizado</p>
                  <p>Este sorteo ya ha terminado. ¡Mantente atento a futuros sorteos!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Premio Information */}
          <div className="bg-white rounded-xl shadow-2xl p-8">
            <div className="flex items-center mb-6">
              <Award className="w-8 h-8 text-yellow-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-800">Premios Incluidos</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-orange-800 mb-3">
                  {config.premioNavidenoTitulo}
                </h3>
                
                <div className="text-gray-700 whitespace-pre-line">
                  {config.premiosIncluidos}
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-blue-800 font-semibold">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Entrega de premios: {formatDate(config.fechaEntregaPremio)}
                </p>
              </div>
            </div>
          </div>

          {/* Participation Info */}
          <div className="bg-white rounded-xl shadow-2xl p-8">
            <div className="flex items-center mb-6">
              <Star className="w-8 h-8 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-800">¿Cómo Participar?</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Regístrate</h3>
                  <p className="text-gray-600">Completa tus datos en nuestro formulario de registro</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Realiza tu Compra</h3>
                  <p className="text-gray-600">
                    Compra mínima de {formatCurrency(config.montoMinimoCompra)} para participar
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Gira la Ruleta</h3>
                  <p className="text-gray-600">Usa tu código de compra para girar la ruleta y ganar premios instantáneos</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">4</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Gran Sorteo</h3>
                  <p className="text-gray-600">Todas las compras participan automáticamente en el gran sorteo final</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Dates */}
        <div className="mt-16 bg-white rounded-xl shadow-2xl p-8">
          <div className="flex items-center mb-6">
            <Calendar className="w-8 h-8 text-green-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">Fechas Importantes</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <h3 className="font-semibold text-green-800 mb-2">Inicio del Sorteo</h3>
              <p className="text-green-600">{formatDate(config.fechaInicioSorteo)}</p>
            </div>
            
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <h3 className="font-semibold text-red-800 mb-2">Fin del Sorteo</h3>
              <p className="text-red-600">{formatDate(config.fechaFinSorteo)}</p>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <h3 className="font-semibold text-blue-800 mb-2">Validez de Premios</h3>
              <p className="text-blue-600">{formatDate(config.fechaValidezSorteo)}</p>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <h3 className="font-semibold text-purple-800 mb-2">Entrega de Premios</h3>
              <p className="text-purple-600">{formatDate(config.fechaEntregaPremio)}</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">¿Listo para la Suerte?</h2>
            <p className="text-xl mb-6">¡No pierdas la oportunidad de ganar increíbles premios!</p>
            
            {isActive() ? (
              <div className="space-x-4">
                <Link href="/registro-cliente">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                    Comenzar Ahora
                  </Button>
                </Link>
              </div>
            ) : (
              <p className="text-lg">Mantente atento a nuestros próximos sorteos</p>
            )}
          </div>
        </div>

        {/* Back Navigation */}
        <div className="mt-8 text-center">
          <Link href="/" className="inline-flex items-center text-orange-600 hover:text-orange-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}