import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }

  HTMLCanvasElement.prototype.getContext = () => null;
});

test("renders Saabith K hero heading and key truthful statuses", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /Saabith K/i })).toBeInTheDocument();
  expect(screen.getByText(/Built with ❤️ in Kochi/i)).toBeInTheDocument();
  expect(screen.getAllByText(/AIET 2026/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/In Progress/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Preparing/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Open to work · 30-day notice/i).length).toBeGreaterThan(0);
});
