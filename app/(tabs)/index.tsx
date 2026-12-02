
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

<<<<<<< HEAD
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";

=======
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
// CORES
const GREEN = "#00843D";
const DARK_GREEN = "#006B32";
const LIGHT_GREEN = "#EAF7EF";

<<<<<<< HEAD
=======
interface Livro {
  id: number | string;
  titulo: string;
  autor: string;
}

>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
// ENDEREÇO DA API
const API_URL = "http://127.0.0.1:8000";

// TELA PRINCIPAL
export default function App() {
  // Estados da aplicação
<<<<<<< HEAD
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
=======
  const [livros, setLivros] = useState<Livro[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)

  // Buscar livros na API
  useEffect(() => {
    async function buscarLivros() {
      try {
        const resposta = await fetch(`${API_URL}/livros`);

        if (!resposta.ok) {
          throw new Error("Não foi possível buscar os livros.");
        }

        const dados = await resposta.json();

        setLivros(dados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    buscarLivros();
  }, []);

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
              <Text style={styles.subtitle}>
                Seu conhecimento começa aqui
              </Text>
            </View>

            <View style={styles.notification}>
              <Text style={styles.notificationIcon}>🔔</Text>
            </View>
          </View>

          {/* PESQUISA */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchText}>
              Pesquisar livros, autores, temas...
            </Text>
          </View>

          {/* BANNER */}
          <View style={styles.banner}>
            <View style={styles.bannerTextArea}>
<<<<<<< HEAD
              <Text style={styles.bannerTitle}>
                Explore nossa biblioteca
              </Text>
=======
              <Text style={styles.bannerTitle}>Explore nossa biblioteca</Text>
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)

              <Text style={styles.bannerSubtitle}>
                Milhares de títulos disponíveis para você!
              </Text>

              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>
                  Ver acervo
                </Text>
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
<<<<<<< HEAD
            <Text style={styles.sectionTitle}>
              Livros em destaque
            </Text>

            <Text style={styles.seeAll}>
              Ver todos
            </Text>
=======
            <Text style={styles.sectionTitle}>Livros em destaque</Text>

            <Text style={styles.seeAll}>Ver todos</Text>
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
          </View>

          {/* CATEGORIAS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
<<<<<<< HEAD
            <Text style={[styles.category, styles.categoryActive]}>
              Todos
            </Text>
=======
            <Text style={[styles.category, styles.categoryActive]}>Todos</Text>
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)

            <Text style={styles.category}>Tecnologia</Text>
            <Text style={styles.category}>Educação</Text>
            <Text style={styles.category}>Ciências</Text>
            <Text style={styles.category}>Gestão</Text>
          </ScrollView>

          {/* LIVROS VINDOS DA API */}
          {carregando ? (
            <ActivityIndicator size="large" color={GREEN} />
          ) : erro ? (
            <Text style={styles.errorText}>{erro}</Text>
          ) : livros.length === 0 ? (
<<<<<<< HEAD
            <Text style={styles.emptyText}>
              Nenhum livro cadastrado.
            </Text>
=======
            <Text style={styles.emptyText}>Nenhum livro cadastrado.</Text>
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
          ) : (
            livros.map((livro) => (
              <BookCard
                key={livro.id}
                title={livro.titulo}
                author={livro.autor}
              />
            ))
          )}
<<<<<<< HEAD

=======
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
        </ScrollView>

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
function BookCard({ title, author }) {
  return (
    <View style={styles.bookCard}>
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{title}</Text>
        <Text style={styles.bookAuthor}>{author}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </View>
  );
}

// COMPONENTE DE NAVEGAÇÃO
<<<<<<< HEAD
function NavItem({ icon, label, active }) {
=======
function NavItem({ icon, label, active = false }) {
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
  return (
    <TouchableOpacity style={styles.navItem}>
      <Text
        style={[
          styles.navIcon,
          active && styles.navIconActive,
        ]}
      >
        {icon}
      </Text>

<<<<<<< HEAD
      <Text
        style={[
          styles.navLabel,
          active && styles.navLabelActive,
        ]}
      >
=======
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>
>>>>>>> ebfdbb34 (feat: adiciona novos endpoints e atualiza estrutura do projeto)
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
    fontSize: 22,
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

  searchText: {
    fontSize: 16,
    color: "#888888",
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
    width: 125,
    height: 125,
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
    minHeight: 100,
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
    marginVertical: 15,
  },

  emptyText: {
    color: "#666666",
    fontSize: 15,
    marginVertical: 15,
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