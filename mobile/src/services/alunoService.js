
import api from './api';

export const AlunoService = {
  // Obter dados do aluno
  obterAluno: async (alunoId) => {
    try {
      const response = await api.get(`/alunos/${alunoId}`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter aluno:', erro);
      throw erro;
    }
  },

  // Atualizar dados do aluno
  atualizarAluno: async (alunoId, dados) => {
    try {
      const response = await api.put(`/alunos/${alunoId}`, dados);
      return response.data;
    } catch (erro) {
      console.error('Erro ao atualizar aluno:', erro);
      throw erro;
    }
  },

  // Obter aulas do aluno
  obterAulas: async (alunoId) => {
    try {
      const response = await api.get(`/alunos/${alunoId}/aulas`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter aulas:', erro);
      throw erro;
    }
  },

  // Obter competições
  obterCompeticoes: async () => {
    try {
      const response = await api.get('/competicoes');
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter competições:', erro);
      throw erro;
    }
  },

  // Inscrever em competição
  inscreverCompeticao: async (alunoId, competicaoId) => {
    try {
      const response = await api.post(`/competicoes/${competicaoId}/inscrever`, {
        alunoId,
      });
      return response.data;
    } catch (erro) {
      console.error('Erro ao inscrever em competição:', erro);
      throw erro;
    }
  },
};
