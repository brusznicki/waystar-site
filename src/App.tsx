import { useEffect, useRef } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import NotFound from "@/pages/not-found";

/** On a page change, start at the top, or at the section named in the URL hash (e.g. /#contact). */
function useScrollOnNavigate() {
  const [path] = useLocation();
  const firstPage = useRef(true);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else if (!firstPage.current) window.scrollTo({ top: 0, behavior: "instant" });
    firstPage.current = false;
  }, [path]);
}

function Router() {
  useScrollOnNavigate();

  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
