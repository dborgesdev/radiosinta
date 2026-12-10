const androidAppLink = "https://play.google.com/store/apps/details?id=com.hostplaybrasil.radiosinta";

export const radioData = {
  name: "Rádio Sinta",
  domain: "radiosinta.com.br",
  iframeUrl: "https://livemus.com.br/player_barra_moderno/index.php?porta=28118",
  phoneRaw: "",
  phoneFormatted: "",
  whatsappLink: "https://wa.me/",
  instagramLink: "https://www.instagram.com/radiosinta",
  tiktokLink: "https://www.tiktok.com/@radio.sinta",
  androidAppLink,
  mailLink: "mailto:radiosinta@gmail.com",
  slogan: "Sinta a presença de Deus",
  pixKey: "radiosinta@gmail.com",
  pixHolder: "Caixa Econômica Federal",
  nowPlaying: "Rádio Sinta",
  credits: {
    text: "Desenvolvido por Douglas Borges - Smart Local",
    url: "https://smartlocal.com.br",
  },
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Notícias", href: "#noticias" },
    { label: "Instalar App", href: androidAppLink, target: "_blank", rel: "noopener noreferrer" },
    { label: "Apoie", href: "#doadores" },
  ],
  artists: [
    "Hillsong",
    "Cece Winans",
    "Bruna Karla",
    "Fernandinho",
    "Aline Barros",
    "Gabriela Rocha",
    "Isaias Saad",
    "Morada",
    "Leandro Borges",
    "Anderson Freire",
    "Kemuel",
    "Adoração Central",
    "Thalles Roberto",
    "Preto no Branco",
  ],
} as const;

export type RadioData = typeof radioData;
