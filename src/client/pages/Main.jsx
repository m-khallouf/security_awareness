import { Router, Route } from "@solidjs/router";
import { I18nProvider } from "../context/I18nProvider";
import { UserProvider } from "../context/UserProvider";

import  PageWrapper  from "../components/layout/PageWrapper";
import  HomeScreen from "./HomeScreen";
import  AuthScreen from "./AuthScreen";
import  QuizScreen from "./QuizScreen";
import  ProfileScreen from "./ProfileScreen";
import  ManageScreen  from "./ManageScreen";
import  LeaderboardScreen from "./LeaderboardScreen";
import  NotFound from "./NotFound";
import ProtectedRoute from "../components/features/ProtectedRoutes";

export default function Main() {
  return (
    <I18nProvider>
      <UserProvider>
        <Router>
          <Route path="/" component={PageWrapper}>
            <Route path="/login" component={AuthScreen} />
            <Route path="/" component={() => ( <ProtectedRoute><HomeScreen /></ProtectedRoute>)} />
            <Route path="/quiz" component={() => ( <ProtectedRoute><QuizScreen /></ProtectedRoute> )} />
            <Route path="/profile" component={() => ( <ProtectedRoute><ProfileScreen /></ProtectedRoute> )} />
            <Route path="/manage" component={() => ( <ProtectedRoute><ManageScreen /></ProtectedRoute> )} />
            <Route path="/leaderboard" component={() => (<ProtectedRoute><LeaderboardScreen /></ProtectedRoute>)} />
          </Route>
          <Route path="*" component={NotFound} />
        </Router>
      </UserProvider>
    </I18nProvider>
  );
}