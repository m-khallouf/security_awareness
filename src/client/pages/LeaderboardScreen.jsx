import { createSignal, onMount } from 'solid-js';
import { useI18n } from '../context/I18nProvider';
import { useUser } from '../context/UserProvider';
import { apiService } from '../services/apiService';
import Avatar from '../components/ui/Avatar';
import { ChartSVG } from '../components/ui/SVGs';
import { getCurrentTheme } from '../context/Themes';

const RANK_ICONS = {
  GOLD: '🥇',
  SILVER: '🥈',
  BRONZE: '🥉'
};

const SCORE_THRESHOLDS = {
  PERFECT: 100,
  EXCELLENT: 80,
  GOOD: 60
};

const STYLES = {
  CURRENT_USER: 'bg-blue-900/50 border-blue-600',
  TOP_THREE: 'bg-gradient-to-r from-yellow-900/20 to-transparent',
  HOVER: 'hover:bg-gray-700/50'
};

export default function LeaderboardScreen() {
  const { t } = useI18n();
  const { user } = useUser();
  const [leaderboard, setLeaderboard] = createSignal([]);
  const [isLoading, setIsLoading] = createSignal(true);
  const [error, setError] = createSignal(null);

  const loadLeaderboard = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.getLeaderboard();
      setLeaderboard(data.leaderboard);
    } catch (err) {
      console.error('Error loading leaderboard:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  onMount(() => {
    loadLeaderboard();
  });

  const getRankIcon = (index) => {
    switch (index) {
      case 0: return RANK_ICONS.GOLD;
      case 1: return RANK_ICONS.SILVER;
      case 2: return RANK_ICONS.BRONZE;
      default: return `#${index + 1}`;
    }
  };

  const getScoreColor = (percentage) => {
    if (percentage === SCORE_THRESHOLDS.PERFECT) return 'text-yellow-400';
    if (percentage >= SCORE_THRESHOLDS.EXCELLENT) return 'text-green-400';
    if (percentage >= SCORE_THRESHOLDS.GOOD) return 'text-blue-400';
    return 'text-gray-300';
  };

  const getRowStyling = (entry, index) => {
    const isCurrentUser = user() && entry.username === user().username;
    if (isCurrentUser) return STYLES.CURRENT_USER;
    if (index < 3) return STYLES.TOP_THREE;
    return STYLES.HOVER;
  };

  const renderTableHeader = () => (
    <thead>
      <tr class="border-b border-gray-600 text-sm">
        <th class="text-left py-3 px-4">Rank</th>
        <th class="text-left py-3 px-4">Player</th>
        <th class="text-center py-3 px-4">Total Points</th>
        <th class="text-center py-3 px-4">Quizzes</th>
        <th class="text-center py-3 px-4">Avg Score</th>
        <th class="text-center py-3 px-4">Perfects</th>
      </tr>
    </thead>
  );

  const renderTableRow = ({ entry, index }) => {
    const isCurrentUser = user() && entry.username === user().username;
    return (
      <tr key={entry.id} class={`transition-colors ${getRowStyling(entry, index)}`}>
        <td class="py-3 px-4 font-semibold text-lg">{getRankIcon(index)}</td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <Avatar user={entry} size="w-8 h-8" />
            <span class="font-medium">
              {entry.username}
              {isCurrentUser && <span class="ml-2 text-blue-400">(You)</span>}
            </span>
          </div>
        </td>
        <td class="py-3 px-4 text-center font-bold">
          {entry.total_points}
          <span class="text-sm text-gray-400"> /{entry.total_possible_points}</span>
        </td>
        <td class="py-3 px-4 text-center">{entry.quizzes_completed}</td>
        <td class="py-3 px-4 text-center">
          <span class={`font-semibold ${getScoreColor(entry.avg_percentage)}`}>
            {entry.avg_percentage}%
          </span>
        </td>
        <td class="py-3 px-4 text-center">
          {entry.perfect_scores > 0 ? (
            <span class="text-yellow-400 font-semibold">{entry.perfect_scores}⭐</span>
          ) : (
            <span class="text-gray-500">0</span>
          )}
        </td>
      </tr>
    );
  };

  const renderCardView = (entry, index) => {
    const isCurrentUser = user() && entry.username === user().username;
    return (
      <div
        key={entry.id}
        class={`rounded-lg p-4 mb-4 ${getRowStyling(entry, index)} text-sm`}
      >
        <div class="flex items-center justify-between mb-2">
          <span class="text-lg font-bold">{getRankIcon(index)}</span>
          <div class="flex items-center gap-3">
            <Avatar user={entry} size="w-8 h-8" />
            <span class="font-medium">
              {entry.username}
              {isCurrentUser && <span class="ml-1 text-blue-400">(You)</span>}
            </span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs text-gray-300">
          <div>Total Points:</div>
          <div class="text-right text-white font-semibold">
            {entry.total_points}/{entry.total_possible_points}
          </div>
          <div>Quizzes:</div>
          <div class="text-right">{entry.quizzes_completed}</div>
          <div>Avg Score:</div>
          <div class={`text-right ${getScoreColor(entry.avg_percentage)}`}>
            {entry.avg_percentage}%
          </div>
          <div>Perfect Scores:</div>
          <div class="text-right">
            {entry.perfect_scores > 0 ? (
              <span class="text-yellow-400 font-semibold">{entry.perfect_scores}⭐</span>
            ) : (
              <span class="text-gray-500">0</span>
            )}
          </div>
        </div>
      </div>
    );
  };

  const LeaderboardContent = () => (
    <div style={{ background: getCurrentTheme().secondary }} class="rounded-lg p-4 sm:p-6">
      {/* Mobile View */}
      <div class="sm:hidden">
        {leaderboard().map((entry, index) => renderCardView(entry, index))}
      </div>

      {/* Desktop Table View */}
      <div class="hidden sm:block overflow-x-auto">
        <table class="w-full">
          {renderTableHeader()}
          <tbody>
            {leaderboard().map((entry, index) => renderTableRow({ entry, index }))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const handleLoading = () =>
    isLoading() && (
      <div class="text-center mt-8">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p class="mt-4 text-gray-400">Loading leaderboard...</p>
      </div>
    );

  const handleError = () =>
    error() && (
      <div class="bg-red-900 border border-red-600 rounded-lg p-4 text-center mt-6">
        <p class="text-red-200">Error: {error()}</p>
        <button
          class="mt-2 px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
          onClick={loadLeaderboard}
        >
          Retry
        </button>
      </div>
    );

  const EmptyLeaderboardState = () => (
    <div
      style={{
        background: getCurrentTheme().secondary,
        color: getCurrentTheme().textPrimary
      }}
      class=" text-center py-6 sm:py-12 rounded-lg shadow-lg h-full"
    >
      <div class="flex flex-col items-center justify-center sm:text-6xl mb-4">
        <ChartSVG />
      </div>
      <p class="text-lg sm:text-xl font-semibold">{t('leaderboard.emptyTitle')}</p>
      <p class="text-sm mt-2">{t('leaderboard.emptyDesc')}</p>
      <a
        href="/quiz"
        class="inline-block mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition"
      >
        {t('leaderboard.takeQuizCTA')}
      </a>
    </div>
  );

  return (
    <div
      style={{
        background: getCurrentTheme().primary,
        color: getCurrentTheme().textPrimary
      }}
      class="min-h-[calc(100vh-70px)] px-4 sm:px-6 py-4"
    >
      <div class="max-w-5xl mx-auto">
        {handleLoading()}
        {handleError()}
        {!isLoading() && !error() && leaderboard().length > 0 && <LeaderboardContent />}
        {!isLoading() && !error() && leaderboard().length === 0 && <EmptyLeaderboardState />}
      </div>
    </div>
  );
}
