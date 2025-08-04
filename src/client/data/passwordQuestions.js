// Password security quiz questions data
export const getPasswordQuestions = (t) => {
    return [
        {
            question: t("password.quizQestion1"),
            options: [
                { id: t("quizId1"), text: t("password.quizOptionA1") },
                { id: t("quizId2"), text: t("password.quizOptionB1") },
                { id: t("quizId3"), text: t("password.quizOptionC1") }
            ],
            correct: t("malware.quizCorrect1")
        },
        {
            question: t("malware.quizQestion2"),
            options: [
                { id: t("quizId1"), text: t("password.quizOptionA2") },
                { id: t("quizId2"), text: t("password.quizOptionB2") },
                { id: t("quizId3"), text: t("password.quizOptionC2") }
            ],
            correct: t("malware.quizCorrect2")
        }
    ];
};