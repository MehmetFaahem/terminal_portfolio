import { User, WebsiteName, Wrapper } from "./styles/TerminalInfo.styled";

const TermInfo = () => {
  return (
    <Wrapper>
      <User>visitor</User>@<WebsiteName>fahim.dev</WebsiteName>:~$
    </Wrapper>
  );
};

export default TermInfo;
