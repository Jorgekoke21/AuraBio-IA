import type { AssessmentAnswer, AssessmentProfile, HealthGoal } from "../types";

const selectableGoals: HealthGoal[] = ["bajar_grasa", "ganar_musculo", "energia", "sueno", "longevidad", "bienestar", "fitness", "digestion", "estres"];

function findAnswer(answers: AssessmentAnswer[], key: string) {
  return answers.find((answer) => answer.questionKey === key)?.answerValue;
}

export function createAssessmentProfile(answers: AssessmentAnswer[]): AssessmentProfile {
  const age = Number(findAnswer(answers, "age"));
  const mainGoal = findAnswer(answers, "main_goal");

  return {
    age: Number.isFinite(age) && age > 0 ? age : undefined,
    sex: findAnswer(answers, "sex"),
    mainGoal: selectableGoals.includes(mainGoal as HealthGoal) ? (mainGoal as HealthGoal) : undefined,
    answers,
  };
}
