import { EduIntro, EduList } from "../styles/Education.styled";
import { Wrapper } from "../styles/Output.styled";

const Experience: React.FC = () => {
  return (
    <Wrapper data-testid="experience">
      <EduIntro>Here is my professional experience!</EduIntro>
      {experiences.map(({ title, desc }) => (
        <EduList key={title}>
          <div className="title">{title}</div>
          <div className="desc">{desc}</div>
        </EduList>
      ))}
    </Wrapper>
  );
};

const experiences = [
  {
    title: "Software Engineer",
    desc: "Slap – Thailand (Remote) | Jan 2025 – Present",
  },
  {
    title: "Frontend Software Engineer",
    desc: "Kreatech – Dhaka, Bangladesh (Hybrid) | Apr 2024 – Nov 2024",
  },
  {
    title: "Full Stack Engineer",
    desc: "Softex Solution – Manhattan, Kansas, USA (Remote) | Jan 2023 – Mar 2024",
  },
  {
    title: "Full Stack Engineer",
    desc: "Freelance Marketplaces | Jan 2021 – Dec 2022",
  },
];

export default Experience;
