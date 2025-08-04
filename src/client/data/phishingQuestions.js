export const getPhishingQuizQuestions = (t) => {
  return [
    {
      question: t("phishing.quizQestion1"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA1") },
        { id: t("quizId2"), text: t("phishing.quizOptionB1") },
        { id: t("quizId3"), text: t("phishing.quizOptionC1") }
      ],
      correct: t("phishing.quizCorrect1")
    },
    {
      question: t("phishing.quizQestion2"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA2") },
        { id: t("quizId2"), text: t("phishing.quizOptionB2") },
        { id: t("quizId1"), text: t("phishing.quizOptionC3") }
      ],
      correct:  t("phishing.quizCorrect2")
    },
    {
      question: t("phishing.quizQestion3"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA3") },
        { id: t("quizId2"), text: t("phishing.quizOptionB3") },
        { id: t("quizId3"), text: t("phishing.quizOptionC3") }
      ],
      correct:  t("phishing.quizCorrect3")
    },
    {
      question: t("phishing.quizQestion4"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA4") },
        { id: t("quizId2"), text: t("phishing.quizOptionB4") },
        { id: t("quizId1"), text: t("phishing.quizOptionC4") }
      ],
      correct:  t("phishing.quizCorrect4")
    },
    {
      question: t("phishing.quizQestion5"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA5") },
        { id: t("quizId2"), text: t("phishing.quizOptionB5") },
        { id: t("quizId3"), text: t("phishing.quizOptionC5") }
      ],
      correct:  t("phishing.quizCorrect5")
    },
    {
      question: t("phishing.quizQestion6"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA6") },
        { id: t("quizId2"), text: t("phishing.quizOptionB6") },
        { id: t("quizId3"), text: t("phishing.quizOptionC6") }
      ],
      correct:  t("phishing.quizCorrect6")
    },
    {
      question: t("phishing.quizQestion7"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA7") },
        { id: t("quizId2"), text: t("phishing.quizOptionB7") },
        { id: t("quizId3"), text: t("phishing.quizOptionB7") }
      ],
      correct: t("phishing.quizCorrect7")
    },
    {
      question: t("phishing.quizQestion8"),
      options: [
        { id: t("quizId1"), text: t("phishing.quizOptionA8") },
        { id: t("quizId2"), text: t("phishing.quizOptionB8") },
        { id: t("quizId3"), text: t("phishing.quizOptionC8") }
      ],
      correct:  t("phishing.quizCorrect8")
    }
  ];
};
