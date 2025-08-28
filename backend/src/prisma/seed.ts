import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Crear configuración de admin por defecto
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_DEFAULT_PASSWORD || 'Admin2024', 10);
  
  const existingAdmin = await prisma.configuracionAdmin.findFirst({
    where: { usuario: 'admin' }
  });
  
  if (existingAdmin) {
    await prisma.configuracionAdmin.update({
      where: { id: existingAdmin.id },
      data: { password: hashedPassword }
    });
  } else {
    await prisma.configuracionAdmin.create({
      data: {
        usuario: 'admin',
        password: hashedPassword
      }
    });
  }

  // Crear configuración del sorteo por defecto
  await prisma.configuracionSorteo.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      tituloSorteo: '¡Gran Sorteo Sorteo 360!',
      nombreSorteo: 'Gran Sorteo Anual',
      nombreMarca: 'SORTEO 360',
      logoUrl: '/images/LotteryLogo.jpg',
      fechaInicioSorteo: new Date(),
      fechaFinSorteo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 año
      fechaValidezSorteo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      premioNavidenoTitulo: 'Premio Principal del Año',
      premioNavidenoDesc: 'El cliente que acumule el mayor número de compras durante el año se llevará el premio principal',
      premiosIncluidos: 'Premio Principal,Segundo Premio,Tercer Premio,Premios Especiales',
      fechaEntregaPremio: new Date(Date.now() + 380 * 24 * 60 * 60 * 1000),
      sorteoActivo: true,
      montoMinimoCompra: 15.0
    }
  });

  // Crear sucursales por defecto
  const sucursales = [
    { nombre: 'Sucursal Principal', direccion: 'Av. Principal #123', telefono: '+1234567890' },
    { nombre: 'Sucursal Norte', direccion: 'Calle Norte #456', telefono: '+1234567891' },
    { nombre: 'Sucursal Sur', direccion: 'Calle Sur #789', telefono: '+1234567892' }
  ];

  for (const sucursal of sucursales) {
    const existing = await prisma.sucursal.findFirst({
      where: { nombre: sucursal.nombre }
    });
    
    if (!existing) {
      await prisma.sucursal.create({
        data: sucursal
      });
    }
  }

  // Crear productos de ruleta por defecto
  const productos = [
    {
      nombre: 'Descuento 10%',
      tipo: 'DESCUENTO' as const,
      descripcion: 'Descuento del 10% en tu próxima compra',
      valor: 10,
      probabilidad: 25,
      color: '#10B981'
    },
    {
      nombre: 'Descuento 15%',
      tipo: 'DESCUENTO' as const,
      descripcion: 'Descuento del 15% en tu próxima compra',
      valor: 15,
      probabilidad: 20,
      color: '#3B82F6'
    },
    {
      nombre: 'Producto Gratis',
      tipo: 'PRODUCTO' as const,
      descripcion: 'Producto seleccionado completamente gratis',
      valor: 0,
      probabilidad: 15,
      color: '#8B5CF6'
    },
    {
      nombre: 'Cupón $5',
      tipo: 'CUPON' as const,
      descripción: 'Cupón de $5 para tu próxima compra',
      valor: 5,
      probabilidad: 20,
      color: '#F59E0B'
    },
    {
      nombre: 'Puntos Extra',
      tipo: 'PUNTOS' as const,
      descripcion: 'Puntos adicionales para el sorteo principal',
      valor: 100,
      probabilidad: 20,
      color: '#EF4444'
    }
  ];

  for (const producto of productos) {
    const existing = await prisma.productoRuleta.findFirst({
      where: { nombre: producto.nombre }
    });
    
    if (!existing) {
      await prisma.productoRuleta.create({
        data: producto
      });
    }
  }

  console.log('✅ Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });