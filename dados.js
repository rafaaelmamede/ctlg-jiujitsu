// Tudo o que muda no site fica aqui. Campo vazio aparece no site como "a confirmar".
const DADOS = {
  whatsapp: "5586999988840",   // só números, com 55 e DDD. Vazio: os botões abrem a conversa do Instagram
  instagram: "ctlg.jiujitsu",
  endereco: "Rua Farmacêutico João Carvalho, 4650",
  bairro: "Santa Isabel, Teresina - PI",
  professor: "Faixa-preta 2º grau e professor do CT LG.",
  // horários, planos e valores: página do link da bio do Instagram, conferida em 29/12/2026
  // tipo: "kimono" ou "nogi" (sem kimono)
  horarios: [
    { dia: "Segunda", tipo: "kimono", aulas: [{ hora: "19h30", ate: "20h30", nivel: "Iniciante" }, { hora: "20h40", ate: "22h", nivel: "Intermediário e avançado" }] },
    { dia: "Terça",   tipo: "nogi",   aulas: [{ hora: "19h30", ate: "21h", nivel: "Todos os níveis" }] },
    { dia: "Quarta",  tipo: "kimono", aulas: [{ hora: "19h30", ate: "20h30", nivel: "Iniciante" }, { hora: "20h40", ate: "22h", nivel: "Intermediário e avançado" }] },
    { dia: "Quinta",  tipo: "nogi",   aulas: [{ hora: "19h30", ate: "21h", nivel: "Todos os níveis" }] },
    { dia: "Sexta",   tipo: "kimono", aulas: [{ hora: "19h30", ate: "21h", nivel: "Todos os níveis" }] },
  ],
  planos: [
    { nome: "Base", valor: 70, dias: 2, inclui: "2 vezes por semana, em 1 turno" },
    { nome: "Evolução", valor: 85, dias: 3, inclui: "3 vezes por semana, em qualquer turno" },
    { nome: "Total", valor: 100, dias: 5, inclui: "Treinos ilimitados, em qualquer turno" },
  ],
  particulares: [
    { nome: "Uma aula", valor: 80 },
    { nome: "1 vez por semana", valor: 280, mes: true },
    { nome: "2 vezes por semana", valor: 480, mes: true },
  ],
  equipe: [
    { foto: "equipe-1", alt: "Três atletas do CT LG com medalhas do circuito ADESC, ao lado do professor" },
    { foto: "equipe-2", alt: "Professor Lenilson e um aluno faixa-azul no tatame" },
    { foto: "equipe-3", alt: "Turma reunida no tatame da área externa" },
    { foto: "equipe-4", alt: "Pódio do circuito ADESC com três atletas de kimono azul" },
    { foto: "equipe-5", alt: "Professor Lenilson e um aluno faixa-azul em frente às bananeiras" },
    { foto: "equipe-6", alt: "Cinco integrantes do CT LG com medalhas" },
  ],
  // faixa: cor do círculo atrás da peça. Camisa escura no círculo claro, camisa clara no escuro
  botaoUniforme: false,   // true mostra o "Quero este", que abre o WhatsApp
  uniformes: [
    { foto: "longa-verde", nome: "Manga longa, verde", faixa: "branca" },
    { foto: "feminina", nome: "Feminina, verde", faixa: "azul" },
    { foto: "curta", nome: "Manga curta, branca", faixa: "roxa" },
    { foto: "longa-branca", nome: "Manga longa, branca", faixa: "marrom" },
  ],
  graduados: [
    { foto: "waryson", nome: "Waryson Damaceno", faixa: "branca", grau: 1 },
    { foto: "renato", nome: "Renato Carvalho", faixa: "branca", grau: 3 },
    { foto: "marcos", nome: "Marcos Abraão", faixa: "azul", grau: 0 },
    { foto: "pedro", nome: "Pedro Afonso", faixa: "azul", grau: 1 },
    { foto: "jhonatas", nome: "Jhonatas Alves", faixa: "azul", grau: 1 },
    { foto: "daniel", nome: "Daniel Filho", faixa: "azul", grau: 1 },
    { foto: "afonso", nome: "Afonso Celso", faixa: "roxa", grau: 1 },
    { foto: "rafael", nome: "Rafael Alves", faixa: "marrom", grau: 0 },
  ],
};
