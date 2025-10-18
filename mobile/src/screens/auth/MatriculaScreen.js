import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Picker,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  colors,
  fonts,
  spacing,
  borderRadius,
  shadows,
} from "../../styles/theme";
import { Button } from "../../components";

export default function MatriculaScreen({ navigation }) {
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [idade, setIdade] = useState("");
  const [turmaId, setTurmaId] = useState("");
  const [dataNascimento, setDataNascimento] = useState(new Date());
  const [mostrarDatePicker, setMostrarDatePicker] = useState(false);
  const [cidade, setCidade] = useState("");
  const [turmas, setTurmas] = useState([]);
  const [turmasFiltradas, setTurmasFiltradas] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [carregandoTurmas, setCarregandoTurmas] = useState(true);

  const cidades = [
    { id: "toritama", nome: "Toritama" },
    { id: "santa_cruz", nome: "Santa Cruz" },
    { id: "vertentes", nome: "Vertentes" },
  ];

  useEffect(() => {
    carregarTurmas();
  }, []);

  const carregarTurmas = async () => {
    try {
      const response = await fetch("http://seu_backend_url:5000/turmas");
      const dados = await response.json();
      setTurmas(dados);
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível carregar as turmas");
    } finally {
      setCarregandoTurmas(false);
    }
  };

  const handleDateChange = (event, date) => {
    if (Platform.OS === "android") {
      setMostrarDatePicker(false);
    }
    if (date) {
      setDataNascimento(date);
      calcularIdade(date);
    }
  };

  const calcularIdade = (data) => {
    const hoje = new Date();
    let calculoIdade = hoje.getFullYear() - data.getFullYear();
    const mes = hoje.getMonth() - data.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < data.getDate())) {
      calculoIdade--;
    }
    setIdade(calculoIdade.toString());
  };

  const handleCidadeSelecionada = (cidadeSelecionada) => {
    setCidade(cidadeSelecionada);
    const turmasCity = turmas.filter((t) => t.cidade === cidadeSelecionada);
    setTurmasFiltradas(turmasCity);
    setTurmaId("");
  };

  const validarForm = () => {
    if (
      !nomeCompleto ||
      !email ||
      !senha ||
      !confirmarSenha ||
      !telefone ||
      !endereco ||
      !turmaId ||
      !cidade
    ) {
      Alert.alert("Erro", "Por favor, preencha todos os campos");
      return false;
    }

    if (senha !== confirmarSenha) {
      Alert.alert("Erro", "As senhas não coincidem");
      return false;
    }

    if (senha.length < 6) {
      Alert.alert("Erro", "A senha deve ter pelo menos 6 caracteres");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Erro", "Email inválido");
      return false;
    }

    return true;
  };

  const handleMatricula = async () => {
    if (!validarForm()) return;

    setCarregando(true);
    try {
      const response = await fetch(
        "http://seu_backend_url:5000/auth/matricula",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nomeCompleto,
            email,
            senha,
            telefone,
            endereco,
            idade: parseInt(idade),
            turmaId,
          }),
        }
      );

      const dados = await response.json();

      if (!response.ok) {
        Alert.alert("Erro", dados.erro || "Falha ao realizar matrícula");
        return;
      }

      Alert.alert(
        "Sucesso!",
        "Matrícula realizada com sucesso! Faça login para continuar",
        [{ text: "OK", onPress: () => navigation.navigate("Login") }]
      );
    } catch (erro) {
      Alert.alert("Erro", "Erro ao conectar com o servidor");
    } finally {
      setCarregando(false);
    }
  };

  if (carregandoTurmas) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Nova Matrícula</Text>
          <Text style={styles.headerSubtitle}>Bem-vindo à ABC Aquático</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome Completo *</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome completo"
              placeholderTextColor={colors.text.light}
              value={nomeCompleto}
              onChangeText={setNomeCompleto}
              editable={!carregando}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email *</Text>
            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor={colors.text.light}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!carregando}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Data de Nascimento *</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setMostrarDatePicker(true)}
              disabled={carregando}
            >
              <Text style={styles.dateButtonText}>
                {dataNascimento.toLocaleDateString("pt-BR")}
              </Text>
            </TouchableOpacity>
          </View>

          {mostrarDatePicker && (
            <DateTimePicker
              value={dataNascimento}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Idade</Text>
            <TextInput
              style={[styles.input, styles.inputDisabled]}
              value={idade}
              editable={false}
              placeholder="Calculada automaticamente"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Telefone *</Text>
            <TextInput
              style={styles.input}
              placeholder="(11) 99999-9999"
              placeholderTextColor={colors.text.light}
              value={telefone}
              onChangeText={setTelefone}
              keyboardType="phone-pad"
              editable={!carregando}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Endereço *</Text>
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              placeholder="Rua, número, complemento"
              placeholderTextColor={colors.text.light}
              value={endereco}
              onChangeText={setEndereco}
              multiline
              editable={!carregando}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Escolha uma Cidade *</Text>
            <View style={styles.cidadesContainer}>
              {cidades.map((c) => (
                <TouchableOpacity
                  key={c.id}
                  style={[
                    styles.cidadeBtn,
                    cidade === c.id && styles.cidadeBtnSelecionada,
                  ]}
                  onPress={() => handleCidadeSelecionada(c.id)}
                >
                  <Text
                    style={[
                      styles.cidadeBtnText,
                      cidade === c.id && styles.cidadeBtnTextSelecionada,
                    ]}
                  >
                    {c.nome}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {cidade && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Escolha uma Turma *</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={turmaId}
                  onValueChange={(itemValue) => setTurmaId(itemValue)}
                  style={styles.picker}
                  enabled={!carregando && turmasFiltradas.length > 0}
                >
                  <Picker.Item label="Selecione uma turma..." value="" />
                  {turmasFiltradas.map((turma) => (
                    <Picker.Item
                      key={turma._id}
                      label={turma.nome}
                      value={turma._id}
                    />
                  ))}
                </Picker>
              </View>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha *</Text>
            <TextInput
              style={styles.input}
              placeholder="Mínimo 6 caracteres"
              placeholderTextColor={colors.text.light}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              editable={!carregando}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirmar Senha *</Text>
            <TextInput
              style={styles.input}
              placeholder="Confirme sua senha"
              placeholderTextColor={colors.text.light}
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              secureTextEntry
              editable={!carregando}
            />
          </View>

          <Button
            title="Confirmar Matrícula"
            variant="accent"
            size="lg"
            loading={carregando}
            disabled={carregando}
            onPress={handleMatricula}
            style={styles.botaoMatricula}
          />

          <Text style={styles.aviso}>* Campos obrigatórios</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: spacing["2xl"],
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing["2xl"],
    ...shadows.lg,
  },
  backButton: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.secondary,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes["2xl"],
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.secondary,
  },
  formContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.semibold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  input: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    color: colors.text.primary,
    ...shadows.sm,
  },
  inputDisabled: {
    backgroundColor: colors.backgroundLight,
    color: colors.text.light,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: "top",
    paddingTop: spacing.md,
  },
  dateButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  dateButtonText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.primary,
  },
  pickerContainer: {
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    overflow: "hidden",
    ...shadows.sm,
  },
  picker: {
    height: 50,
    color: colors.text.primary,
  },
  botaoMatricula: {
    marginBottom: spacing.lg,
  },
  aviso: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.xs,
    color: colors.text.secondary,
    textAlign: "center",
  },
  cidadesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  cidadeBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    alignItems: "center",
  },
  cidadeBtnSelecionada: {
    backgroundColor: colors.secondary,
    borderColor: colors.primary,
  },
  cidadeBtnText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.semibold,
    color: colors.text.primary,
  },
  cidadeBtnTextSelecionada: {
    color: colors.text.white,
  },
});
