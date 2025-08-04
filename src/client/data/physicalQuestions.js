export const getPhysicalQuizQuestions = (t) => {
  return [
    {
      question: t("physical.quizQestion1"),
      options: [
        { id: t("quizId1"), text: t("physical.quizOptionA1") },
        { id: t("quizId2"), text: t("physical.quizOptionB1") },
        { id: t("quizId3"), text: t("physical.quizOptionC1") }
      ],
      correct: t("physical.quizCorrect1")
    },
    {
      question: t("physical.quizQestion2"),
      options: [
        { id: t("quizId1"), text: t("physical.quizOptionA2") },
        { id: t("quizId2"), text: t("physical.quizOptionB2") },
        { id: t("quizId3"), text: t("physical.quizOptionC2") }
      ],
      correct: t("physical.quizCorrect2")
    },
    {
      question: t("physical.quizQestion3"),
      options: [
        { id: t("quizId1"), text: t("physical.quizOptionA3") },
        { id: t("quizId2"), text: t("physical.quizOptionB3") },
        { id: t("quizId3"), text: t("physical.quizOptionC3") }
      ],
      correct: t("physical.quizCorrect3")
    },
    {
      question: t("physical.quizQestion4"),
      options: [
        { id: t("quizId1"), text: t("physical.quizOptionA4") },
        { id: t("quizId2"), text: t("physical.quizOptionB4") },
        { id: t("quizId3"), text: t("physical.quizOptionC4") }
      ],
      correct: t("physical.quizCorrect4")
    }
  ];
};