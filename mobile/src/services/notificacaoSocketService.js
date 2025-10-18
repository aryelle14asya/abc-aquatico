import io from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';

let socket = null;

export const NotificacaoSocketService = {
  // Conectar ao servidor WebSocket
  conectar: async (serverUrl) => {
    try {
      const token = await AsyncStorage.getItem('token');
      
      socket = io(serverUrl, {
        auth: {
          token,
        },
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      socket.on('connect', () => {
        console.log('Conectado ao servidor de notificações');
      });

      socket.on('disconnect', () => {
        console.log('Desconectado do servidor de notificações');
      });

      return socket;
    } catch (erro) {
      console.error('Erro ao conectar socket:', erro);
    }
  },

  // Ouvir notificações em tempo real
  ouvirNotificacoes: (callback) => {
    if (socket) {
      socket.on('notificacao', callback);
    }
  },

  // Desconectar
  desconectar: () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },

  // Enviar mensagem
  enviarMensagem: (evento, dados) => {
    if (socket) {
      socket.emit(evento, dados);
    }
  },
};