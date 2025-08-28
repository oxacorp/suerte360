import Link from 'next/link';
import { useConfiguracionPublica } from '@/hooks/useApi';

export function Footer() {
  const { data: configuracion } = useConfiguracionPublica();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S360</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">
                  {configuracion?.data?.nombreMarca || 'SORTEO 360'}
                </h3>
                <p className="text-gray-400 text-sm">
                  {configuracion?.data?.nombreSorteo || 'Gran Sorteo'}
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              La plataforma líder en sorteos digitales. Participa, gana y disfruta de increíbles premios con cada compra.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/registro-cliente" className="text-gray-400 hover:text-white transition-colors">
                  Registrarse
                </Link>
              </li>
              <li>
                <Link href="/registro-compra" className="text-gray-400 hover:text-white transition-colors">
                  Registrar Compra
                </Link>
              </li>
              <li>
                <Link href="/sorteo" className="text-gray-400 hover:text-white transition-colors">
                  Ruleta Virtual
                </Link>
              </li>
              <li>
                <Link href="/gran-premio" className="text-gray-400 hover:text-white transition-colors">
                  Gran Premio
                </Link>
              </li>
            </ul>
          </div>

          {/* Información del sorteo */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Información</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Sorteo activo hasta:</li>
              <li className="text-white font-medium">
                {configuracion?.data?.fechaFinSorteo 
                  ? new Date(configuracion.data.fechaFinSorteo).toLocaleDateString('es-ES')
                  : 'Por definir'
                }
              </li>
              <li className="mt-4">Monto mínimo:</li>
              <li className="text-white font-medium">
                ${configuracion?.data?.montoMinimoCompra || 15}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 {configuracion?.data?.nombreMarca || 'Sorteo 360'}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}