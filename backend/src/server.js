// ==================== ARQUIVO 1: backend/src/server.js ====================

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Conexão MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/abc_aquatico', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', (err) => console.error('Erro de conexão MongoDB:', err));
db.once('open', () => console.log('✅ Conectado ao MongoDB'));

// ==================== SCHEMAS ====================

const usuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  senha: { type: String, required: true },
  tipo: { type: String, enum: ['aluno', 'professor', 'admin'], required: true },
  telefone: String,
  endereco: String,
  idade: Number,
  dataCriacao: { type: Date, default: Date.now },
});

const alunoSchema = new mongoose.Schema({
  usuarioId: mongoose.Schema.Types.ObjectId,
  nomeCompleto: String,
  email: String,
  telefone: String,
  endereco: String,
  idade: Number,
  dataNascimento: Date,
  turmaId: mongoose.Schema.Types.ObjectId,
  cidade: String,
  plano: { type: String, enum: ['1x_semana', '2x_semana'], default: '1x_semana' },
  ativo: { type: Boolean, default: true },
  dataMatricula: { type: Date, default: Date.now },
});

const turmaSchema = new mongoose.Schema({
  nome: String,
  professorId: mongoose.Schema.Types.ObjectId,
  horarios: [{ dia: String, hora: String }],
  capacidade: Number,
  alunos: [mongoose.Schema.Types.ObjectId],
  cidade: String,
  descricao: String,
  dataCriacao: { type: Date, default: Date.now },
});

const checkinSchema = new mongoose.Schema({
  alunoId: mongoose.Schema.Types.ObjectId,
  aulaId: mongoose.Schema.Types.ObjectId,
  tipo: { type: String, enum: ['localizacao', 'qrcode'] },
  latitude: Number,
  longitude: Number,
  horarioCheckin: { type: Date, default: Date.now },
  horarioCheckout: Date,
  duracao: Number,
  status: { type: String, enum: ['iniciado', 'finalizado'], default: 'iniciado' },
});

const pagamentoSchema = new mongoose.Schema({
  alunoId: mongoose.Schema.Types.ObjectId,
  valor: Number,
  data: { type: Date, default: Date.now },
  tipo: { type: String, enum: ['pix', 'presencial'] },
  status: { type: String, enum: ['pendente', 'confirmado', 'rejeitado'], default: 'pendente' },
  comprovante: Buffer,
  mesReferente: String,
  dataConfirmacao: Date,
  confirmadoPor: mongoose.Schema.Types.ObjectId,
});

const notificacaoSchema = new mongoose.Schema({
  titulo: String,
  mensagem: String,
  tipo: String,
  usuarioId: mongoose.Schema.Types.ObjectId,
  data: { type: Date, default: Date.now },
  lido: { type: Boolean, default: false },
});

// Modelos
const Usuario = mongoose.model('Usuario', usuarioSchema);
const Aluno = mongoose.model('Aluno', alunoSchema);
const Turma = mongoose.model('Turma', turmaSchema);
const Checkin = mongoose.model('Checkin', checkinSchema);
const Pagamento = mongoose.model('Pagamento', pagamentoSchema);
const Notificacao = mongoose.model('Notificacao', notificacaoSchema);

// ==================== MIDDLEWARES DE AUTENTICAÇÃO ====================

const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'sua_chave_secreta';

const autenticar = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ erro: 'Token não fornecido' });

    const decodificado = jwt.verify(token, JWT_SECRET);
    req.usuarioId = decodificado.id;
    req.tipo = decodificado.tipo;
    next();
  } catch (erro) {
    res.status(401).json({ erro: 'Token inválido' });
  }
};

// ==================== ROTAS DE AUTENTICAÇÃO ====================

const bcrypt = require('bcryptjs');

app.post('/auth/login', async (req, res) => {
  try {
    const { email, senha } = req.body;
    const usuario = await Usuario.findOne({ email });

    if (!usuario || !await bcrypt.compare(senha, usuario.senha)) {
      return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    const token = jwt.sign(
      { id: usuario._id, tipo: usuario.tipo },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo,
      },
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.post('/auth/matricula', async (req, res) => {
  try {
    const { nomeCompleto, email, senha, telefone, endereco, idade, turmaId, cidade } = req.body;

    const usuarioExistente = await Usuario.findOne({ email });
    if (usuarioExistente) {
      return res.status(400).json({ erro: 'Email já cadastrado' });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = new Usuario({
      nome: nomeCompleto,
      email,
      senha: senhaHash,
      tipo: 'aluno',
      telefone,
      endereco,
      idade,
    });
    await usuario.save();

    const aluno = new Aluno({
      usuarioId: usuario._id,
      nomeCompleto,
      email,
      telefone,
      endereco,
      idade,
      turmaId,
      cidade,
    });
    await aluno.save();

    const turma = await Turma.findById(turmaId);
    if (turma) {
      turma.alunos.push(usuario._id);
      await turma.save();
    }

    const notificacao = new Notificacao({
      titulo: 'Bem-vindo!',
      mensagem: 'Sua matrícula foi realizada com sucesso',
      usuarioId: usuario._id,
    });
    await notificacao.save();

    res.status(201).json({
      mensagem: 'Matrícula realizada com sucesso',
      alunoId: aluno._id,
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// ==================== ROTAS DE TURMAS ====================

app.get('/turmas', async (req, res) => {
  try {
    const { cidade } = req.query;
    let query = {};
    if (cidade) query.cidade = cidade;

    const turmas = await Turma.find(query).populate('professorId', 'nome');
    res.json(turmas);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.post('/turmas', autenticar, async (req, res) => {
  try {
    if (req.tipo !== 'professor' && req.tipo !== 'admin') {
      return res.status(403).json({ erro: 'Acesso negado' });
    }

    const turma = new Turma({
      ...req.body,
      professorId: req.usuarioId,
    });
    await turma.save();
    res.status(201).json(turma);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// ==================== ROTAS DE CHECK-IN/CHECK-OUT ====================

app.post('/aulas/:aulaId/checkin', autenticar, async (req, res) => {
  try {
    const { latitude, longitude, tipo } = req.body;

    const checkin = new Checkin({
      alunoId: req.usuarioId,
      aulaId: req.params.aulaId,
      latitude,
      longitude,
      tipo,
      status: 'iniciado',
    });
    await checkin.save();

    // Notificar
    const notificacao = new Notificacao({
      titulo: 'Check-in realizado! 👋',
      mensagem: 'Sua aula foi iniciada',
      usuarioId: req.usuarioId,
      tipo: 'checkin',
    });
    await notificacao.save();

    // Emitir via WebSocket
    io.emit('checkin_realizado', {
      alunoId: req.usuarioId,
      aulaId: req.params.aulaId,
    });

    res.status(201).json({
      sucesso: true,
      mensagem: 'Check-in realizado',
      checkinId: checkin._id,
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.post('/aulas/:aulaId/checkout', autenticar, async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const checkin = await Checkin.findOne({
      alunoId: req.usuarioId,
      aulaId: req.params.aulaId,
      status: 'iniciado',
    });

    if (!checkin) {
      return res.status(404).json({ erro: 'Check-in não encontrado' });
    }

    checkin.horarioCheckout = new Date();
    checkin.status = 'finalizado';
    checkin.duracao = (checkin.horarioCheckout - checkin.horarioCheckin) / 1000 / 60; // em minutos
    await checkin.save();

    // Notificar
    const notificacao = new Notificacao({
      titulo: 'Check-out realizado! 👋',
      mensagem: 'Até a próxima aula!',
      usuarioId: req.usuarioId,
      tipo: 'checkout',
    });
    await notificacao.save();

    // Emitir via WebSocket
    io.emit('checkout_realizado', {
      alunoId: req.usuarioId,
      aulaId: req.params.aulaId,
      duracao: checkin.duracao,
    });

    res.json({
      sucesso: true,
      mensagem: 'Check-out realizado',
      duracao: checkin.duracao,
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.get('/aulas/:aulaId/status', autenticar, async (req, res) => {
  try {
    const checkin = await Checkin.findOne({
      alunoId: req.usuarioId,
      aulaId: req.params.aulaId,
    }).sort({ horarioCheckin: -1 });

    res.json({
      checkin: checkin?.horarioCheckin,
      status: checkin?.status,
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// ==================== ROTAS DE PAGAMENTOS ====================

app.post('/pagamentos', autenticar, async (req, res) => {
  try {
    const { valor, tipo, mesReferente } = req.body;

    const pagamento = new Pagamento({
      alunoId: req.usuarioId,
      valor,
      tipo,
      mesReferente,
      status: 'pendente',
    });
    await pagamento.save();

    const notificacao = new Notificacao({
      titulo: 'Pagamento aguardando confirmação',
      mensagem: `Pagamento de R$${valor} registrado`,
      usuarioId: req.usuarioId,
      tipo: 'pagamento',
    });
    await notificacao.save();

    res.status(201).json(pagamento);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.get('/pagamentos/:alunoId', autenticar, async (req, res) => {
  try {
    const pagamentos = await Pagamento.find({ alunoId: req.params.alunoId });
    res.json(pagamentos);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.put('/pagamentos/:pagamentoId/confirmar', autenticar, async (req, res) => {
  try {
    if (req.tipo !== 'professor' && req.tipo !== 'admin') {
      return res.status(403).json({ erro: 'Acesso negado' });
    }

    const pagamento = await Pagamento.findByIdAndUpdate(
      req.params.pagamentoId,
      {
        status: 'confirmado',
        dataConfirmacao: new Date(),
        confirmadoPor: req.usuarioId,
      },
      { new: true }
    );

    // Notificar aluno
    const notificacao = new Notificacao({
      titulo: 'Pagamento confirmado! ✅',
      mensagem: 'Seu pagamento foi confirmado',
      usuarioId: pagamento.alunoId,
      tipo: 'pagamento_confirmado',
    });
    await notificacao.save();

    res.json(pagamento);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// ==================== ROTAS DE NOTIFICAÇÕES ====================

app.get('/notificacoes', autenticar, async (req, res) => {
  try {
    const notificacoes = await Notificacao.find({ usuarioId: req.usuarioId }).sort({
      data: -1,
    });
    res.json(notificacoes);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.put('/notificacoes/:notificacaoId/marcar-lido', autenticar, async (req, res) => {
  try {
    const notificacao = await Notificacao.findByIdAndUpdate(
      req.params.notificacaoId,
      { lido: true },
      { new: true }
    );
    res.json(notificacao);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// ==================== WEBSOCKET ====================

io.on('connection', (socket) => {
  console.log('Novo cliente conectado:', socket.id);

  socket.on('usuario_conectado', (usuarioId) => {
    socket.usuarioId = usuarioId;
    console.log(`Usuário ${usuarioId} conectado via socket`);
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
  });

  socket.on('mensagem', (dados) => {
    console.log('Mensagem recebida:', dados);
    io.emit('mensagem_broadcast', dados);
  });
});

// ==================== ROTA DE TESTE ====================

app.get('/api/teste', (req, res) => {
  res.json({ mensagem: 'Backend ABC Aquático funcionando!' });
});

// ==================== INICIAR SERVIDOR ====================

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`🔌 WebSocket disponível em http://localhost:${PORT}`);
});