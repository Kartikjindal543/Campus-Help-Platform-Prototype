import { createBrowserRouter } from "react-router";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import HomeScreen from "./screens/HomeScreen";
import PostProblemScreen from "./screens/PostProblemScreen";
import BrowseHelpersScreen from "./screens/BrowseHelpersScreen";
import HelperProfileScreen from "./screens/HelperProfileScreen";
import ChatScreen from "./screens/ChatScreen";
import FeedbackScreen from "./screens/FeedbackScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginScreen,
  },
  {
    path: "/signup",
    Component: SignupScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/post-problem",
    Component: PostProblemScreen,
  },
  {
    path: "/browse-helpers",
    Component: BrowseHelpersScreen,
  },
  {
    path: "/helper/:id",
    Component: HelperProfileScreen,
  },
  {
    path: "/chat/:id",
    Component: ChatScreen,
  },
  {
    path: "/feedback/:helperId",
    Component: FeedbackScreen,
  },
]);
