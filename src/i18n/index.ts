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
          error: "User not found"
        },
        profile: {
          repos: "Repositories",
          followers: "Followers",
          following: "Following",
          noDescription: "No description provided.",
          sortBy: "Sort by",
          back: "Back to search"
        }
      }
    },
    pt: {
      translation: {
        home: {
          title: "Busca GitHub",
          placeholder: "Digite o username",
          button: "Pesquisar",
          error: "Usuário não encontrado"
        },
        profile: {
          repos: "Repositórios",
          followers: "Seguidores",
          following: "Seguindo",
          noDescription: "Sem descrição disponível.",
          sortBy: "Ordenar por",
          back: "Voltar para busca"
        }
      }
    }
  },
  lng: "pt",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;