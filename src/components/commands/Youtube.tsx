import { useContext } from "react";
import _ from "lodash";
import { termContext } from "../Terminal";

const Youtube: React.FC = () => {
  const { history, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentCommand = _.split(history[0], " ");

  /* ===== check current command makes redirect ===== */
  if (rerender && currentCommand[0] === "youtube") {
    window.open("https://www.youtube.com/@justcodethat", "_blank");
  }

  return <span></span>;
};

export default Youtube;
