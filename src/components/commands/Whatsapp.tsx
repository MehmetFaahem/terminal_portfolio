import { useContext } from "react";
import _ from "lodash";
import { termContext } from "../Terminal";

const Whatsapp: React.FC = () => {
  const { history, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentCommand = _.split(history[0], " ");

  /* ===== check current command makes redirect ===== */
  if (rerender && currentCommand[0] === "whatsapp") {
    window.open("https://wa.me/8801721239738", "_blank");
  }

  return <span></span>;
};

export default Whatsapp;
