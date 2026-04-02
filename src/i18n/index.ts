import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        home: {
          title: "Github Search",
          placeholder: "Enter username",
          button: "Search",
          error: "User not found",
          notFound: "Check the username and try again."
        },
        profile: {
          repos: "Repositories",
          followers: "followers",
          following: "following",
          noDescription: "No description provided.",
          sortBy: "Sort by",
          back: "Back to search",
          contact: "Contact",
          loadingMore: "Loading other repositories...",
          loadError: "Error loading data",
          userNotFound: "User not found.",
          of: "of",
          updatedAt: "Updated on",
          showLabel: "Showing",
          userNotFoundTitle: "User not found",
          userNotFoundDesc: "Check if you typed the name correctly or try a new search above.",
          backHome: "Back to Home",
          noRepos: "This user has no public repositories.",
          sort: {
            updated: "Order: Updated",
            created: "Order: Created",
            pushed: "Order: Pushed",
            fullName: "Order: Name",
          }
        }
      }
    },
    pt: {
      translation: {
        home: {
          title: "Busca GitHub",
          placeholder: "Digite o username",
          button: "Pesquisar",
          error: "Usuário não encontrado",
          notFound: "Verifique o nome digitado e tente novamente."
        },
        profile: {
          repos: "Repositórios",
          followers: "seguidores",
          following: "seguindo",
          noDescription: "Sem descrição disponível.",
          sortBy: "Ordenar por",
          back: "Voltar para busca",
          contact: "Contato",
          loadingMore: "Carregando outros repositórios...",
          loadError: "Erro ao carregar dados",
          userNotFound: "Usuário não encontrado.",
          of: "de",
          showLabel: "Mostrando",
          updatedAt: "Atualizado em",
          userNotFoundTitle: "Usuário não encontrado",
          userNotFoundDesc: "Verifique se digitou o nome corretamente ou tente uma nova busca acima.",
          backHome: "Voltar para o Início",
          noRepos: "Este usuário não possui repositórios públicos.",
          sort: {
            updated: "Ordem: Atualizado",
            created: "Ordem: Criado",
            pushed: "Ordem: Pushed",
            fullName: "Ordem: Nome",
          }
        }
      }
    }
  },
  lng: "pt",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;