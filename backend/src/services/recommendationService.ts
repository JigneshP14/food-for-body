import { db } from "../store";

export const getRecommendationsForUser = (userId: string) => {
  const user = db.users.find((item) => item.id === userId);
  const metrics = db.metrics.filter((item) => item.userId === userId).slice(-5);

  const latestWeight = metrics[metrics.length - 1]?.weightKg;
  const dietPlan = user?.preferences?.vegetarian
    ? "Sattvic vegetarian meal plan with seasonal produce"
    : "Balanced Indian meal plan with mindful portions";

  return {
    diet: dietPlan,
    exercise: latestWeight && latestWeight > 80
      ? "Begin with daily Yoga + brisk walking 30 mins"
      : "Pranayama + strength sessions 3x weekly",
    content: ["Ayurveda basics for modern routines", "Mindful living and sleep hygiene"]
  };
};
