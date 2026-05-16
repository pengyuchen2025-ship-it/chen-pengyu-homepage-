import { images } from "./images";

const byId = (id: string) => images.find((image) => image.id === id)!;

export const projects = [
  {
    image: byId("oscar-recommend"),
    title: "AI 奥斯卡影片推荐",
    idea: "我想做一个能帮人发现奥斯卡电影的推荐页面。",
    collaboration: "让 AI 帮我设计结构、文案和交互，再反复调整视觉层次。",
    result: "一个可以打开、可以浏览、可以继续完善的小作品。"
  },
  {
    image: byId("oscar-awards"),
    title: "奥斯卡网站",
    idea: "把电影奖项资料从零散信息变成清晰入口。",
    collaboration: "让 AI 帮我拆数据维度、页面分区和导航方式。",
    result: "一个有主题、有情绪、有数据骨架的电影网页。"
  },
  {
    image: byId("april-fools"),
    title: "愚人节小程序",
    idea: "把节日脑洞变成一个可玩的互动页面。",
    collaboration: "让 AI 帮我拆功能、写代码、改样式。",
    result: "一个从玩笑开始的小产品。"
  },
  {
    image: byId("personal-site"),
    title: "自我介绍网站",
    idea: "我想把自我介绍做得不只是文字，而是一个可以进入的空间。",
    collaboration: "和 AI 一起重排内容、选择视觉语气、迭代页面结构。",
    result: "一张关于自己的可访问名片。"
  }
];
