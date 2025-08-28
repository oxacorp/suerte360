'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShoppingCart, User, FileText, DollarSign, Calendar, Hash, CheckCircle } from 'lucide-react';
import { adminAPI } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface VentaRegistrada {
  codigo_compra: string;
  cliente: {
    nombre: string;
    cedula: string;
  };
  valor_compra: number;
  numero_factura: string;
}

export default function RegistroVentasPage() {
  const [formData, setFormData] = useState({
    cedula_cliente: '',
    nombre_cliente: '',
    email_cliente: '',
    telefono_cliente: '',
    valor_compra: '',
    numero_factura: '',
    fecha_compra: new Date().toISOString().split('T')[0],
    descripcion_compra: ''
  });

  const [ventaRegistrada, setVentaRegistrada] = useState<VentaRegistrada | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await adminAPI.registrarVenta({
        ...formData,
        valor_compra: parseFloat(formData.valor_compra)
      });

      if (response.success) {
        setVentaRegistrada(response.data);
        // Reset form
        setFormData({
          cedula_cliente: '',
          nombre_cliente: '',
          email_cliente: '',
          telefono_cliente: '',
          valor_compra: '',
          numero_factura: '',
          fecha_compra: new Date().toISOString().split('T')[0],
          descripcion_compra: ''
        });
      } else {
        setError(response.message || 'Error al registrar la venta');
      }
    } catch (error) {
      setError('Error al registrar la venta');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNuevaVenta = () => {
    setVentaRegistrada(null);
    setError('');
  };

  if (ventaRegistrada) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-2">¡Venta Registrada Exitosamente!</h1>
            <p className="text-gray-600 mb-6">La venta ha sido registrada y el código ha sido generado</p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Cliente:</span>
                  <span className="text-gray-900">{ventaRegistrada.cliente.nombre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Cédula:</span>
                  <span className="text-gray-900">{ventaRegistrada.cliente.cedula}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Valor:</span>
                  <span className="text-gray-900">{formatCurrency(ventaRegistrada.valor_compra)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Factura:</span>
                  <span className="text-gray-900">{ventaRegistrada.numero_factura}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Hash className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Código de Compra</span>
              </div>
              <div className="text-3xl font-bold text-blue-600 tracking-wider font-mono">
                {ventaRegistrada.codigo_compra}
              </div>
              <p className="text-sm text-blue-700 mt-2">
                Entregar este código al cliente para que pueda registrar su compra
              </p>
            </div>
            
            <div className="space-y-3">
              <Button 
                onClick={handleNuevaVenta}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Registrar Nueva Venta
              </Button>
              <Button 
                variant="outline"
                className="w-full"
                onClick={() => window.print()}
              >
                Imprimir Código
              </Button>
            </div>
          </div>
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
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Registro de Ventas</h1>
              <p className="text-gray-600">Registra una nueva venta y genera el código para el cliente</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Client Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <User className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Información del Cliente</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cedula_cliente">Cédula *</Label>
                <Input
                  id="cedula_cliente"
                  type="text"
                  required
                  value={formData.cedula_cliente}
                  onChange={(e) => handleChange('cedula_cliente', e.target.value)}
                  placeholder="1234567890"
                />
              </div>
              <div>
                <Label htmlFor="nombre_cliente">Nombre Completo *</Label>
                <Input
                  id="nombre_cliente"
                  type="text"
                  required
                  value={formData.nombre_cliente}
                  onChange={(e) => handleChange('nombre_cliente', e.target.value)}
                  placeholder="Juan Pérez"
                />
              </div>
              <div>
                <Label htmlFor="email_cliente">Email</Label>
                <Input
                  id="email_cliente"
                  type="email"
                  value={formData.email_cliente}
                  onChange={(e) => handleChange('email_cliente', e.target.value)}
                  placeholder="juan@ejemplo.com"
                />
              </div>
              <div>
                <Label htmlFor="telefono_cliente">Teléfono</Label>
                <Input
                  id="telefono_cliente"
                  type="tel"
                  value={formData.telefono_cliente}
                  onChange={(e) => handleChange('telefono_cliente', e.target.value)}
                  placeholder="3001234567"
                />
              </div>
            </div>
          </div>

          {/* Purchase Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Información de la Compra</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="valor_compra">Valor de la Compra ($) *</Label>
                <Input
                  id="valor_compra"
                  type="number"
                  step="0.01"
                  required
                  value={formData.valor_compra}
                  onChange={(e) => handleChange('valor_compra', e.target.value)}
                  placeholder="15000"
                />
              </div>
              <div>
                <Label htmlFor="numero_factura">Número de Factura *</Label>
                <Input
                  id="numero_factura"
                  type="text"
                  required
                  value={formData.numero_factura}
                  onChange={(e) => handleChange('numero_factura', e.target.value)}
                  placeholder="FAC-001234"
                />
              </div>
              <div>
                <Label htmlFor="fecha_compra">Fecha de Compra *</Label>
                <Input
                  id="fecha_compra"
                  type="date"
                  required
                  value={formData.fecha_compra}
                  onChange={(e) => handleChange('fecha_compra', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="descripcion_compra">Descripción (Opcional)</Label>
                <Input
                  id="descripcion_compra"
                  type="text"
                  value={formData.descripcion_compra}
                  onChange={(e) => handleChange('descripcion_compra', e.target.value)}
                  placeholder="Productos comprados..."
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline">
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={loading}
                className="bg-green-600 hover:bg-green-700"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {loading ? 'Registrando...' : 'Registrar Venta'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}