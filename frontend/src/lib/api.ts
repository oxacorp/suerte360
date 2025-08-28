import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || 'Error de conexión';
    toast.error(message);
    
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = '/admin/login';
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials: { usuario?: string; password?: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  
  changePassword: async (passwords: { currentPassword: string; newPassword: string }) => {
    const response = await api.post('/auth/change-password', passwords);
    return response.data;
  }
};

// Client API
export const clientAPI = {
  create: async (clientData: {
    nombre?: string;
    telefono?: string;
    cedula?: string;
    email?: string;
  }) => {
    const response = await api.post('/clientes', clientData);
    return response.data;
  },
  
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const response = await api.get('/clientes', { params });
    return response.data;
  },
  
  getByCedula: async (cedula: string) => {
    const response = await api.get(`/clientes/cedula/${cedula}`);
    return response.data;
  }
};

// Purchase API
export const purchaseAPI = {
  create: async (purchaseData: {
    codigo: string;
    valor: number;
    canal: 'WHATSAPP' | 'SUCURSAL' | 'ONLINE';
    clienteId: string;
    sucursalId?: string;
  }) => {
    const response = await api.post('/compras', purchaseData);
    return response.data;
  },
  
  getAll: async (params?: { page?: number; limit?: number; clienteId?: string; verificada?: boolean }) => {
    const response = await api.get('/compras', { params });
    return response.data;
  },
  
  verify: async (codigo: string) => {
    const response = await api.put(`/compras/verificar/${codigo}`);
    return response.data;
  },
  
  getByClient: async (cedula: string, params?: { page?: number; limit?: number }) => {
    const response = await api.get(`/compras/cliente/${cedula}`, { params });
    return response.data;
  }
};

// Roulette API
export const rouletteAPI = {
  getProducts: async () => {
    const response = await api.get('/ruleta/productos');
    return response.data;
  },
  
  spin: async (data: {
    codigoCompra?: string;
    codigoDiario?: string;
    cedula: string;
  }) => {
    const response = await api.post('/ruleta/girar', data);
    return response.data;
  },
  
  getParticipations: async (params?: { page?: number; limit?: number; clienteId?: string }) => {
    const response = await api.get('/ruleta/participaciones', { params });
    return response.data;
  },
  
  claimPrize: async (id: string) => {
    const response = await api.put(`/ruleta/reclamar/${id}`);
    return response.data;
  }
};

// Admin API
export const adminAPI = {
  getStats: async () => {
    const response = await api.get('/admin/estadisticas');
    return response.data;
  },
  
  // Roulette products management
  getRouletteProducts: async () => {
    const response = await api.get('/admin/productos-ruleta');
    return response.data;
  },
  
  createRouletteProduct: async (data: {
    nombre: string;
    tipo: 'PRODUCTO' | 'DESCUENTO' | 'CUPON' | 'PUNTOS';
    descripcion?: string;
    valor?: number;
    probabilidad: number;
    color: string;
  }) => {
    const response = await api.post('/admin/productos-ruleta', data);
    return response.data;
  },
  
  updateRouletteProduct: async (id: string, data: any) => {
    const response = await api.put(`/admin/productos-ruleta/${id}`, data);
    return response.data;
  },
  
  deleteRouletteProduct: async (id: string) => {
    const response = await api.delete(`/admin/productos-ruleta/${id}`);
    return response.data;
  },
  
  // Branches management
  getBranches: async () => {
    const response = await api.get('/admin/sucursales');
    return response.data;
  },
  
  createBranch: async (data: {
    nombre: string;
    direccion: string;
    telefono?: string;
  }) => {
    const response = await api.post('/admin/sucursales', data);
    return response.data;
  },
  
  // Daily codes management
  getDailyCodes: async () => {
    const response = await api.get('/admin/codigos-diarios');
    return response.data;
  },
  
  createDailyCode: async (data: { codigo: string }) => {
    const response = await api.post('/admin/codigos-diarios', data);
    return response.data;
  },

  // Sales registration
  registrarVenta: async (data: {
    cedula_cliente: string;
    nombre_cliente: string;
    email_cliente?: string;
    telefono_cliente?: string;
    valor_compra: number;
    numero_factura: string;
    fecha_compra: string;
    descripcion_compra?: string;
  }) => {
    const response = await api.post('/admin/ventas', data);
    return response.data;
  },

  // User management
  getUsuarios: async () => {
    const response = await api.get('/admin/usuarios');
    return response.data;
  },

  crearUsuario: async (data: {
    nombre: string;
    usuario: string;
    password: string;
    rol: 'ADMIN' | 'VENDEDOR';
  }) => {
    const response = await api.post('/admin/usuarios', data);
    return response.data;
  },

  actualizarUsuario: async (data: {
    id: number;
    nombre?: string;
    usuario?: string;
    password?: string;
    rol?: 'ADMIN' | 'VENDEDOR';
  }) => {
    const response = await api.put(`/admin/usuarios/${data.id}`, data);
    return response.data;
  },

  eliminarUsuario: async (id: number) => {
    const response = await api.delete(`/admin/usuarios/${id}`);
    return response.data;
  }
};

// Configuration API
export const configAPI = {
  getPublic: async () => {
    const response = await api.get('/configuracion/publica');
    return response.data;
  },
  
  get: async () => {
    const response = await api.get('/configuracion');
    return response.data;
  },
  
  update: async (data: any) => {
    const response = await api.put('/configuracion', data);
    return response.data;
  }
};

export default api;