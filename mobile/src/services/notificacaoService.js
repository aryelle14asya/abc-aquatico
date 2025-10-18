import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const NotificacaoService = {
  // Solicitar permissão
  solicitarPermissao: async () => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      return status === 'granted';
    } catch (erro) {
      console.error('Erro ao solicitar permissão de notificação:', erro);
      return false;
    }
  },

  // Enviar notificação local
  enviarNotificacao: async (titulo, mensagem, tipo = 'info', delay = 0) => {
    try {
      const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️',
      };

      await Notifications.scheduleNotificationAsync({
        content: {
          title: `${icons[tipo]} ${titulo}`,
          body: mensagem,
          sound: true,
          badge: 1,
        },
        trigger: { seconds: delay || 1 },
      });
    } catch (erro) {
      console.error('Erro ao enviar notificação:', erro);
    }
  },

  // Agendar notificação de fim de aula (55 minutos depois do início)
  agendarNotificacaoFimAula: async (aulaId, horaInicio) => {
    try {
      const horaFim = new Date(horaInicio.getTime() + 55 * 60000); // 55 minutos
      const agora = new Date();
      const segundosAte = Math.round((horaFim - agora) / 1000);

      if (segundosAte > 0) {
        await NotificacaoService.enviarNotificacao(
          'Aula terminando em 5 minutos! ⏰',
          'Não esqueça de fazer seu check-out',
          'warning',
          segundosAte
        );
      }
    } catch (erro) {
      console.error('Erro ao agendar notificação:', erro);
    }
  },

  // Ouvir notificações recebidas
  ouvirNotificacoes: (callback) => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        callback(response.notification);
      }
    );
    return subscription;
  },
};