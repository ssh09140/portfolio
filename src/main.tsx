import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
  useLocation,
} from "react-router-dom";
import { MotionConfig, motion } from "motion/react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { published } from "./data/projects";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";
import "./styles/base.css";
function ProjectRedirect() {
  const { slug } = useParams();
  const project = published.find((item) => item.slug === slug);
  return project ? (
    <Navigate replace to={"/#project-" + project.slug} />
  ) : (
    <NotFound />
  );
}
function App() {
  const location = useLocation();
  return (
    <Layout>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0.85, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Navigate replace to="/#about" />} />
          <Route
            path="/projects"
            element={<Navigate replace to="/#portfolio" />}
          />
          <Route path="/projects/:slug" element={<ProjectRedirect />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </Layout>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
