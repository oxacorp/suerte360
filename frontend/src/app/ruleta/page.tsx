'use client'

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { rouletteAPI, clientAPI } from '@/lib/api';
import { 
  Target, 
  User, 
  CreditCard, 
  Gift, 
  ArrowLeft,
  Search,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

const participationSchema = z.object({
  cedula: z.string().min(8, 'La cédula debe tener al menos 8 caracteres'),
  codigoCompra: z.string().optional(),
  codigoDiario: z.string().optional(),
}).refine(data => data.codigoCompra || data.codigoDiario, {
  message: 'Debes ingresar un código de compra o código diario'
});

type ParticipationFormData = z.infer<typeof participationSchema>;

interface Cliente {
  id: string;
  nombre: string;
  cedula: string;
  telefono: string;
}

interface RouletteProduct {
  id: string;
  nombre: string;
  tipo: string;
  descripcion?: string;
  color: string;
  probabilidad: number;
}

interface SpinResult {
  producto: RouletteProduct;
  mensaje: string;
}

export default function RuletaPage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [searchingClient, setSearchingClient] = useState(false);
  const [products, setProducts] = useState<RouletteProduct[]>([]);
  const [spinResult, setSpinResult] = useState<SpinResult | null>(null);
  const [rotation, setRotation] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm<ParticipationFormData>({
    resolver: zodResolver(participationSchema),
  });

  const cedula = watch('cedula');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await rouletteAPI.getProducts();
      if (response.success) {
        setProducts(response.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const searchClient = async () => {
    if (!cedula || cedula.length < 8) {
      toast.error('Ingresa una cédula válida');
      return;
    }

    setSearchingClient(true);
    try {
      const response = await clientAPI.getByCedula(cedula);
      if (response.success) {
        setCliente(response.data);
        toast.success(`Cliente encontrado: ${response.data.nombre}`);
      }
    } catch (error: any) {
      if (error.response?.status === 404) {
        setCliente(null);
        toast.error('Cliente no encontrado. Debe registrarse primero.');
      }
    } finally {
      setSearchingClient(false);
    }
  };

  const onSubmit = async (data: ParticipationFormData) => {
    if (!cliente) {
      toast.error('Primero debes buscar y confirmar el cliente');
      return;
    }

    setIsSpinning(true);
    setSpinResult(null);
    
    // Animate roulette spin
    const newRotation = rotation + 1440 + Math.random() * 360; // At least 4 full rotations
    setRotation(newRotation);

    try {
      const participationData = {
        cedula: data.cedula,
        codigoCompra: data.codigoCompra || undefined,
        codigoDiario: data.codigoDiario || undefined,
      };

      // Simulate spinning time
      setTimeout(async () => {
        try {
          const response = await rouletteAPI.spin(participationData);
          
          if (response.success) {
            setSpinResult({
              producto: response.data.producto,
              mensaje: response.data.mensaje
            });
            toast.success(response.data.mensaje);
          }
        } catch (error) {
          console.error('Error spinning roulette:', error);
        } finally {
          setIsSpinning(false);
        }
      }, 3000);
      
    } catch (error) {
      setIsSpinning(false);
      console.error('Error spinning roulette:', error);
    }
  };

  const handleNewSpin = () => {
    setSpinResult(null);
    setCliente(null);
    reset();
    setRotation(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <Target className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold">Suerte360</h1>
          <p className="text-purple-100 mt-2">¡Gira la Ruleta de la Suerte!</p>
        </div>

        <div className="p-8">
          {!spinResult ? (
            <>
              {/* Roulette Wheel */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div 
                    className="w-64 h-64 rounded-full border-8 border-gray-300 bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center transition-transform duration-3000 ease-out"
                    style={{ transform: `rotate(${rotation}deg)` }}
                  >
                    <div className="w-48 h-48 rounded-full bg-white/90 flex items-center justify-center">
                      {isSpinning ? (
                        <div className="animate-pulse">
                          <Sparkles className="w-16 h-16 text-purple-600" />
                        </div>
                      ) : (
                        <Target className="w-16 h-16 text-purple-600" />
                      )}
                    </div>
                  </div>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
                    <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[20px] border-l-transparent border-r-transparent border-b-red-500"></div>
                  </div>
                </div>
              </div>

              {/* Participation Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Cliente Search */}
                <div className="space-y-2">
                  <Label htmlFor="cedula">Cédula del Cliente *</Label>
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="cedula"
                        type="text"
                        placeholder="Número de cédula"
                        className={`pl-10 ${errors.cedula ? 'border-red-500' : ''}`}
                        {...register('cedula')}
                        disabled={isSpinning}
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={searchClient}
                      disabled={searchingClient || isSpinning}
                      className="px-3"
                    >
                      {searchingClient ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <Search className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  {errors.cedula && (
                    <p className="text-red-500 text-sm">{errors.cedula.message}</p>
                  )}
                  
                  {cliente && (
                    <div className="bg-green-50 border border-green-200 rounded-md p-3">
                      <p className="text-sm font-medium text-green-800">{cliente.nombre}</p>
                      <p className="text-xs text-green-600">{cliente.telefono}</p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="codigoCompra">Código de Compra</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="codigoCompra"
                        type="text"
                        placeholder="Código de compra"
                        className="pl-10"
                        {...register('codigoCompra')}
                        disabled={isSpinning}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="codigoDiario">Código Diario</Label>
                    <div className="relative">
                      <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="codigoDiario"
                        type="text"
                        placeholder="Código del día"
                        className="pl-10"
                        {...register('codigoDiario')}
                        disabled={isSpinning}
                      />
                    </div>
                  </div>
                </div>

                {errors.root && (
                  <p className="text-red-500 text-sm text-center">{errors.root.message}</p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg py-3"
                  disabled={isSpinning || !cliente}
                >
                  {isSpinning ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Girando...
                    </>
                  ) : (
                    <>
                      <Target className="w-5 h-5 mr-2" />
                      ¡Girar la Ruleta!
                    </>
                  )}
                </Button>
              </form>
            </>
          ) : (
            /* Result Display */
            <div className="text-center space-y-6">
              <div className="mx-auto w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-6">
                <Gift className="w-12 h-12 text-white" />
              </div>

              <h2 className="text-3xl font-bold text-gray-800">¡Felicidades!</h2>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-purple-800 mb-2">
                  {spinResult.producto.nombre}
                </h3>
                {spinResult.producto.descripcion && (
                  <p className="text-gray-600 mb-2">{spinResult.producto.descripcion}</p>
                )}
                <p className="text-sm text-purple-600 font-medium">
                  Tipo: {spinResult.producto.tipo}
                </p>
              </div>

              <p className="text-lg text-gray-700">{spinResult.mensaje}</p>

              <div className="space-y-3">
                <Button 
                  onClick={handleNewSpin}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Nueva Participación
                </Button>
                
                <Link href="/" className="block">
                  <Button variant="outline" className="w-full">
                    Volver al Inicio
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {!spinResult && (
            <div className="mt-6">
              <Link href="/" className="flex items-center justify-center text-purple-600 hover:text-purple-800 text-sm">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Volver al inicio
              </Link>
            </div>
          )}

          <div className="mt-8 text-center text-xs text-gray-500">
            <p>Debe ingresar un código de compra válido o el código diario</p>
            <p className="mt-1">Solo una participación por código</p>
          </div>
        </div>
      </div>
    </div>
  );
}