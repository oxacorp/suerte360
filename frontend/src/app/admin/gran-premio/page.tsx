'use client';

import { useState, useEffect } from 'react';
import { useConfiguracion, useActualizarConfiguracion } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trophy, Save, Calendar, Gift, DollarSign, Users } from 'lucide-react';

export default function GranPremioPage() {
  const { data: configuracion, isLoading } = useConfiguracion();
  const actualizarConfiguracion = useActualizarConfiguracion();
  
  const [formData, setFormData] = useState({
    nombre_gran_premio: '',
    descripcion_gran_premio: '',
    valor_gran_premio: '',
    fecha_sorteo_gran_premio: '',
    requisitos_participacion: '',
    imagen_gran_premio: '',
    numero_ganadores: '1'
  });

  // Initialize form when data loads
  useEffect(() => {
    if (configuracion) {
      setFormData({
        nombre_gran_premio: configuracion.nombre_gran_premio || '',
        descripcion_gran_premio: configuracion.descripcion_gran_premio || '',
        valor_gran_premio: configuracion.valor_gran_premio?.toString() || '',
        fecha_sorteo_gran_premio: configuracion.fecha_sorteo_gran_premio || '',
        requisitos_participacion: configuracion.requisitos_participacion || '',
        imagen_gran_premio: configuracion.imagen_gran_premio || '',
        numero_ganadores: configuracion.numero_ganadores?.toString() || '1'
      });
    }
  }, [configuracion]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await actualizarConfiguracion.mutateAsync({
        ...formData,
        valor_gran_premio: parseFloat(formData.valor_gran_premio) || 0,
        numero_ganadores: parseInt(formData.numero_ganadores) || 1
      });
    } catch (error) {
      console.error('Error al actualizar gran premio:', error);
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
          <p className="mt-4 text-gray-500">Cargando configuración del gran premio...</p>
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
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gran Premio</h1>
              <p className="text-gray-600">Configuración del premio principal del sorteo</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Prize Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Gift className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Información del Premio</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nombre_gran_premio">Nombre del Gran Premio</Label>
                <Input
                  id="nombre_gran_premio"
                  type="text"
                  value={formData.nombre_gran_premio}
                  onChange={(e) => handleChange('nombre_gran_premio', e.target.value)}
                  placeholder="Casa de $500.000.000"
                />
              </div>
              <div>
                <Label htmlFor="valor_gran_premio">Valor del Premio ($)</Label>
                <Input
                  id="valor_gran_premio"
                  type="number"
                  step="0.01"
                  value={formData.valor_gran_premio}
                  onChange={(e) => handleChange('valor_gran_premio', e.target.value)}
                  placeholder="500000000"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="descripcion_gran_premio">Descripción</Label>
                <textarea
                  id="descripcion_gran_premio"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  value={formData.descripcion_gran_premio}
                  onChange={(e) => handleChange('descripcion_gran_premio', e.target.value)}
                  placeholder="Hermosa casa ubicada en el mejor sector de la ciudad, completamente equipada..."
                />
              </div>
              <div>
                <Label htmlFor="imagen_gran_premio">URL de la Imagen</Label>
                <Input
                  id="imagen_gran_premio"
                  type="url"
                  value={formData.imagen_gran_premio}
                  onChange={(e) => handleChange('imagen_gran_premio', e.target.value)}
                  placeholder="https://ejemplo.com/imagen-casa.jpg"
                />
              </div>
            </div>
          </div>

          {/* Draw Configuration */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Calendar className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Configuración del Sorteo</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fecha_sorteo_gran_premio">Fecha del Sorteo</Label>
                <Input
                  id="fecha_sorteo_gran_premio"
                  type="date"
                  value={formData.fecha_sorteo_gran_premio}
                  onChange={(e) => handleChange('fecha_sorteo_gran_premio', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="numero_ganadores">Número de Ganadores</Label>
                <Input
                  id="numero_ganadores"
                  type="number"
                  min="1"
                  value={formData.numero_ganadores}
                  onChange={(e) => handleChange('numero_ganadores', e.target.value)}
                  placeholder="1"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="requisitos_participacion">Requisitos de Participación</Label>
                <textarea
                  id="requisitos_participacion"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  value={formData.requisitos_participacion}
                  onChange={(e) => handleChange('requisitos_participacion', e.target.value)}
                  placeholder="Para participar debe haber realizado al menos 3 compras verificadas por un valor mínimo de $45.000..."
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          {formData.nombre_gran_premio && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Vista Previa</h2>
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{formData.nombre_gran_premio}</h3>
                  <p className="text-gray-600 mb-4 max-w-md mx-auto">{formData.descripcion_gran_premio}</p>
                  <div className="flex justify-center items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4" />
                      <span>Valor: ${formData.valor_gran_premio ? parseFloat(formData.valor_gran_premio).toLocaleString() : '0'}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{formData.numero_ganadores} ganador(es)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Sorteo: {formData.fecha_sorteo_gran_premio}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline">
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={actualizarConfiguracion.isPending}
                className="bg-yellow-600 hover:bg-yellow-700"
              >
                <Save className="w-4 h-4 mr-2" />
                {actualizarConfiguracion.isPending ? 'Guardando...' : 'Guardar Gran Premio'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}