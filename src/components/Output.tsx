import About from "./commands/About";
import Clear from "./commands/Clear";
import Echo from "./commands/Echo";
import Education from "./commands/Education";
import Email from "./commands/Email";
import Experience from "./commands/Experience";
import GeneralOutput from "./commands/GeneralOutput";
import Github from "./commands/Github";
import Help from "./commands/Help";
import Welcome from "./commands/Welcome";
import History from "./commands/History";
import Linkedin from "./commands/Linkedin";
import Phone from "./commands/Phone";
import Projects from "./commands/Projects";
import Skills from "./commands/Skills";
import Socials from "./commands/Socials";
import Themes from "./commands/Themes";
import Whatsapp from "./commands/Whatsapp";
import Youtube from "./commands/Youtube";
import { OutputContainer, UsageDiv } from "./styles/Output.styled";
import { termContext } from "./Terminal";
import { useContext } from "react";

type Props = {
  index: number;
  cmd: string;
};

const Output: React.FC<Props> = ({ index, cmd }) => {
  const { arg } = useContext(termContext);

  const specialCmds = ["projects", "socials", "themes", "echo"];

  // return 'Usage: <cmd>' if command arg is not valid
  // eg: about tt
  if (!specialCmds.includes(cmd) && arg.length > 0)
    return <UsageDiv data-testid="usage-output">Usage: {cmd}</UsageDiv>;

  return (
    <OutputContainer data-testid={index === 0 ? "latest-output" : null}>
      {
        {
          about: <About />,
          clear: <Clear />,
          echo: <Echo />,
          education: <Education />,
          email: <Email />,
          experience: <Experience />,
          github: <Github />,
          help: <Help />,
          history: <History />,
          linkedin: <Linkedin />,
          phone: <Phone />,
          projects: <Projects />,
          pwd: <GeneralOutput>/home/fahim</GeneralOutput>,
          skills: <Skills />,
          socials: <Socials />,
          themes: <Themes />,
          welcome: <Welcome />,
          whatsapp: <Whatsapp />,
          whoami: <GeneralOutput>visitor</GeneralOutput>,
          youtube: <Youtube />,
        }[cmd]
      }
    </OutputContainer>
  );
};

export default Output;
