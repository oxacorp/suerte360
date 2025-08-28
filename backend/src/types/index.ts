export interface ClienteData {
  nombre: string;
  telefono: string;
  cedula: string;
  email?: string;
}

export interface CompraData {
  codigo: string;
  valor: number;
  canal: 'WHATSAPP' | 'SUCURSAL' | 'ONLINE';
  clienteId: string;
  sucursalId?: string;
}

export interface ProductoRuletaData {
  nombre: string;
  tipo: 'PRODUCTO' | 'DESCUENTO' | 'CUPON' | 'PUNTOS';
  descripcion?: string;
  valor?: number;
  probabilidad: number;
  color: string;
}

export interface ParticipacionRuletaData {
  clienteId?: string;
  productoId: string;
  codigoUsado?: string;
  ganado: boolean;
}

export interface ConfiguracionSorteoData {
  tituloSorteo: string;
  nombreSorteo: string;
  nombreMarca: string;
  logoUrl: string;
  fechaInicioSorteo: Date;
  fechaFinSorteo: Date;
  fechaValidezSorteo: Date;
  premioNavidenoTitulo: string;
  premioNavidenoDesc: string;
  premiosIncluidos: string;
  fechaEntregaPremio: Date;
  sorteoActivo: boolean;
  montoMinimoCompra: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface EstadisticasData {
  totalClientes: number;
  totalCompras: number;
  totalParticipaciones: number;
  ventasDelMes: number;
  clientesActivos: number;
  promedioComprasPorCliente: number;
}