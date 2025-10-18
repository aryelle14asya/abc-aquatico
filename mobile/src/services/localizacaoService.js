import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

const RAIO_MINIMO = 100; // metros

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const LocationService = {
  // Solicitar permissão de localização
  solicitarPermissao: async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return false;
      }
      return true;
    } catch (erro) {
      console.error('Erro ao solicitar permissão:', erro);
      return false;
    }
  },

  // Obter localização atual
  obterLocalizacaoAtual: async () => {
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
      };
    } catch (erro) {
      console.error('Erro ao obter localização:', erro);
      return null;
    }
  },

  // Calcular distância entre dois pontos (fórmula de Haversine)
  calcularDistancia: (lat1, lon1, lat2, lon2) => {
    const R = 6371000; // raio da Terra em metros
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return Math.round(distance);
  },

  // Verificar se está dentro do raio da piscina
  verificarEmPiscina: async (latPiscina, lonPiscina, raio = RAIO_MINIMO) => {
    const localizacao = await LocationService.obterLocalizacaoAtual();
    if (!localizacao) return false;

    const distancia = LocationService.calcularDistancia(
      localizacao.latitude,
      localizacao.longitude,
      latPiscina,
      lonPiscina
    );

    return {
      dentro: distancia <= raio,
      distancia,
    };
  },

  // Iniciar rastreamento contínuo
  iniciarRastreamento: (callback, intervalo = 5000) => {
    const task = Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: intervalo,
        distanceInterval: 10,
      },
      (location) => {
        callback({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          accuracy: location.coords.accuracy,
        });
      }
    );
    return task;
  },
};
