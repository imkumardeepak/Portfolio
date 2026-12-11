import { useSyncExternalStore } from "react";

const getSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const getServerSnapshot = () => true;

export function useReducedMotionPreference(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
