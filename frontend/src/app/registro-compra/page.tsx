'use client'

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { purchaseAPI, clientAPI } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { 
  ShoppingCart, 
  CreditCard, 
  DollarSign, 
  CheckCircle, 
  ArrowLeft,
  Search,
  User
} from 'lucide-react';
import Link from 'next/link';

const purchaseSchema = z.object({
  codigo: z.string().min(1, 'El código es requerido'),
  valor: z.number().min(0.01, 'El valor debe ser mayor a 0'),
  canal: z.enum(['WHATSAPP', 'SUCURSAL', 'ONLINE']),
  cedula: z.string().min(8, 'La cédula debe tener al menos 8 caracteres'),
});

type PurchaseFormData = z.infer<typeof purchaseSchema>;

interface Cliente {
  id: string;
  nombre: string;
  cedula: string;
  telefono: string;
  email?: string;
}

export default function RegistroCompraPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [searchingClient, setSearchingClient] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue
  } = useForm<PurchaseFormData>({
    resolver: zodResolver(purchaseSchema),
    defaultValues: {
      canal: 'WHATSAPP'
    }
  });

  const cedula = watch('cedula');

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

  const onSubmit = async (data: PurchaseFormData) => {
    if (!cliente) {
      toast.error('Primero debes buscar y confirmar el cliente');
      return;
    }

    setIsLoading(true);
    try {
      const purchaseData = {
        codigo: data.codigo,
        valor: data.valor,
        canal: data.canal,
        clienteId: cliente.id,
      };

      const response = await purchaseAPI.create(purchaseData);
      
      if (response.success) {
        setIsSuccess(true);
        toast.success('Compra registrada exitosamente');
        reset();
        setCliente(null);
      }
    } catch (error) {
      console.error('Error creating purchase:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewPurchase = () => {
    setIsSuccess(false);
    setCliente(null);
    reset();
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-2xl text-center">
          <div className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-4">¡Compra Registrada!</h1>
          <p className="text-gray-600 mb-6">
            La compra ha sido registrada exitosamente. El cliente ya puede participar en la ruleta.
          </p>
          
          <div className="space-y-3">
            <Button 
              onClick={handleNewPurchase}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Registrar Nueva Compra
            </Button>
            
            <Link href="/" className="block">
              <Button variant="outline" className="w-full">
                Volver al Inicio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Suerte360</h1>
          <p className="text-gray-600 mt-2">Registro de Compra</p>
        </div>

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
                />
              </div>
              <Button
                type="button"
                onClick={searchClient}
                disabled={searchingClient}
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
                {cliente.email && (
                  <p className="text-xs text-green-600">{cliente.email}</p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="codigo">Código de Compra *</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="codigo"
                type="text"
                placeholder="Código único de la compra"
                className={`pl-10 ${errors.codigo ? 'border-red-500' : ''}`}
                {...register('codigo')}
              />
            </div>
            {errors.codigo && (
              <p className="text-red-500 text-sm">{errors.codigo.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="valor">Valor de la Compra *</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="valor"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                className={`pl-10 ${errors.valor ? 'border-red-500' : ''}`}
                {...register('valor', { valueAsNumber: true })}
              />
            </div>
            {errors.valor && (
              <p className="text-red-500 text-sm">{errors.valor.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="canal">Canal de Venta *</Label>
            <select
              id="canal"
              className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              {...register('canal')}
            >
              <option value="WHATSAPP">WhatsApp</option>
              <option value="SUCURSAL">Sucursal</option>
              <option value="ONLINE">Online</option>
            </select>
          </div>

          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700"
            disabled={isLoading || !cliente}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Registrando...
              </>
            ) : (
              'Registrar Compra'
            )}
          </Button>
        </form>

        <div className="mt-6">
          <Link href="/" className="flex items-center justify-center text-indigo-600 hover:text-indigo-800 text-sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Volver al inicio
          </Link>
        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          <p>* Campos obligatorios</p>
          <p className="mt-1">El cliente debe estar registrado previamente en el sistema</p>
        </div>
      </div>
    </div>
  );
}
