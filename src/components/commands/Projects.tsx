import { useContext, useEffect } from "react";
import { getCurrentCmdArry } from "../../utils/funcs";
import {
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { termContext } from "../Terminal";
import { UsageDiv } from "../styles/Output.styled";

const Projects: React.FC = () => {
  const { arg, history, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentCommand = getCurrentCmdArry(history);

  /* ===== check current command is redirect ===== */
  useEffect(() => {
    if (
      rerender &&
      currentCommand[0] === "projects" &&
      currentCommand.length > 1 &&
      currentCommand.length < 4
    ) {
      const action = currentCommand[1]?.toLowerCase();
      const projectId = parseInt(currentCommand[2]);

      if ((action === "live" || action === "github") && !isNaN(projectId)) {
        projects.forEach(project => {
          if (project.id === projectId) {
            if (action === "live") {
              // Try to open live, fallback to github if not available
              if (project.liveUrl) {
                window.open(project.liveUrl, "_blank");
              } else if (project.githubUrl) {
                window.open(project.githubUrl, "_blank");
              }
            } else if (action === "github") {
              // Try to open github, fallback to live if not available
              if (project.githubUrl) {
                window.open(project.githubUrl, "_blank");
              } else if (project.liveUrl) {
                window.open(project.liveUrl, "_blank");
              }
            }
          }
        });
      }
    }
  }, [arg, rerender, currentCommand]);

  /* ===== check arg is valid ===== */
  const checkArg = () => {
    const validProjectIds = ["1", "2", "3", "4", "5"];
    const validActions = ["live", "github"];

    if (arg.length === 0) return null;

    if (
      arg.length === 2 &&
      validActions.includes(arg[0]?.toLowerCase()) &&
      validProjectIds.includes(arg[1])
    ) {
      return null;
    }

    return (
      <UsageDiv data-testid="projects-invalid-arg">
        Usage: projects [live|github] &#60;project-no&#62; <br />
        eg: projects live 2 <br />
        eg: projects github 3
      </UsageDiv>
    );
  };

  return arg.length > 0 ? (
    checkArg()
  ) : (
    <div data-testid="projects">
      <ProjectsIntro>
        "Talk is cheap. Show me the code"? I got you. <br />
        Here are some of my featured projects
      </ProjectsIntro>
      {projects.map(({ id, title, desc, liveUrl, githubUrl }) => (
        <ProjectContainer key={id}>
          <ProjectTitle>
            {`${id}. ${title}`}
            {liveUrl && " [Live]"}
            {githubUrl && " [GitHub]"}
          </ProjectTitle>
          <ProjectDesc>{desc}</ProjectDesc>
        </ProjectContainer>
      ))}
      <UsageDiv style={{ marginTop: "1rem" }}>
        Usage: projects [live|github] &#60;project-no&#62; <br />
        eg: projects live 2 - Open live demo <br />
        eg: projects github 3 - Open GitHub repo
      </UsageDiv>
    </div>
  );
};

const projects = [
  {
    id: 1,
    title: "NeuroSync (Lightweight RAG System)",
    desc: "A Next.js RAG platform featuring PDF ingestion, hybrid memory storage, and multi-model AI orchestration for contextual document querying.",
    liveUrl: "https://neuro-sync-theta.vercel.app/",
    githubUrl: null,
  },
  {
    id: 2,
    title: "AI Content Generator Tool",
    desc: "AI-driven text and image generation platform using Next.js, TailwindCSS, Prisma, Cloudflare, and OpenAI API.",
    liveUrl: "https://genooai.vercel.app/",
    githubUrl: "https://github.com/MehmetFaahem/Genwri",
  },
  {
    id: 3,
    title: "Real-time Ride Sharing Platform (Sohojatra)",
    desc: "Modern location-based sharing platform with React, TypeScript, and Vite, incorporating real-time features and interactive map functionality.",
    liveUrl: "https://www.sohojatra.com/",
    githubUrl: "https://github.com/MehmetFaahem/coshare",
  },
  {
    id: 4,
    title: "Advanced Admin Panel",
    desc: "Comprehensive admin dashboard enabling seamless data management and improved administrative workflows.",
    liveUrl: "https://bilashi.vercel.app/admin/dashboard",
    githubUrl: "https://github.com/MehmetFaahem/bilash",
  },
  {
    id: 5,
    title: "E-Commerce Backend",
    desc: "Scalable e-commerce backend with Nest.js and MongoDB, supporting seamless order processing.",
    liveUrl: null,
    githubUrl: "https://github.com/MehmetFaahem/medi-backend",
  },
];

export default Projects;
