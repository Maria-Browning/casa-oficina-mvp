export type Workshop = {
  id: string;
  name: string;
  category: string;
  description: string;
  duration: string;
  price: string;
  level: string;
  icon: string;
  accent: string;
  spots: number;
  host: string;
};

export const workshops: Workshop[] = [
  { id: "ceramica-mesa", name: "Cerâmica de mesa", category: "Barro", description: "Modele uma pequena coleção de peças para levar para casa.", duration: "3 encontros", price: "R$ 260", level: "Iniciante", icon: "◒", accent: "terracotta", spots: 6, host: "com Nina Azevedo" },
  { id: "bordado-livre", name: "Bordado sem pressa", category: "Têxtil", description: "Pontos, linhas e liberdade para criar um quadro só seu.", duration: "2h30", price: "R$ 120", level: "Iniciante", icon: "✳", accent: "sage", spots: 4, host: "com Bia Sato" },
  { id: "foto-analogica", name: "Fotografia analógica", category: "Imagem", description: "Caminhe pelo bairro, fotografe e revele suas primeiras histórias.", duration: "1 tarde", price: "R$ 180", level: "Intermediário", icon: "▣", accent: "blue", spots: 8, host: "com Leo Campos" },
  { id: "encadernacao", name: "Caderno artesanal", category: "Papel", description: "Costure seu próprio caderno e descubra o prazer do papel bem feito.", duration: "3h", price: "R$ 145", level: "Iniciante", icon: "▤", accent: "mustard", spots: 5, host: "com Joana Rios" },
  { id: "marcenaria-banco", name: "Um banco para chamar de seu", category: "Madeira", description: "Aprenda a trabalhar madeira e saia com um banco autoral.", duration: "2 sábados", price: "R$ 320", level: "Intermediário", icon: "⌁", accent: "brown", spots: 3, host: "com Caio Reis" },
  { id: "serigrafia", name: "Serigrafia de bolso", category: "Impressão", description: "Crie matrizes e imprima uma pequena tiragem de pôsteres.", duration: "4h", price: "R$ 160", level: "Iniciante", icon: "▦", accent: "lavender", spots: 7, host: "com Iara Luz" },
];

export const categories = ["Todas", "Barro", "Têxtil", "Imagem", "Papel", "Madeira", "Impressão"];
export const sessionDates = [
  { label: "Hoje", date: "18", full: "18 de dezembro" },
  { label: "Amanhã", date: "19", full: "19 de dezembro" },
  { label: "Sáb", date: "20", full: "20 de dezembro" },
  { label: "Seg", date: "22", full: "22 de dezembro" },
  { label: "Ter", date: "23", full: "23 de dezembro" },
];
export const sessions = ["09:30 — manhã", "14:00 — tarde", "18:30 — noite"];
