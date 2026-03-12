import {
  Cmd,
  HeroContainer,
  Link,
  PreImg,
  PreName,
  PreNameMobile,
  PreWrapper,
  Seperator,
} from "../styles/Welcome.styled";

const Welcome: React.FC = () => {
  return (
    <HeroContainer data-testid="welcome">
      <div className="info-section">
        <PreName>
          {`        
    __  ___      __                                __   ______      __    _         
   /  |/  /_  __/ /_  ____ _____ ___  ____ ___  __/ /  / ____/___ _/ /_  (_)___ ___ 
  / /|_/ / / / / __ \\/ __ \`/ __ \`__ \\/ __ \`/ / / / /  / /_  / __ \`/ __ \\/ / __ \`__ \\
 / /  / / /_/ / / / / /_/ / / / / / / /_/ / /_/ / /  / __/ / /_/ / / / / / / / / / /
/_/  /_/\\__,_/_/ /_/\\__,_/_/ /_/ /_/\\__,_/\\__,_/_/  /_/    \\__,_/_/ /_/_/_/ /_/ /_/ 
          `}
        </PreName>
        <PreWrapper>
          <PreNameMobile>
            {`
    __  ___      __                              __
   /  |/  /_  __/ /_  ____ _____ ___  ____ ___  __/ /
  / /|_/ / / / / __ \\/ __ \`/ __ \`__ \\/ __ \`/ / / / / 
 / /  / / /_/ / / / / /_/ / / / / / / /_/ / /_/ / /  
/_/  /_/\\__,_/_/ /_/\\__,_/_/ /_/ /_/\\__,_/\\__,_/_/   
    ______      __    _         
   / ____/___ _/ /_  (_)___ ___ 
  / /_  / __ \`/ __ \\/ / __ \`__ \\
 / __/ / /_/ / / / / / / / / / /
/_/    \\__,_/_/ /_/_/_/ /_/ /_/ 
 
          `}
          </PreNameMobile>
        </PreWrapper>
        <div>Welcome to my terminal portfolio. (Version 1.0.0)</div>
        <Seperator>----</Seperator>
        <div>Full Stack Software Engineer | 4+ Years Experience</div>
        <Seperator>----</Seperator>
        <div>
          For a list of available commands, type `<Cmd>help</Cmd>`.
        </div>
      </div>
      <div className="illu-section">
        <PreImg>
          {`
                       ,##,,eew,
                     ,##############C
                  a###############@##
                 7####^\`^"7W7^"@####
                 @#@b\`         ^@#@^
                  ##^,,,,   ,,,,^#^
                 ,,@######"#######=
                  .''555"\` '5555b|
                  T"@  ,,,^,mg,@,*
                     %p||\`~~'.#\`
                      ^Wp  ,#T
                     :b''@@b^}
                  ,^     \` 'b 3-
              .<\` 'p   ^v   #   b   *.
            {      }   #"GpGb   [
            C      3 * @#######Nl      \`
           '            ^@##b     ($    !
         `}
        </PreImg>
      </div>
    </HeroContainer>
  );
};

export default Welcome;
