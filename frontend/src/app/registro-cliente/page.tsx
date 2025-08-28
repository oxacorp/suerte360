'use client'

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { clientAPI } from '@/lib/api';
import { User, Phone, CreditCard, Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const clientSchema = z.object({
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  telefono: z.string().min(10, 'El teléfono debe tener al menos 10 dígitos'),
  cedula: z.string().min(8, 'La cédula debe tener al menos 8 caracteres'),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
});

type ClientFormData = z.infer<typeof clientSchema>;

export default function RegistroCliente() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
  });

  const onSubmit = async (data: any) => {
    if (!data.nombre || !data.telefono || !data.cedula) {
      toast.error("Nombre, teléfono y cédula son requeridos");
      return;
    }

    setIsLoading(true);
    try {
      const response = await clientAPI.create({
        nombre: data.nombre,
        telefono: data.telefono,
        cedula: data.cedula,
        email: data.email
      });
      
      if (response.success) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewRegistration = () => {
    setIsSuccess(false);
    reset();
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-2xl text-center">
          <div className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-4">¡Registro Exitoso!</h1>
          <p className="text-gray-600 mb-6">
            Tu información ha sido registrada correctamente. Ya puedes participar en nuestros sorteos.
          </p>
          
          <div className="space-y-3">
            <Button 
              onClick={handleNewRegistration}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Registrar Otro Cliente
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
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Suerte360</h1>
          <p className="text-gray-600 mt-2">Registro de Cliente</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre Completo *</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="nombre"
                type="text"
                placeholder="Ingresa tu nombre completo"
                className={`pl-10 ${errors.nombre ? 'border-red-500' : ''}`}
                {...register('nombre')}
              />
            </div>
            {errors.nombre && (
              <p className="text-red-500 text-sm">{errors.nombre.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono">Teléfono *</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="telefono"
                type="tel"
                placeholder="Ej: 3001234567"
                className={`pl-10 ${errors.telefono ? 'border-red-500' : ''}`}
                {...register('telefono')}
              />
            </div>
            {errors.telefono && (
              <p className="text-red-500 text-sm">{errors.telefono.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cedula">Cédula *</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="cedula"
                type="text"
                placeholder="Número de cédula"
                className={`pl-10 ${errors.cedula ? 'border-red-500' : ''}`}
                {...register('cedula')}
              />
            </div>
            {errors.cedula && (
              <p className="text-red-500 text-sm">{errors.cedula.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email (Opcional)</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="email"
                type="email"
                placeholder="correo@ejemplo.com"
                className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Registrando...
              </>
            ) : (
              'Registrar Cliente'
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
          <p className="mt-1">Al registrarte, aceptas nuestros términos y condiciones</p>
        </div>
      </div>
    </div>
  );
}
