import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  clientAPI,
  purchaseAPI,
  rouletteAPI,
  adminAPI,
  authAPI,
  configAPI
} from '@/lib/api';

// Cliente hooks
export const useClientes = (params?: any) => {
  return useQuery({
    queryKey: ['clientes', params],
    queryFn: () => clientAPI.getAll(params).then(res => res.data),
  });
};

export const useClientePorCedula = (cedula: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['cliente', cedula],
    queryFn: () => clientAPI.getByCedula(cedula).then(res => res.data),
    enabled: enabled && !!cedula,
  });
};

export const useCrearCliente = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientAPI.create,
    onSuccess: (response) => {
      toast.success(response.message || 'Cliente creado exitosamente');
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al crear cliente');
    },
  });
};

// Compra hooks
export const useCompras = (params?: any) => {
  return useQuery({
    queryKey: ['compras', params],
    queryFn: () => purchaseAPI.getAll(params).then(res => res.data),
  });
};

export const useComprasPorCliente = (cedula: string, params?: any) => {
  return useQuery({
    queryKey: ['compras-cliente', cedula, params],
    queryFn: () => purchaseAPI.getByClient(cedula, params).then(res => res.data),
    enabled: !!cedula,
  });
};

export const useCrearCompra = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: purchaseAPI.create,
    onSuccess: (response) => {
      toast.success(response.message || 'Compra registrada exitosamente');
      queryClient.invalidateQueries({ queryKey: ['compras'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al registrar compra');
    },
  });
};

// Ruleta hooks
export const useProductosRuleta = () => {
  return useQuery({
    queryKey: ['productos-ruleta'],
    queryFn: () => rouletteAPI.getProducts().then(res => res.data),
  });
};

export const useGirarRuleta = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: rouletteAPI.spin,
    onSuccess: (response) => {
      toast.success(response.mensaje || 'Participación exitosa');
      queryClient.invalidateQueries({ queryKey: ['participaciones'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al participar en la ruleta');
    },
  });
};

// Admin hooks
export const useEstadisticas = () => {
  return useQuery({
    queryKey: ['estadisticas'],
    queryFn: () => adminAPI.getStats().then(res => res.data),
  });
};

export const useProductosRuletaAdmin = () => {
  return useQuery({
    queryKey: ['admin-productos-ruleta'],
    queryFn: () => adminAPI.getRouletteProducts().then(res => res.data),
  });
};

export const useCrearProductoRuleta = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminAPI.createRouletteProduct,
    onSuccess: (response) => {
      toast.success(response.message || 'Producto creado exitosamente');
      queryClient.invalidateQueries({ queryKey: ['admin-productos-ruleta'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al crear producto');
    },
  });
};

// Configuration hooks
export const useConfiguracionPublica = () => {
  return useQuery({
    queryKey: ['configuracion-publica'],
    queryFn: () => configAPI.getPublic().then(res => res.data),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useConfiguracion = () => {
  return useQuery({
    queryKey: ['configuracion'],
    queryFn: () => configAPI.get().then(res => res.data),
  });
};

export const useActualizarConfiguracion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: configAPI.update,
    onSuccess: (response) => {
      toast.success(response.message || 'Configuración actualizada');
      queryClient.invalidateQueries({ queryKey: ['configuracion'] });
      queryClient.invalidateQueries({ queryKey: ['configuracion-publica'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al actualizar configuración');
    },
  });
};

// Auth hooks
export const useLogin = () => {
  return useMutation({
    mutationFn: authAPI.login,
    onSuccess: (response) => {
      localStorage.setItem('admin_token', response.data.token);
      toast.success('Login exitoso');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error en el login');
    },
  });
};

// Admin estadísticas
export const useEstadisticasAdmin = () => {
  return useQuery({
    queryKey: ['estadisticas-admin'],
    queryFn: () => adminAPI.getStats().then(res => res.data),
  });
};

// User management hooks
export const useUsuarios = () => {
  return useQuery({
    queryKey: ['usuarios'],
    queryFn: () => adminAPI.getUsuarios().then(res => res.data)
  });
};

export const useCrearUsuario = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => adminAPI.crearUsuario(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      toast.success('Usuario creado exitosamente');
    },
    onError: () => {
      toast.error('Error al crear usuario');
    }
  });
};

export const useActualizarUsuario = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => adminAPI.actualizarUsuario(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      toast.success('Usuario actualizado exitosamente');
    },
    onError: () => {
      toast.error('Error al actualizar usuario');
    }
  });
};

export const useEliminarUsuario = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => adminAPI.eliminarUsuario(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      toast.success('Usuario eliminado exitosamente');
    },
    onError: () => {
      toast.error('Error al eliminar usuario');
    }
  });
};