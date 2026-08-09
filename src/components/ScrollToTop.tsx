import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router does NOT reset the scroll position on navigation — it keeps
// whatever offset the previous page had. Scrolling down on one page and then
// opening another would land the user partway down the new page ("in the
// middle"). This resets to the top whenever the path changes, which is the
// expected behaviour for a normal page navigation. Hash links (#section) are
// left alone so in-page anchors still work.
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return; // let the browser jump to the anchored element
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
