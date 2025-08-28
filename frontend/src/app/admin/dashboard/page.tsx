'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { adminAPI } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  ShoppingCart, 
  Target, 
  TrendingUp, 
  UserCheck, 
  BarChart3,
  LogOut,
  Settings
} from 'lucide-react';

interface Stats {
  totalClientes: number;
  totalCompras: number;
  totalParticipaciones: number;
  ventasDelMes: number;
  clientesActivos: number;
  promedioComprasPorCliente: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
      return;
    }
    
    fetchStats();
  }, [isAuthenticated, router]);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">Suerte360</h1>
              <span className="ml-2 text-sm text-gray-500">Panel de Administración</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Bienvenido, <span className="font-medium">{user?.usuario}</span>
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Cerrar Sesión</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Clientes"
            value={stats?.totalClientes || 0}
            icon={<Users className="w-8 h-8 text-blue-600" />}
            bgColor="bg-blue-50"
          />
          
          <StatCard
            title="Total Compras"
            value={stats?.totalCompras || 0}
            icon={<ShoppingCart className="w-8 h-8 text-green-600" />}
            bgColor="bg-green-50"
          />
          
          <StatCard
            title="Participaciones"
            value={stats?.totalParticipaciones || 0}
            icon={<Target className="w-8 h-8 text-purple-600" />}
            bgColor="bg-purple-50"
          />
          
          <StatCard
            title="Ventas del Mes"
            value={formatCurrency(stats?.ventasDelMes || 0)}
            icon={<TrendingUp className="w-8 h-8 text-orange-600" />}
            bgColor="bg-orange-50"
          />
          
          <StatCard
            title="Clientes Activos"
            value={stats?.clientesActivos || 0}
            icon={<UserCheck className="w-8 h-8 text-indigo-600" />}
            bgColor="bg-indigo-50"
          />
          
          <StatCard
            title="Promedio Compras/Cliente"
            value={stats?.promedioComprasPorCliente?.toFixed(1) || '0'}
            icon={<BarChart3 className="w-8 h-8 text-red-600" />}
            bgColor="bg-red-50"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Acciones Rápidas</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <QuickActionCard
              title="Gestionar Clientes"
              description="Ver y administrar clientes registrados"
              icon={<Users className="w-6 h-6" />}
              onClick={() => router.push('/admin/clientes')}
            />
            
            <QuickActionCard
              title="Gestionar Compras"
              description="Revisar y verificar compras"
              icon={<ShoppingCart className="w-6 h-6" />}
              onClick={() => router.push('/admin/compras')}
            />
            
            <QuickActionCard
              title="Productos Ruleta"
              description="Configurar premios de la ruleta"
              icon={<Target className="w-6 h-6" />}
              onClick={() => router.push('/admin/productos-ruleta')}
            />
            
            <QuickActionCard
              title="Gran Premio"
              description="Configurar el gran premio final"
              icon={<TrendingUp className="w-6 h-6" />}
              onClick={() => router.push('/admin/gran-premio')}
            />
            
            <QuickActionCard
              title="Registro Ventas"
              description="Registrar nuevas ventas y generar códigos"
              icon={<BarChart3 className="w-6 h-6" />}
              onClick={() => router.push('/admin/registro-ventas')}
            />
            
            <QuickActionCard
              title="Usuarios"
              description="Gestionar usuarios del sistema"
              icon={<UserCheck className="w-6 h-6" />}
              onClick={() => router.push('/admin/usuarios')}
            />
            
            <QuickActionCard
              title="Configuración"
              description="Ajustes generales del sistema"
              icon={<Settings className="w-6 h-6" />}
              onClick={() => router.push('/admin/configuracion')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bgColor: string;
}

function StatCard({ title, value, icon, bgColor }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`${bgColor} rounded-full p-3 mr-4`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function QuickActionCard({ title, description, icon, onClick }: QuickActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="p-4 border border-gray-200 rounded-lg hover:border-indigo-300 hover:shadow-md transition-all text-left"
    >
      <div className="flex items-center mb-2">
        <div className="text-indigo-600 mr-2">{icon}</div>
        <h3 className="font-medium text-gray-900">{title}</h3>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  );
}