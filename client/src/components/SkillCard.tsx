import {
  SiAmazonwebservices,
  SiArduino,
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiDocker,
  SiEspressif,
  SiExpress,
  SiFlask,
  SiGit,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPlatformio,
  SiPostgresql,
  SiPython,
  SiReact,
  SiStmicroelectronics,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { IconType } from "react-icons";

interface SkillCardProps {
  name: string;
  icon: string;
}

// Import icons by name: a wildcard import ships the whole icon set (about 5 MB).
const iconMap: Record<string, IconType> = {
  SiAmazonwebservices,
  SiArduino,
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiDocker,
  SiEspressif,
  SiExpress,
  SiFlask,
  SiGit,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPlatformio,
  SiPostgresql,
  SiPython,
  SiReact,
  SiStmicroelectronics,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
  DiJava,
};

export default function SkillCard({ name, icon }: SkillCardProps) {
  const Icon = iconMap[icon];

  return (
    <div
      className="group flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-accent/50 transition-all duration-200 cursor-default"
      data-testid={`card-skill-${name.toLowerCase()}`}
    >
      {Icon && (
        <Icon aria-hidden="true" className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors duration-200 flex-shrink-0" />
      )}
      <span className="text-sm font-medium text-foreground truncate">{name}</span>
    </div>
  );
}
