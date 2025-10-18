import api from './api';
import { LocationService } from './localizacaoService';
import { NotificacaoService } from './notificacaoService';

export const CheckinService = {
  // Enviar check-in para API
  enviarCheckin: async (aulaId, metodo = 'localizacao') => {
    try {
      const localizacao = await LocationService.obterLocalizacaoAtual();
      if (!localizacao) {
        throw new Error('Não foi possível obter localização');
      }

      const response = await api.post(`/aulas/${aulaId}/checkin`, {
        tipo: metodo,
        latitude: localizacao.latitude,
        longitude: localizacao.longitude,
        horario: new Date(),
      });

      await NotificacaoService.enviarNotificacao(
        'Check-in realizado! 👋',
        'Sua aula foi iniciada. Aproveite!',
        'success'
      );

      return response.data;
    } catch (erro) {
      console.error('Erro ao fazer check-in:', erro);
      throw erro;
    }
  },

  // Enviar check-out para API
  enviarCheckout: async (aulaId) => {
    try {
      const localizacao = await LocationService.obterLocalizacaoAtual();
      if (!localizacao) {
        throw new Error('Não foi possível obter localização');
      }

      const response = await api.post(`/aulas/${aulaId}/checkout`, {
        latitude: localizacao.latitude,
        longitude: localizacao.longitude,
        horario: new Date(),
      });

      await NotificacaoService.enviarNotificacao(
        'Check-out realizado! 👋',
        'Até a próxima aula!',
        'success'
      );

      return response.data;
    } catch (erro) {
      console.error('Erro ao fazer check-out:', erro);
      throw erro;
    }
  },

  // Verificar status de check-in
  verificarStatus: async (aulaId) => {
    try {
      const response = await api.get(`/aulas/${aulaId}/status`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao verificar status:', erro);
      return null;
    }
  },
};