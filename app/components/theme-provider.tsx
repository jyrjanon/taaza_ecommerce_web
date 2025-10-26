"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
// CORRECTED IMPORT: Get the types from the main package entrypoint
import { type ThemeProviderProps } from "next-themes";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}