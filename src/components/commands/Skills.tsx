import { EduIntro, EduList } from "../styles/Education.styled";
import { Wrapper } from "../styles/Output.styled";

const Skills: React.FC = () => {
  return (
    <Wrapper data-testid="skills">
      <EduIntro>Here are my technical skills!</EduIntro>
      {skills.map(({ title, desc }) => (
        <EduList key={title}>
          <div className="title">{title}</div>
          <div className="desc">{desc}</div>
        </EduList>
      ))}
    </Wrapper>
  );
};

const skills = [
  {
    title: "Languages",
    desc: "JavaScript, TypeScript, Python",
  },
  {
    title: "Frameworks & Libraries",
    desc: "React.js, Next.js, Node.js, Nest.js, TailwindCSS, Ant Design",
  },
  {
    title: "Databases",
    desc: "MongoDB, Prisma",
  },
  {
    title: "Tools & Platforms",
    desc: "Git, Postman, Jira, ClickUp, Trello, VS Code, Cursor, Trae, Windsurf, CI/CD Pipelines",
  },
  {
    title: "APIs & Services",
    desc: "RESTful APIs, OpenAI API, Cloudflare",
  },
];

export default Skills;
