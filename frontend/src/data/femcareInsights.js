export function getInsight(persona) {
  switch (persona) {
    case "asha":
      return "Your cycle appears regular and steady. Maintaining gentle routines and balanced meals supports your rhythm.";
    case "priya":
      return "We notice mild delays likely linked to stress. Rest, nourishment, and consistent sleep may help.";
    case "riya":
      return "Your cycle shows irregular patterns. Gentle care, warmth, and patience are especially important now.";
    default:
      return "Your body communicates in subtle ways. We’re here to support you.";
  }
}
