import {
  siC,
  siCss,
  siDocker,
  siExpress,
  siHtml5,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
  siRedis,
  siTypescript,
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
};

// No dedicated SQL mark exists in the installed icon set, so this uses a
// neutral database glyph. Every other key uses its existing technology icon.
const SQL_ICON: SkillIcon = {
  title: "SQL",
  slug: "sql",
  path: "M12 2C7.58 2 4 3.34 4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5c0-1.66-3.58-3-8-3zm0 2c3.87 0 6 1.05 6 1s-2.13 1-6 1-6-1.05-6-1 2.13-1 6-1zm6 3.28V10c0 .55-2.13 1-6 1s-6-.45-6-1V7.28c1.64.46 3.8.72 6 .72s4.36-.26 6-.72zM6 12.28V14c0 .55 2.13 1 6 1s6-.45 6-1v-1.72c-1.64.46-3.8.72-6 .72s-4.36-.26-6-.72zM6 16.28V19c0 .55 2.13 1 6 1s6-.45 6-1v-2.72c-1.64.46-3.8.72-6 .72s-4.36-.26-6-.72z",
  hex: "94A3B8",
};

// 3×5 grid — consumed by the 3D keyboard (one icon per keycap) and, on mobile,
// by the flat list below for the static skills grid that replaces the
// hover-driven keyboard interaction. Taglines live in the i18n dictionary
// under `keyboard.taglines.<slug>`.
export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [
    { ...siHtml5, title: "HTML5", slug: "html5" },
    { ...siCss, title: "CSS3", slug: "css3" },
    { ...siJavascript, title: "JavaScript", slug: "javascript" },
    { ...siTypescript, title: "TypeScript", slug: "typescript" },
    { ...siReact, title: "React.js", slug: "react" },
  ],
  [
    { ...siPython, title: "Python", slug: "python" },
    { ...siOpenjdk, title: "Java", slug: "java" },
    { ...siC, title: "Embedded C", slug: "c" },
    { ...siNextdotjs, title: "Next.js", slug: "nextdotjs" },
    { ...siRedis, title: "Redis", slug: "redis" },
  ],
  [
    { ...siNodedotjs, title: "Node.js", slug: "nodedotjs" },
    { ...siExpress, title: "Express.js", slug: "express" },
    { ...siMongodb, title: "MongoDB", slug: "mongodb" },
    { ...siDocker, title: "Docker", slug: "docker" },
    SQL_ICON,
  ],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();
