import { CheckCircle, Shield, Zap, Users } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Proceso Verificado',
      description: 'Todas las compras son verificadas para garantizar la transparencia del sorteo.'
    },
    {
      icon: Shield,
      title: 'Seguro y Confiable',
      description: 'Tus datos están protegidos con los más altos estándares de seguridad.'
    },
    {
      icon: Zap,
      title: 'Resultados Instantáneos',
      description: 'Conoce inmediatamente si ganaste en la ruleta virtual.'
    },
    {
      icon: Users,
      title: 'Comunidad Activa',
      description: 'Únete a miles de participantes en nuestros sorteos y eventos.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            ¿Por qué elegir Sorteo 360?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos la mejor experiencia en sorteos digitales con tecnología de punta
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}