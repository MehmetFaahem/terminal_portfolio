import {
  AboutWrapper,
  HighlightAlt,
  HighlightSpan,
} from "../styles/About.styled";

const About: React.FC = () => {
  return (
    <AboutWrapper data-testid="about">
      <p>
        Hi, my name is <HighlightSpan>Muhammad Fahim</HighlightSpan>!
      </p>
      <p>
        I'm <HighlightAlt>a Full Stack Software Engineer</HighlightAlt> based in
        Dhaka, Bangladesh.
      </p>
      <p>
        With 4+ years of experience, I specialize in designing and developing{" "}
        <br />
        high-performance web applications using Next.js, React.js, and modern
        technologies.
      </p>
    </AboutWrapper>
  );
};

export default About;
