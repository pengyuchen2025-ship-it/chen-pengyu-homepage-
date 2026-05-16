export type ImageCategory =
  | "deepseek"
  | "project"
  | "offline"
  | "community"
  | "contest"
  | "ai-art"
  | "archive";

export type JourneyImage = {
  id: string;
  src: string;
  title: string;
  category: ImageCategory;
  section:
    | "deepseek"
    | "projects"
    | "offline"
    | "forest"
    | "contest"
    | "archive";
  description: string;
  aspect?: "wide" | "tall" | "square";
  orientation?: "portrait" | "landscape" | "square";
  position?: "left" | "center" | "right";
  rotate?: number;
  objectPosition?: string;
  featured?: boolean;
};

export const images: JourneyImage[] = [
  {
    id: "deepseek-home",
    src: "/images/deepseek-home.png",
    title: "DeepSeek 入口",
    category: "deepseek",
    section: "deepseek",
    description: "最早打开的那扇门：提问、解释、陪伴和学习计划。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center center",
    featured: true
  },
  {
    id: "oscar-recommend",
    src: "/images/project-oscar-recommend.png",
    title: "AI 奥斯卡观影推荐系统",
    category: "project",
    section: "projects",
    description: "把奥斯卡电影数据和 AI 推荐逻辑结合，做成可浏览的观影页面。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center center",
    featured: true
  },
  {
    id: "oscar-awards",
    src: "/images/project-oscar-awards.png",
    title: "奥斯卡历届获奖榜单",
    category: "project",
    section: "projects",
    description: "一次关于电影资料、数据导航和视觉风格的网页实验。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center center"
  },
  {
    id: "april-fools",
    src: "/images/project-april-fools.png",
    title: "愚人节整蛊小程序",
    category: "project",
    section: "projects",
    description: "从节日脑洞开始，把一个玩笑做成可点击、可体验的小产品。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center top"
  },
  {
    id: "personal-site",
    src: "/images/project-personal-site.png",
    title: "自我介绍网站",
    category: "project",
    section: "projects",
    description: "用网页重新组织自我介绍，把个人经历变成可访问的界面。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center top",
    featured: true
  },
  {
    id: "offline-stage",
    src: "/images/offline-event-stage.jpg",
    title: "第一次 AI 线下活动",
    category: "offline",
    section: "offline",
    description: "现场看到更年轻的创作者把 AI 用在真实产品里。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center 62%",
    featured: true
  },
  {
    id: "offline-screen",
    src: "/images/offline-event-screen.jpg",
    title: "现场分享：只调模型 vs 全栈开发",
    category: "offline",
    section: "offline",
    description: "关于表达、产品和开发门槛降低的一次现场记忆。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center 72%",
    rotate: 0
  },
  {
    id: "ai-art-vogue",
    src: "/images/ai-art-vogue.jpg",
    title: "AI 生图作品 01",
    category: "ai-art",
    section: "contest",
    description: "杂志封面感的人像实验，来自 AI 生图阶段的视觉记录。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  },
  {
    id: "ai-art-shadow",
    src: "/images/ai-art-shadow.jpg",
    title: "AI 生图作品 02",
    category: "ai-art",
    section: "contest",
    description: "黑白光影与分层构图，像一次关于身份的视觉练习。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  },
  {
    id: "ai-art-blue-poster",
    src: "/images/ai-art-blue-poster.png",
    title: "AI 生图作品 03",
    category: "ai-art",
    section: "contest",
    description: "蓝色电影海报质感，冷调、强光影、未来感。",
    aspect: "square",
    orientation: "square",
    objectPosition: "center center",
    featured: true
  },
  {
    id: "ai-art-street-poster",
    src: "/images/ai-art-street-poster.jpg",
    title: "AI 生图作品 04",
    category: "ai-art",
    section: "contest",
    description: "街头海报式视觉，复古纸张与城市人物气质。",
    aspect: "wide",
    orientation: "landscape",
    objectPosition: "center center"
  },
  {
    id: "ai-art-night-portrait",
    src: "/images/ai-art-night-portrait.png",
    title: "AI 生图作品 05",
    category: "ai-art",
    section: "contest",
    description: "夜色电影人像，带有霓虹反射和纪录片氛围。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  },
  {
    id: "ai-art-coat-portrait",
    src: "/images/ai-art-coat-portrait.png",
    title: "AI 生图作品 06",
    category: "ai-art",
    section: "contest",
    description: "暖色人像创作，像一帧来自虚构电影的剧照。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  },
  {
    id: "ai-art-red-receipt",
    src: "/images/ai-art-red-receipt.png",
    title: "AI 生图作品 07",
    category: "ai-art",
    section: "contest",
    description: "红色概念人像，用收据、遮挡和情绪制造叙事感。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  },
  {
    id: "ai-art-quiet-heat",
    src: "/images/ai-art-quiet-heat.png",
    title: "AI 生图作品 08",
    category: "ai-art",
    section: "contest",
    description: "平面设计感的海报实验，黑白与橙色构成强对比。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  },
  {
    id: "ai-art-yellow-cover",
    src: "/images/ai-art-yellow-cover.png",
    title: "AI 生图作品 09",
    category: "ai-art",
    section: "contest",
    description: "黄黑封面实验，强调出版物质感和人物轮廓。",
    aspect: "tall",
    orientation: "portrait",
    objectPosition: "center center"
  }
];

export const getImagesBySection = (section: JourneyImage["section"]) =>
  images.filter((image) => image.section === section);
