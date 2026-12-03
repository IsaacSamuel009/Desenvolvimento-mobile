import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// CORES
const GREEN = "#00843D";
const DARK_GREEN = "#006B32";

interface Livro {
  id: number;
  titulo: string;
  autor: string;
}

interface BookCardProps {
  livro: Livro;
  onPress: (livro: Livro) => void;
}

interface NavItemProps {
  icon: string;
  label: string;
  active?: boolean;
}

// ENDEREÇO DA API (Troque pelo IPv4 do seu PC se testar no celular físico)
const API_URL = "http://127.0.0.1:8000";

export default function App() {
  // Estados da lista e requisição
  const [livros, setLivros] = useState<Livro[]>([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Estados do Modal (Cadastrar, Consultar e Editar)
  const [modalVisivel, setModalVisivel] = useState(false);
  const [livroSelecionado, setLivroSelecionado] = useState<Livro | null>(null);
  const [tituloInput, setTituloInput] = useState("");
  const [autorInput, setAutorInput] = useState("");
  const [salvando, setSalvando] = useState(false);

  // GET - Listar todos os livros
  async function buscarLivros() {
    setCarregando(true);
    setErro(null);
    try {
      const resposta = await fetch(`${API_URL}/livros`);
      if (!resposta.ok) {
        throw new Error("Não foi possível buscar os livros.");
      }
      const dados = await resposta.json();
      setLivros(dados);
    } catch (error: any) {
      setErro(error?.message || "Erro ao conectar com a API.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    buscarLivros();
  }, []);

  // GET por ID - Consultar detalhes de um livro específico
  async function abrirDetalhesLivro(livro: Livro) {
    try {
      const resposta = await fetch(`${API_URL}/livros/${livro.id}`);
      if (!resposta.ok) {
        throw new Error("Livro não encontrado na API.");
      }
      const dadosAtualizados: Livro = await resposta.json();
      setLivroSelecionado(dadosAtualizados);
      setTituloInput(dadosAtualizados.titulo);
      setAutorInput(dadosAtualizados.autor);
      setModalVisivel(true);
    } catch (error: any) {
      Alert.alert("Erro", error?.message || "Falha ao consultar o livro.");
    }
  }

  // Abrir modal limpo para cadastro
  function abrirModalCadastro() {
    setLivroSelecionado(null);
    setTituloInput("");
    setAutorInput("");
    setModalVisivel(true);
  }

  // POST (Cadastrar) ou PUT (Atualizar)
  async function salvarLivro() {
    if (!tituloInput.trim() || !autorInput.trim()) {
      Alert.alert("Atenção", "Preencha o título e o autor do livro.");
      return;
    }

    setSalvando(true);
    try {
      const ehEdicao = livroSelecionado !== null;
      const url = ehEdicao
        ? `${API_URL}/livros/${livroSelecionado.id}`
        : `${API_URL}/livros`;
      const metodo = ehEdicao ? "PUT" : "POST";

      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: tituloInput.trim(),
          autor: autorInput.trim(),
        }),
      });

      if (!resposta.ok) {
        throw new Error("Erro ao salvar o livro na API.");
      }

      setModalVisivel(false);
      await buscarLivros();
    } catch (error: any) {
      Alert.alert("Erro", error?.message || "Não foi possível salvar.");
    } finally {
      setSalvando(false);
    }
  }

  // DELETE - Excluir livro
  async function excluirLivro() {
    if (!livroSelecionado) return;

    setSalvando(true);
    try {
      const resposta = await fetch(`${API_URL}/livros/${livroSelecionado.id}`, {
        method: "DELETE",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível excluir o livro.");
      }

      setModalVisivel(false);
      await buscarLivros();
    } catch (error: any) {
      Alert.alert("Erro", error?.message || "Falha ao excluir.");
    } finally {
      setSalvando(false);
    }
  }

  // Filtro local da barra de pesquisa
  const livrosFiltrados = livros.filter(
    (item) =>
      item.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      item.autor.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screen}>
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* CABEÇALHO */}
          <View style={styles.header}>
            <View>
              <Text style={styles.logo}>IFMA</Text>
              <Text style={styles.title}>Biblioteca IFMA</Text>
              <Text style={styles.subtitle}>Seu conhecimento começa aqui</Text>
            </View>

            <TouchableOpacity
              style={styles.notification}
              onPress={buscarLivros}
            >
              <Text style={styles.notificationIcon}>🔄</Text>
            </TouchableOpacity>
          </View>

          {/* PESQUISA */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Pesquisar livros, autores..."
              placeholderTextColor="#888888"
              value={busca}
              onChangeText={setBusca}
            />
          </View>

          {/* BANNER */}
          <View style={styles.banner}>
            <View style={styles.bannerTextArea}>
              <Text style={styles.bannerTitle}>Explore nossa biblioteca</Text>
              <Text style={styles.bannerSubtitle}>
                Gerencie o acervo integrado à API!
              </Text>

              <TouchableOpacity
                style={styles.bannerButton}
                onPress={abrirModalCadastro}
              >
                <Text style={styles.bannerButtonText}>+ Novo livro</Text>
              </TouchableOpacity>
            </View>

            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
              }}
              style={styles.bannerImage}
            />
          </View>

          {/* TÍTULO DA SEÇÃO */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Livros em destaque</Text>
            <TouchableOpacity onPress={abrirModalCadastro}>
              <Text style={styles.seeAll}>+ Cadastrar</Text>
            </TouchableOpacity>
          </View>

          {/* CATEGORIAS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            <Text style={[styles.category, styles.categoryActive]}>Todos</Text>
            <Text style={styles.category}>Tecnologia</Text>
            <Text style={styles.category}>Educação</Text>
            <Text style={styles.category}>Ciências</Text>
            <Text style={styles.category}>Gestão</Text>
          </ScrollView>

          {/* LIVROS VINDOS DA API */}
          {carregando ? (
            <ActivityIndicator size="large" color={GREEN} />
          ) : erro ? (
            <View>
              <Text style={styles.errorText}>{erro}</Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={buscarLivros}
              >
                <Text style={styles.retryButtonText}>Tentar novamente</Text>
              </TouchableOpacity>
            </View>
          ) : livrosFiltrados.length === 0 ? (
            <Text style={styles.emptyText}>Nenhum livro encontrado.</Text>
          ) : (
            livrosFiltrados.map((livro) => (
              <BookCard
                key={livro.id}
                livro={livro}
                onPress={abrirDetalhesLivro}
              />
            ))
          )}
        </ScrollView>

        {/* MODAL DE CADASTRO / CONSULTA / EDIÇÃO / EXCLUSÃO */}
        <Modal
          visible={modalVisivel}
          animationType="slide"
          transparent
          onRequestClose={() => setModalVisivel(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>
                {livroSelecionado
                  ? `Detalhes do Livro #${livroSelecionado.id}`
                  : "Cadastrar Novo Livro"}
              </Text>

              <Text style={styles.inputLabel}>Título</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Dom Casmurro"
                value={tituloInput}
                onChangeText={setTituloInput}
              />

              <Text style={styles.inputLabel}>Autor</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Machado de Assis"
                value={autorInput}
                onChangeText={setAutorInput}
              />

              <TouchableOpacity
                style={styles.saveButton}
                onPress={salvarLivro}
                disabled={salvando}
              >
                <Text style={styles.saveButtonText}>
                  {salvando
                    ? "Salvando..."
                    : livroSelecionado
                      ? "Atualizar Livro (PUT)"
                      : "Salvar Livro (POST)"}
                </Text>
              </TouchableOpacity>

              {livroSelecionado && (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={excluirLivro}
                  disabled={salvando}
                >
                  <Text style={styles.deleteButtonText}>
                    Excluir Livro (DELETE)
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisivel(false)}
              >
                <Text style={styles.cancelButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* MENU INFERIOR */}
        <View style={styles.bottomNav}>
          <NavItem icon="🏠" label="Início" active />
          <NavItem icon="📖" label="Meus Livros" />
          <NavItem icon="✍️" label="Empréstimos" />
          <NavItem icon="👤" label="Perfil" />
        </View>
      </View>
    </SafeAreaView>
  );
}

// COMPONENTE DE LIVRO
function BookCard({ livro, onPress }: BookCardProps) {
  return (
    <TouchableOpacity style={styles.bookCard} onPress={() => onPress(livro)}>
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{livro.titulo}</Text>
        <Text style={styles.bookAuthor}>{livro.autor}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

// COMPONENTE DE NAVEGAÇÃO
function NavItem({ icon, label, active = false }: NavItemProps) {
  return (
    <TouchableOpacity style={styles.navItem}>
      <Text style={[styles.navIcon, active && styles.navIconActive]}>
        {icon}
      </Text>
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// ESTILIZAÇÃO
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 110,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  logo: {
    fontSize: 22,
    fontWeight: "900",
    color: DARK_GREEN,
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: GREEN,
  },
  subtitle: {
    fontSize: 15,
    color: "#666666",
    marginTop: 3,
  },
  notification: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: GREEN,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationIcon: {
    fontSize: 20,
  },
  searchBox: {
    height: 58,
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 26,
  },
  searchIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#111111",
  },
  banner: {
    backgroundColor: GREEN,
    borderRadius: 18,
    padding: 20,
    minHeight: 180,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  bannerTextArea: {
    flex: 1,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    width: 190,
  },
  bannerSubtitle: {
    color: "#FFFFFF",
    fontSize: 16,
    marginTop: 12,
    width: 190,
    lineHeight: 23,
  },
  bannerButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 18,
  },
  bannerButtonText: {
    color: GREEN,
    fontSize: 15,
    fontWeight: "800",
  },
  bannerImage: {
    width: 115,
    height: 115,
    resizeMode: "contain",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#111111",
  },
  seeAll: {
    color: GREEN,
    fontSize: 16,
    fontWeight: "800",
  },
  categoryScroll: {
    marginBottom: 18,
  },
  category: {
    backgroundColor: "#EFEFEF",
    color: "#555555",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 22,
    fontSize: 15,
    fontWeight: "600",
    marginRight: 10,
  },
  categoryActive: {
    backgroundColor: GREEN,
    color: "#FFFFFF",
  },
  bookCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E1E1",
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
    minHeight: 90,
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111111",
  },
  bookAuthor: {
    fontSize: 14,
    color: "#666666",
    marginTop: 5,
  },
  arrow: {
    fontSize: 40,
    color: GREEN,
    fontWeight: "300",
    marginLeft: 8,
  },
  errorText: {
    color: "red",
    fontSize: 15,
    marginVertical: 10,
  },
  retryButton: {
    backgroundColor: GREEN,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  emptyText: {
    color: "#666666",
    fontSize: 15,
    marginVertical: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 22,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: DARK_GREEN,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#CCCCCC",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 14,
  },
  saveButton: {
    backgroundColor: GREEN,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 6,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  deleteButton: {
    backgroundColor: "#D93025",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  deleteButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  cancelButton: {
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8,
  },
  cancelButtonText: {
    color: "#666666",
    fontSize: 15,
    fontWeight: "700",
  },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 82,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E2E2",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 8,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    width: 80,
  },
  navIcon: {
    fontSize: 28,
    color: "#666666",
  },
  navIconActive: {
    color: GREEN,
  },
  navLabel: {
    fontSize: 12,
    color: "#555555",
    marginTop: 4,
  },
  navLabelActive: {
    color: GREEN,
    fontWeight: "900",
  },
});
