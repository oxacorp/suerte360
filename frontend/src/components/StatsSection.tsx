import { useEstadisticas } from '@/hooks/useApi';
import { Users, ShoppingCart, Gift, Trophy } from 'lucide-react';

export function StatsSection() {
  const { data: stats } = useEstadisticas();

  const estadisticas = [
    {
      icon: Users,
      label: 'Clientes Registrados',
      value: stats?.data?.totalClientes || 0,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: ShoppingCart,
      label: 'Compras Registradas',
      value: stats?.data?.totalCompras || 0,
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Gift,
      label: 'Premios Entregados',
      value: stats?.data?.totalParticipaciones || 0,
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Trophy,
      label: 'Clientes Activos',
      value: stats?.data?.clientesActivos || 0,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nuestros Números Hablan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Miles de clientes satisfechos y premios entregados nos respaldan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {estadisticas.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  {stat.value.toLocaleString()}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}