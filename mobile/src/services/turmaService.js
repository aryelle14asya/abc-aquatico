import api from './api';

export const TurmaService = {
  // Obter todas as turmas
  obterTurmas: async () => {
    try {
      const response = await api.get('/turmas');
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter turmas:', erro);
      throw erro;
    }
  },

  // Obter turma por ID
  obterTurma: async (turmaId) => {
    try {
      const response = await api.get(`/turmas/${turmaId}`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter turma:', erro);
      throw erro;
    }
  },

  // Criar turma (professor/admin)
  criarTurma: async (dados) => {
    try {
      const response = await api.post('/turmas', dados);
      return response.data;
    } catch (erro) {
      console.error('Erro ao criar turma:', erro);
      throw erro;
    }
  },

  // Filtrar turmas por cidade
  filtrarPorCidade: async (cidade) => {
    try {
      const response = await api.get(`/turmas?cidade=${cidade}`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao filtrar turmas:', erro);
      throw erro;
    }
  },
};