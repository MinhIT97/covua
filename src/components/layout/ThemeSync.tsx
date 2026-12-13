"use client";

import { useEffect } from "react";
import { useAcademyStore } from "@/store/useAcademyStore";

export const ThemeSync: React.FC = () => {
  const uiTheme = useAcademyStore((s) => s.uiTheme);

  useEffect(() => {
    document.documentElement.dataset.uiTheme = uiTheme;
  }, [uiTheme]);

  return null;
};
