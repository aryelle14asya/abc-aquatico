import api from './api';

export const PagamentoService = {
  // Enviar comprovante de pagamento
  enviarComprovante: async (alunoId, formData) => {
    try {
      const response = await api.post(`/pagamentos/${alunoId}/comprovante`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (erro) {
      console.error('Erro ao enviar comprovante:', erro);
      throw erro;
    }
  },

  // Obter histórico de pagamentos
  obterPagamentos: async (alunoId) => {
    try {
      const response = await api.get(`/pagamentos/${alunoId}`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao obter pagamentos:', erro);
      throw erro;
    }
  },

  // Confirmar pagamento (professor)
  confirmarPagamento: async (pagamentoId) => {
    try {
      const response = await api.put(`/pagamentos/${pagamentoId}/confirmar`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao confirmar pagamento:', erro);
      throw erro;
    }
  },

  // Rejeitar pagamento (professor)
  rejeitarPagamento: async (pagamentoId) => {
    try {
      const response = await api.put(`/pagamentos/${pagamentoId}/rejeitar`);
      return response.data;
    } catch (erro) {
      console.error('Erro ao rejeitar pagamento:', erro);
      throw erro;
    }
  },
};
