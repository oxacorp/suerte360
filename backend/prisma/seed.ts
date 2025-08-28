import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed da base de dados...')

  // Create default admin configuration
  const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'Admin2024'
  const hashedPassword = await bcrypt.hash(adminPassword, 10)

  // Try to find existing admin, if not create new one
  let admin = await prisma.configuracionAdmin.findFirst({
    where: { usuario: 'admin' }
  })

  if (admin) {
    admin = await prisma.configuracionAdmin.update({
      where: { id: admin.id },
      data: { password: hashedPassword },
    })
  } else {
    admin = await prisma.configuracionAdmin.create({
      data: {
        usuario: 'admin',
        password: hashedPassword,
      },
    })
  }

  console.log('✅ Usuario administrador creado:', admin.usuario)

  // Create sample lottery configuration
  let lottery = await prisma.configuracionSorteo.findFirst()
  
  if (!lottery) {
    lottery = await prisma.configuracionSorteo.create({
      data: {
      tituloSorteo: '¡Gran Sorteo Sorteo 360!',
      nombreSorteo: 'Gran Sorteo Anual',
      nombreMarca: 'SORTEO 360',
      fechaFinSorteo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      fechaValidezSorteo: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
      fechaEntregaPremio: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000), // 35 days from now
      premioNavidenoTitulo: 'Premio Principal',
      premioNavidenoDesc: 'El cliente que acumule el mayor número de compras durante el período establecido se llevará el premio principal',
      premiosIncluidos: 'Premio Principal,Segundo Premio,Tercer Premio',
      sorteoActivo: true,
      montoMinimoCompra: 15.0,
      },
    })
  }

  console.log('✅ Configuración de sorteo creada:', lottery.nombreSorteo)

  // Create sample products for roulette
  const products = [
    {
      nombre: 'Descuento 10%',
      tipo: 'DESCUENTO',
      descripcion: 'Descuento del 10% en tu próxima compra',
      valor: 10,
      probabilidad: 0.3,
      color: '#4CAF50',
    },
    {
      nombre: 'Producto Gratis',
      tipo: 'PRODUCTO',
      descripcion: 'Producto gratuito de tu elección',
      valor: 25,
      probabilidad: 0.2,
      color: '#2196F3',
    },
    {
      nombre: 'Cupón $50',
      tipo: 'CUPON',
      descripcion: 'Cupón de $50 para tu próxima compra',
      valor: 50,
      probabilidad: 0.15,
      color: '#FF9800',
    },
    {
      nombre: '100 Puntos',
      tipo: 'PUNTOS',
      descripcion: '100 puntos para tu cuenta',
      valor: 100,
      probabilidad: 0.25,
      color: '#9C27B0',
    },
    {
      nombre: 'Descuento 20%',
      tipo: 'DESCUENTO',
      descripcion: 'Descuento del 20% en tu próxima compra',
      valor: 20,
      probabilidad: 0.1,
      color: '#F44336',
    },
  ]

  for (const product of products) {
    const existing = await prisma.productoRuleta.findFirst({
      where: { nombre: product.nombre }
    })
    
    if (!existing) {
      await prisma.productoRuleta.create({
        data: product,
      })
    }
  }

  console.log('✅ Productos de ruleta creados')

  // Create sample branch
  const existingBranch = await prisma.sucursal.findFirst({
    where: { nombre: 'Sucursal Principal' }
  })
  
  if (!existingBranch) {
    await prisma.sucursal.create({
      data: {
        nombre: 'Sucursal Principal',
        direccion: 'Calle Principal #123',
        telefono: '+1234567890',
        activa: true,
      },
    })
  }

  console.log('✅ Sucursal principal creada')

  console.log('🎉 Seed completado exitosamente!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Error durante el seed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })