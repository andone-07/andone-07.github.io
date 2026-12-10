import bilibiliIcon from "@/assets/icons/bilibili.svg";
import emailIcon from "@/assets/icons/email.svg";
import githubIcon from "@/assets/icons/github.svg";
import huggingFaceIcon from "@/assets/icons/huggingface.svg";
import googleIcon from "@/assets/icons/google.svg";
import timeIcon from "@/assets/icons/time_series.svg";
import pdfIcon from "@/assets/icons/pdf.svg";
import twitterIcon from "@/assets/icons/TwitterX.svg";
import zjuLogo from "@/assets/icons/zjulogo.svg";

export type SectionId = "about" | "news" | "publication";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface SocialLink {
  label: string;
  href?: string;
  icon: string;
}

export interface ResearchArea {
  label: string;
  icon: string;
}

export interface NewsItem {
  date: string;
  content: string;
  highlights: string[];
  links?: { label: string; href: string }[];
}

export interface PublicationLink {
  label: string;
  href?: string;
  icon: string;
}

export interface ServiceItem {
  role: string;
  venue: string;
}

export interface Publication {
  title: string;
  paperHref: string;
  authors: string[];
  highlightedAuthors: string[];
  correspondingAuthors: string[];
  venueTag: string;
  venue: string;
  year: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageSrcset?: string;
  links: PublicationLink[];
}

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "publication", label: "Publications" },
];

export const serviceItems: ServiceItem[] = [
  {
    role: "Conference Reviewer",
    venue: "International Conference on Learning Representations (ICLR)",
  },
  {
    role: "Journal Reviewer",
    venue: "IEEE Internet of Things Journal (IoTJ)",
  },
];

export const profile = {
  name: "Jiawen Zhu",
  chineseName: "朱甲文",
  avatarAlt: "Portrait of Jiawen Zhu",
  logo: zjuLogo,
  affiliation: {
    role: "PhD Student in Artificial Intelligence",
    institution: "Zhejiang University",
  },
  researchAreas: [
    { label: "Time Series Forecasting", icon: timeIcon },
    // { label: "Data Visualization", icon: visualizationIcon },
  ] as ResearchArea[],
  links: [
    {
      label: "Email",
      href: "mailto:jiawenzhu@zju.edu.cn",
      icon: emailIcon,
    },
    {
      label: "GitHub",
      href: "https://github.com/andone-07",
      icon: githubIcon,
    },
    {
      label: "Google Scholar",
      icon: googleIcon,
    },
    {
      label: "X",
      icon: twitterIcon,
    },
    {
      label: "Bilibili",
      icon: bilibiliIcon,
    },
  ] as SocialLink[],
};

export const introduction = {
  textBeforeGroup:
    "Welcome to visit my homepage! Currently, I am a PhD student majoring in artificial intelligence at",
  group: {
    label: "ZJUIDG",
    href: "https://zjuidg.org/",
  },
  university: "Zhejiang University",
  supervisor: {
    label: "Prof. Di Weng",
    href: "https://dwe.ng/",
  },
  bachelorSchool: "Ocean University of China",
  researchGoal: "Time Series Analysis",
};

export const newsItems: NewsItem[] = [
  {
    date: "2026.12",
    content:
      "Our paper POEM: Phase-Aware SO(2) Feature Rotation for Time Series Forecasting Under Periodicity Drift has been accepted to AAAI 2027!",
    highlights: [
      "POEM: Phase-Aware SO(2) Feature Rotation for Time Series Forecasting Under Periodicity Drift",
      "AAAI 2027",
    ],
    links: [
      {
        label:
          "POEM: Phase-Aware SO(2) Feature Rotation for Time Series Forecasting Under Periodicity Drift",
        href: "https://arxiv.org/abs/2608.03630",
      },
    ],
  },
  {
    date: "2026.07",
    content:
      "Our papers SKILL-KD and MerchantBench are now available on arXiv.",
    highlights: ["SKILL-KD", "MerchantBench"],
    links: [
      { label: "SKILL-KD", href: "https://arxiv.org/abs/2607.28048" },
      { label: "MerchantBench", href: "https://arxiv.org/abs/2607.28956" },
    ],
  },
  {
    date: "2026.05",
    content:
      "Our paper Dynamic TMoE: A Drift-Aware Dynamic Mixture of Experts Framework for Non-Stationary Time Series Forecasting has been accepted to ICML 2026 as a poster!",
    highlights: [
      "ICML 2026",
      "Dynamic TMoE: A Drift-Aware Dynamic Mixture of Experts Framework for Non-Stationary Time Series Forecasting",
    ],
    links: [
      {
        label:
          "Dynamic TMoE: A Drift-Aware Dynamic Mixture of Experts Framework for Non-Stationary Time Series Forecasting",
        href: "https://openreview.net/forum?id=JabkBcaoa9",
      },
    ],
  },
  {
    date: "2025.09",
    content: "I started my PhD studies at ZJUIDG, Zhejiang University.",
    highlights: ["ZJUIDG", "Zhejiang University"],
  },
  {
    date: "2024.09",
    content: "I started my master's studies at ZJUIDG, Zhejiang University.",
    highlights: ["ZJUIDG", "Zhejiang University"],
  },
  {
    date: "2024.06",
    content:
      "I obtained my bachelor's degree in Computer Science from Ocean University of China.",
    highlights: ["Ocean University of China"],
  },
];

export const publications: Publication[] = [
  {
    title:
      "POEM: Phase-Aware SO(2) Feature Rotation for Time Series Forecasting Under Periodicity Drift",
    paperHref: "https://arxiv.org/abs/2608.03630",
    authors: [
      "Jiawen Zhu",
      "Shuhan Liu",
      "Shengxuan Li",
      "Qiming Shi",
      "Di Weng",
    ],
    highlightedAuthors: ["Jiawen Zhu"],
    correspondingAuthors: ["Di Weng"],
    venueTag: "AAAI'27",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2027",
    image: `${import.meta.env.BASE_URL}poem-800.webp`,
    imageWidth: 1600,
    imageHeight: 883,
    imageSrcset: `${import.meta.env.BASE_URL}poem-800.webp 800w, ${
      import.meta.env.BASE_URL
    }poem-1600.webp 1600w`,
    links: [
      {
        label: "Paper",
        icon: pdfIcon,
        href: "https://arxiv.org/abs/2608.03630",
      },
      {
        label: "Code",
        icon: githubIcon,
        href: "https://github.com/andone-07/POEM",
      },
    ],
  },
  {
    title: "SKILL-KD: Contrastive Skill Distillation for LLM Agents",
    paperHref: "https://arxiv.org/abs/2607.28048",
    authors: [
      "Qiming Shi",
      "Yibo Dou",
      "Jiawen Zhu",
      "Yulong Tao",
      "Linbo Jin",
      "Zhaolu Kang",
      "Yunfan Zhou",
      "Di Weng",
    ],
    highlightedAuthors: ["Jiawen Zhu"],
    correspondingAuthors: ["Di Weng"],
    venueTag: "arXiv",
    venue: "Preprint",
    year: "2026",
    image: `${import.meta.env.BASE_URL}skill-kd-800.webp`,
    imageWidth: 1600,
    imageHeight: 812,
    imageSrcset: `${import.meta.env.BASE_URL}skill-kd-800.webp 800w, ${
      import.meta.env.BASE_URL
    }skill-kd-1600.webp 1600w`,
    links: [
      {
        label: "Paper",
        icon: pdfIcon,
        href: "https://arxiv.org/abs/2607.28048",
      },
      {
        label: "Hugging Face",
        icon: huggingFaceIcon,
        href: "https://huggingface.co/papers/2607.28048",
      },
    ],
  },
  {
    title:
      "MerchantBench: Benchmarking LLM Agents for Long-Term Coherence in E-Commerce Operations",
    paperHref: "https://arxiv.org/abs/2607.28956",
    authors: [
      "Qiming Shi",
      "Yulong Tao",
      "Linbo Jin",
      "Zhaolu Kang",
      "Yibo Dou",
      "Jiawen Zhu",
      "Tianjun Pan",
      "Shaokang Fu",
      "Chengyu Wang",
      "Siyue Li",
      "Yaping Cheng",
      "Di Weng",
      "Chengfu Huo",
    ],
    highlightedAuthors: ["Jiawen Zhu"],
    correspondingAuthors: ["Linbo Jin", "Di Weng"],
    venueTag: "arXiv",
    venue: "Preprint",
    year: "2026",
    image: `${import.meta.env.BASE_URL}merchantbench.svg`,
    imageWidth: 1280,
    imageHeight: 720,
    links: [
      {
        label: "Paper",
        icon: pdfIcon,
        href: "https://arxiv.org/abs/2607.28956",
      },
      {
        label: "Code",
        icon: githubIcon,
        href: "https://github.com/KhanCold/merchantbench",
      },
      {
        label: "Hugging Face",
        icon: huggingFaceIcon,
        href: "https://huggingface.co/papers/2607.28956",
      },
    ],
  },
  {
    title:
      "Dynamic TMoE: A Drift-Aware Dynamic Mixture of Experts Framework for Non-Stationary Time Series Forecasting",
    paperHref: "https://openreview.net/forum?id=JabkBcaoa9",
    authors: ["Jiawen Zhu", "Shuhan Liu", "Di Weng", "Yingcai Wu"],
    highlightedAuthors: ["Jiawen Zhu"],
    correspondingAuthors: ["Di Weng"],
    venueTag: "ICML'26",
    venue: "Forty-Third International Conference on Machine Learning",
    year: "2026",
    image: `${import.meta.env.BASE_URL}dynamic-tmoe-800.webp`,
    imageWidth: 1600,
    imageHeight: 724,
    imageSrcset: `${import.meta.env.BASE_URL}dynamic-tmoe-800.webp 800w, ${
      import.meta.env.BASE_URL
    }dynamic-tmoe-1600.webp 1600w`,
    links: [
      {
        label: "Paper",
        icon: pdfIcon,
        href: "https://openreview.net/forum?id=JabkBcaoa9",
      },
      {
        label: "Code",
        icon: githubIcon,
        href: "https://github.com/andone-07/Dynamic-TMoE",
      },
    ],
  },
  {
    title: "RuleScope: Semantic-aware Authoring of Data Validation Rules.",
    paperHref:
      "https://www.researchgate.net/publication/405306489_RuleScope_Semantic-aware_Authoring_of_Data_Validation_Rules",
    authors: [
      "Zhongsu Luo",
      "Di Weng",
      "Jiawen Zhu",
      "Xinhuan Shu",
      "Shuhan Liu",
      "Xiwen Cai",
      "Ran Chen",
      "Kai Xiong",
      "Jiajun Zhu",
      "Yingcai Wu",
    ],
    highlightedAuthors: ["Jiawen Zhu"],
    correspondingAuthors: ["Di Weng"],
    venueTag: "TVCG",
    venue: "IEEE Transactions on Visualization and Computer Graphics",
    year: "2026",
    image: `${import.meta.env.BASE_URL}watchtower-800.webp`,
    imageWidth: 1600,
    imageHeight: 908,
    imageSrcset: `${import.meta.env.BASE_URL}watchtower-800.webp 800w, ${
      import.meta.env.BASE_URL
    }watchtower-1600.webp 1600w`,
    links: [
      {
        label: "Paper",
        icon: pdfIcon,
        href: "https://www.researchgate.net/publication/405306489_RuleScope_Semantic-aware_Authoring_of_Data_Validation_Rules",
      },
    ],
  },
];
