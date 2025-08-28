import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Gift, 
  Users, 
  ShoppingCart, 
  Crown,
  Settings,
} from 'lucide-react';
import { NavbarClient } from './NavbarClient';
import { useConfiguracionPublica } from '@/hooks/useApi';

export function Navbar() {
  const { data: configuracion } = useConfiguracionPublica();
  
  const navigation = [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Registro Cliente', href: '/registro-cliente', icon: Users },
    { name: 'Registro Compra', href: '/registro-compra', icon: ShoppingCart },
    { name: 'Sorteo', href: '/sorteo', icon: Gift },
    { name: 'Gran Premio', href: '/gran-premio', icon: Crown },
    { name: 'Administrador', href: '/admin', icon: Settings },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S360</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                'SUERTE 360'
              </h1>
              <p className="text-xs text-gray-600 font-medium">
                'Gran Sorteo'
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.name}
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* Mobile Navigation */}
          <NavbarClient navigation={navigation} />
        </div>
      </div>
    </nav>
  );
}