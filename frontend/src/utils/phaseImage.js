import menstrual from "../assets/menstrual.png";
import follicular from "../assets/follicular.png";
import ovulation from "../assets/ovulation.png";
import luteal from "../assets/luteal.png";

export function getPhaseImage(phase) {
  switch (phase?.toLowerCase()) {
    case "menstrual":
      return menstrual;
    case "follicular":
      return follicular;
    case "ovulation":
      return ovulation;
    case "luteal":
      return luteal;
    default:
      return follicular;
  }
}
