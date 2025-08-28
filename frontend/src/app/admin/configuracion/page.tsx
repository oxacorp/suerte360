'use client';

import { useState, useEffect } from 'react';
import { useConfiguracion, useActualizarConfiguracion } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings, Save, Building, Calendar, DollarSign, User } from 'lucide-react';

export default function ConfiguracionPage() {
  const { data: configuracion, isLoading } = useConfiguracion();
  const actualizarConfiguracion = useActualizarConfiguracion();
  
  const [formData, setFormData] = useState({
    nombre_empresa: '',
    telefono: '',
    email: '',
    direccion: '',
    nombre_marca: '',
    monto_minimo_compra: '',
    max_participaciones_dia: ''
  });

  // Initialize form when data loads
  useEffect(() => {
    if (configuracion) {
      setFormData({
        nombre_empresa: configuracion.nombre_empresa || '',
        telefono: configuracion.telefono || '',
        email: configuracion.email || '',
        direccion: configuracion.direccion || '',
        nombre_marca: configuracion.nombre_marca || '',
        monto_minimo_compra: configuracion.monto_minimo_compra?.toString() || '',
        max_participaciones_dia: configuracion.max_participaciones_dia?.toString() || ''
      });
    }
  }, [configuracion]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await actualizarConfiguracion.mutateAsync({
        ...formData,
        monto_minimo_compra: parseFloat(formData.monto_minimo_compra) || 0,
        max_participaciones_dia: parseInt(formData.max_participaciones_dia) || 1
      });
    } catch (error) {
      console.error('Error al actualizar configuración:', error);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Cargando configuración...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <Settings className="w-6 h-6 text-gray-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
              <p className="text-gray-600">Ajustes generales del sistema</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Company Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Building className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Información de la Empresa</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nombre_empresa">Nombre de la Empresa</Label>
                <Input
                  id="nombre_empresa"
                  type="text"
                  value={formData.nombre_empresa}
                  onChange={(e) => handleChange('nombre_empresa', e.target.value)}
                  placeholder="Suerte360 S.A.S"
                />
              </div>
              <div>
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleChange('telefono', e.target.value)}
                  placeholder="+57 300 123 4567"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="info@suerte360.com"
                />
              </div>
              <div>
                <Label htmlFor="direccion">Dirección</Label>
                <Input
                  id="direccion"
                  type="text"
                  value={formData.direccion}
                  onChange={(e) => handleChange('direccion', e.target.value)}
                  placeholder="Bogotá, Colombia"
                />
              </div>
            </div>
          </div>

          {/* General Configuration */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <User className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Configuración General</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nombre_marca">Nombre de la Marca</Label>
                <Input
                  id="nombre_marca"
                  type="text"
                  value={formData.nombre_marca}
                  onChange={(e) => handleChange('nombre_marca', e.target.value)}
                  placeholder="SUERTE360"
                />
              </div>
              <div>
                <Label htmlFor="monto_minimo_compra">Monto Mínimo de Compra ($)</Label>
                <Input
                  id="monto_minimo_compra"
                  type="number"
                  step="0.01"
                  value={formData.monto_minimo_compra}
                  onChange={(e) => handleChange('monto_minimo_compra', e.target.value)}
                  placeholder="15000"
                />
              </div>
              <div>
                <Label htmlFor="max_participaciones_dia">Participaciones Máximas por Día</Label>
                <Input
                  id="max_participaciones_dia"
                  type="number"
                  min="1"
                  value={formData.max_participaciones_dia}
                  onChange={(e) => handleChange('max_participaciones_dia', e.target.value)}
                  placeholder="3"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline">
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={actualizarConfiguracion.isPending}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Save className="w-4 h-4 mr-2" />
                {actualizarConfiguracion.isPending ? 'Guardando...' : 'Guardar Configuración'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}