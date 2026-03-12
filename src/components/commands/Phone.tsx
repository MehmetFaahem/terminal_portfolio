import { useContext } from "react";
import _ from "lodash";
import { Wrapper } from "../styles/Output.styled";
import { termContext } from "../Terminal";

const Phone: React.FC = () => {
  const { history, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentCommand = _.split(history[0], " ");

  if (rerender && currentCommand[0] === "phone" && currentCommand.length <= 1) {
    window.open("tel:+8801721239738", "_self");
  }

  return (
    <Wrapper>
      <span>+880 1721 239738</span>
    </Wrapper>
  );
};

export default Phone;
