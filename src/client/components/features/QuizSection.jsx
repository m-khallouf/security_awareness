import { createSignal, onMount } from 'solid-js';
import { useUser } from '../../context/UserProvider';
import { BadgeDialog } from '../ui';
import { apiService } from '../../services/apiService';

export default function QuizSection(props) {
  const { user } = useUser();
  
  const {
    questionSectionTitle,
    questions,
    answers,
    setAnswers,
    submitted,
    setSubmitted,
    score,
    setScore
  } = props;

  const [previousBestScore, setPreviousBestScore] = createSignal(null);
  const [isLoadingScore, setIsLoadingScore] = createSignal(false);
  const [hasBeenTaken, setHasBeenTaken] = createSignal(false);
  const [submitError, setSubmitError] = createSignal(null);
  const [isSubmitting, setIsSubmitting] = createSignal(false);
  const [showBadgeDialog, setShowBadgeDialog] = createSignal(false);
  const [earnedBadge, setEarnedBadge] = createSignal(null);

  const [isMobile, setIsMobile] = createSignal(false);

  const checkMobileSize = () => {
    setIsMobile(window.innerWidth < 768); // md breakpoint
  };

  const handleAnswerChange = (qIndex, optionId) => {
    // Only allow answer changes if quiz hasn't been submitted and hasn't been taken before
    if (!submitted() && !hasBeenTaken()) {
      setAnswers((prev) => ({ ...prev, [qIndex]: optionId }));
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting()) return; // Prevent double submission
    
    setIsSubmitting(true);
    setSubmitError(null);
    
    let total = 0;
    questions.forEach((q, idx) => {
      if (answers()[idx] === q.correct) total++;
    });
    setScore(total);
    setSubmitted(true);

    // Save score to database if user is logged in
    if (user()) {
      try {
        const data = await apiService.saveQuizScore(
          questionSectionTitle,
          total,
          questions.length,
          answers()
        );
        console.log('Quiz score saved successfully:', data);
        setHasBeenTaken(true);
        
        // Check for badge award
        await checkForBadgeAward(total, questions.length);
        
      } catch (error) {
        console.error('Error saving quiz score:', error);
        setSubmitError(error.message);
      }
    }
    
    setIsSubmitting(false);
  };

  const checkForBadgeAward = async (score, totalQuestions) => {
    try {
      console.log(`Checking for badge award: ${questionSectionTitle}, score: ${score}/${totalQuestions}`);
      
      const data = await apiService.checkBadgeAward(
        questionSectionTitle,
        score,
        totalQuestions
      );

      console.log('Badge check response:', data);
      
      if (data.badgeAwarded && data.badge) {
        console.log('Badge awarded:', data.badge);
        setEarnedBadge(data.badge);
        setShowBadgeDialog(true);
      } else {
        console.log('No badge awarded');
      }
    } catch (error) {
      console.error('Error checking for badge award:', error);
    }
  };

  // Load previous best score when component mounts
  onMount(async () => {
    if (user()) {
      setIsLoadingScore(true);
      try {
        console.log('Loading quiz data for:', questionSectionTitle);
        const data = await apiService.getQuizScore(questionSectionTitle);
        console.log('Quiz data received:', data);
        
        if (data.score) {
          console.log('Previous quiz found, setting hasBeenTaken to true');
          setPreviousBestScore(data.score);
          setHasBeenTaken(true);
          setSubmitted(true);
          setScore(data.score.score);
          
          // Restore previous answers if they exist
          if (data.score.answers) {
            console.log('Restoring previous answers:', data.score.answers);
            setAnswers(data.score.answers);
          }
        } else {
          console.log('No previous quiz found');
        }
      } catch (error) {
        console.error('Error loading previous score:', error);
      } finally {
        setIsLoadingScore(false);
      }
    } else {
      console.log('No user logged in');
    }

     // Initial check
    checkMobileSize();
    
    // Add resize listener
    window.addEventListener('resize', checkMobileSize);
  });

  return (
    <>
      <BadgeDialog 
        isOpen={showBadgeDialog}
        onClose={() => setShowBadgeDialog(false)}
        badge={earnedBadge}
      />
      <div class="my-5 mx-5 p-6 bg-gray-800 rounded-lg">
      <h2 class="text-2xl font-semibold mb-6">
        {questionSectionTitle}
      </h2>
      {isLoadingScore() ? (
        <p class="text-gray-400 mb-4">Loading your best score...</p>
      ) : previousBestScore() !== null ? (
        <div class="mb-4 p-3 bg-blue-900 rounded border border-blue-600">
          <p class="text-blue-200">
            Your best score: {previousBestScore().score}/{previousBestScore().total_questions}
            {previousBestScore().score === previousBestScore().total_questions && 
              <span class="ml-2 text-yellow-400">🏆 Perfect Score!</span>
            }
          </p>
          <p class="text-xs text-blue-300 mt-1">
            Completed: {new Date(previousBestScore().completed_at).toLocaleDateString()}
          </p>
        </div>
      ) : hasBeenTaken() ? (
        <div class="mb-4 p-3 bg-green-900 rounded border border-green-600">
          <p class="text-green-200">
            ✅ Quiz completed! Your answers are saved and highlighted below.
          </p>
        </div>
      ) : user() ? (
        <p class="text-gray-400 mb-4">
          You have not attempted this quiz yet.
        </p>
      ) : (
        <p class="text-yellow-400 mb-4">
          Please log in to track your quiz progress.
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {questions.map((q, idx) => (
          <div key={idx} class="mb-8">
            <p class="text-xl mb-3">
              {idx + 1}. {q.question}
            </p>
            <div class="flex flex-col space-y-2">
              {q.options.map(({ id, text }) => {
                const isSelected = answers()[idx] === id;
                const isCorrect = q.correct === id;
                const isSubmitted = submitted();

                let bgClass = "bg-gray-600 hover:bg-gray-500";
                if (isSubmitted) {
                  if (isCorrect) bgClass = "bg-green-600";
                  else if (isSelected && !isCorrect) bgClass = "bg-red-600";
                  else if (!isSelected && !isCorrect) bgClass = "bg-gray-700";
                } else if (isSelected) {
                  bgClass = "bg-blue-600";
                }

                return (
                  <label
                    key={id}
                    class={`cursor-pointer px-4 py-2 rounded ${bgClass} select-none`}
                  >
                    <input
                      type="radio"
                      name={`question-${idx}`}
                      value={id}
                      disabled={isSubmitted || hasBeenTaken()}
                      checked={isSelected}
                      onChange={() => handleAnswerChange(idx, id)}
                      class="mr-3"
                    />
                    {id} {text}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
        {!submitted() && !hasBeenTaken() && (
          <button
            type="submit"
            class="px-6 py-3 bg-blue-600 rounded hover:bg-blue-700 cursor-pointer"
            disabled={Object.keys(answers()).length !== questions.length}
          >
            Submit Quiz
          </button>
        )}
      </form>
      {submitted() && (
        <div class="mt-6 text-xl font-semibold">

          <div class="mt-4">
            <a
              href="/leaderboard"
              class="inline-block px-6 py-2 bg-yellow-600 rounded hover:bg-yellow-700 text-white no-underline"
            >
              🏆 View Leaderboard
            </a>
          </div>
        </div>
      )}
      </div>
    </>
  );
}
