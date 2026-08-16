import { create } from "zustand";

type ProfileItem = {
  title: string;
  description: string;
};

type AppState = {
  ready: boolean;
  profile: {
    displayName: string;
    email: string;
    plan: string;
    region: string;
    items: ProfileItem[];
  };
  markReady: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  ready: false,
  profile: {
    displayName: "Equipe QDEX",
    email: "conta@qdex.app",
    plan: "Founding build",
    region: "Brasil",
    items: [
      {
        title: "Conta e autenticacao",
        description: "Aqui entraremos com Supabase Auth, sessao e perfis do usuario.",
      },
      {
        title: "Preferencias do app",
        description: "Tema, alertas, idioma e configuracoes de notificacao.",
      },
      {
        title: "Integracoes",
        description: "Status do backend, catalogo, reconhecimento e monitoramento.",
      },
    ],
  },
  markReady: () => set({ ready: true }),
}));

export function useProfileSummary() {
  return useAppStore((state) => state.profile);
}
