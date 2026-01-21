export default function applyTheme(mode) {
  const root = document.documentElement;

  // always reset first
  root.classList.remove("dark");

  if (mode === "dark") {
    root.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } 
  else if (mode === "light") {
    localStorage.setItem("theme", "light");
  } 
  else {
    // system
    localStorage.removeItem("theme");
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (isDark) root.classList.add("dark");
  }
}
