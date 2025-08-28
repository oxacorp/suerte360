'use client';

import { useState } from 'react';
import { useProductosRuleta, useCrearProductoRuleta } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency } from '@/lib/utils';
import { Target, Plus, Gift, Percent, Edit, Trash2 } from 'lucide-react';

interface ProductoRuleta {
  id: string;
  nombre: string;
  tipo: 'PRODUCTO' | 'DESCUENTO' | 'CUPON' | 'PUNTOS';
  valor: number;
  probabilidad: number;
  activo: boolean;
}

export default function ProductosRuletaPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    tipo: 'PRODUCTO' as 'PRODUCTO' | 'DESCUENTO' | 'CUPON' | 'PUNTOS',
    valor: '',
    probabilidad: '',
    color: '#10B981'
  });

  const { data: productos, isLoading } = useProductosRuleta();
  const crearProducto = useCrearProductoRuleta();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await crearProducto.mutateAsync({
        nombre: formData.nombre,
        tipo: formData.tipo,
        valor: parseFloat(formData.valor),
        probabilidad: parseFloat(formData.probabilidad),
        color: formData.color
      });
      setFormData({ nombre: '', tipo: 'PRODUCTO', valor: '', probabilidad: '', color: '#10B981' });
      setShowForm(false);
    } catch (error) {
      console.error('Error al crear producto:', error);
    }
  };

  const getTipoBadge = (tipo: string) => {
    const badges = {
      'PRODUCTO': (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <Gift className="w-3 h-3 mr-1" />
          Producto
        </span>
      ),
      'DESCUENTO': (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          <Percent className="w-3 h-3 mr-1" />
          Descuento
        </span>
      ),
      'CUPON': (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
          <Gift className="w-3 h-3 mr-1" />
          Cupón
        </span>
      ),
      'PUNTOS': (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          <Gift className="w-3 h-3 mr-1" />
          Puntos
        </span>
      )
    };
    return badges[tipo as keyof typeof badges] || badges['PRODUCTO'];
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Productos Ruleta</h1>
                <p className="text-gray-600">Configurar premios de la ruleta</p>
              </div>
            </div>
            <Button 
              onClick={() => setShowForm(!showForm)}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar Producto
            </Button>
          </div>
        </div>

        {/* Add Product Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Nuevo Producto</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="nombre">Nombre del Producto</Label>
                <Input
                  id="nombre"
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: iPhone 15 Pro"
                  required
                />
              </div>
              <div>
                <Label htmlFor="tipo">Tipo</Label>
                <select
                  id="tipo"
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value as 'PRODUCTO' | 'DESCUENTO' | 'CUPON' | 'PUNTOS' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                >
                  <option value="PRODUCTO">Producto</option>
                  <option value="DESCUENTO">Descuento</option>
                  <option value="CUPON">Cupón</option>
                  <option value="PUNTOS">Puntos</option>
                </select>
              </div>
              <div>
                <Label htmlFor="valor">Valor</Label>
                <Input
                  id="valor"
                  type="number"
                  value={formData.valor}
                  onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                  placeholder={formData.tipo === 'PRODUCTO' ? '1500000' : formData.tipo === 'DESCUENTO' ? '20' : formData.tipo === 'PUNTOS' ? '100' : '1'}
                  required
                />
              </div>
              <div>
                <Label htmlFor="probabilidad">Probabilidad (%)</Label>
                <Input
                  id="probabilidad"
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={formData.probabilidad}
                  onChange={(e) => setFormData({ ...formData, probabilidad: e.target.value })}
                  placeholder="5.0"
                  required
                />
              </div>
              <div>
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  required
                />
              </div>
              <div className="md:col-span-2 lg:col-span-4 flex space-x-2">
                <Button type="submit" disabled={crearProducto.isPending}>
                  {crearProducto.isPending ? 'Creando...' : 'Crear Producto'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Products List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Lista de Productos</h2>
          </div>
          
          {isLoading ? (
            <div className="p-12 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
              <p className="mt-4 text-gray-500">Cargando productos...</p>
            </div>
          ) : !productos || productos.length === 0 ? (
            <div className="p-12 text-center">
              <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No hay productos configurados</p>
              <Button 
                onClick={() => setShowForm(true)}
                className="mt-4 bg-purple-600 hover:bg-purple-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Agregar Primer Producto
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Producto
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tipo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Valor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Probabilidad
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {productos.map((producto: any) => (
                    <tr key={producto.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {producto.nombre}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getTipoBadge(producto.tipo)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {producto.tipo === 'PRODUCTO' 
                            ? formatCurrency(producto.valor)
                            : producto.tipo === 'DESCUENTO'
                            ? `${producto.valor}%`
                            : producto.tipo === 'PUNTOS'
                            ? `${producto.valor} pts`
                            : `${producto.valor}`
                          }
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{producto.probabilidad}%</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          producto.activo
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {producto.activo ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Editar
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4 mr-1" />
                          Eliminar
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}