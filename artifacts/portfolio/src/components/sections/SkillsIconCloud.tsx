import { FaAws, FaDatabase, FaMicrosoft } from "react-icons/fa6";
import {
  SiAngular,
  SiApachekafka,
  SiDocker,
  SiDotnet,
  SiGithubactions,
  SiGraphql,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiReacthookform,
  SiRedux,
  SiSharp,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { IconCloud } from "@/components/ui/icon-cloud";

const TECH_CLOUD_ICONS = [
  <SiDotnet key="dotnet" size={64} color="#a78bfa" />,
  <SiSharp key="csharp" size={64} color="#c4b5fd" />,
  <SiReact key="react" size={64} color="#38bdf8" />,
  <SiTypescript key="ts" size={64} color="#60a5fa" />,
  <SiJavascript key="js" size={64} color="#facc15" />,
  <SiNextdotjs key="next" size={64} color="#f8fafc" />,
  <SiAngular key="angular" size={64} color="#f87171" />,
  <SiRedux key="redux" size={64} color="#a78bfa" />,
  <SiTailwindcss key="tw" size={64} color="#2dd4bf" />,
  <SiReacthookform key="rhf" size={64} color="#f472b6" />,
  <SiPostgresql key="pg" size={64} color="#60a5fa" />,
  <SiMongodb key="mongo" size={64} color="#34d399" />,
  <FaDatabase key="sql" size={58} color="#c4b5fd" />,
  <SiApachekafka key="kafka" size={64} color="#e2e8f0" />,
  <SiGraphql key="graphql" size={64} color="#f472b6" />,
  <SiDocker key="docker" size={64} color="#38bdf8" />,
  <SiKubernetes key="k8s" size={64} color="#60a5fa" />,
  <SiJenkins key="jenkins" size={64} color="#fb7185" />,
  <SiGithubactions key="gha" size={64} color="#38bdf8" />,
  <FaAws key="aws" size={60} color="#fbbf24" />,
  <FaMicrosoft key="azure" size={58} color="#38bdf8" />,
];

export default function SkillsIconCloud() {
  return (
    <IconCloud icons={TECH_CLOUD_ICONS} className="w-full max-w-[340px]" />
  );
}
