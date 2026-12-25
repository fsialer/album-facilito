import "@testing-library/jest-dom";
import { vi } from "vitest";
import { createElement } from "react";

// Mock next/image so it renders a plain  in jsdom-based tests.
vi.mock("next/image", () => {
  const Image = (props: { src?: string; alt?: string; width?: number; height?: number; loading?: string }) =>
    createElement("img", {
      src: props.src || "",
      alt: props.alt || "",
      width: props.width,
      height: props.height,
      loading: props.loading,
      style: { display: "block", width: "100%", height: "100%" },
    });
  Image.displayName = "Image";
  return { default: Image };
});
