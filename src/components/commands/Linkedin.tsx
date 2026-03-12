import { useContext } from "react";
import _ from "lodash";
import { termContext } from "../Terminal";

const Linkedin: React.FC = () => {
  const { history, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentCommand = _.split(history[0], " ");

  /* ===== check current command makes redirect ===== */
  if (rerender && currentCommand[0] === "linkedin") {
    window.open("https://www.linkedin.com/in/muhammad-faahem/", "_blank");
  }

  return <span></span>;
};

export default Linkedin;
