import { render, screen, within, fireEvent } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.history.replaceState({}, "", "/");
  window.scrollTo = jest.fn();
});

test("homepage shows the supplied photo, qualifications, and real project links", () => {
  render(<App />);
  expect(
    screen.getByRole("img", { name: /saurabh gupta wearing glasses/i }),
  ).toHaveAttribute("src", "/portrait.png");
  expect(screen.getByText("7.97")).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "OLA Dashboard with SQL & Power BI" }),
  ).toHaveAttribute("href", "https://github.com/saurbh76623/Ola_Dashboard");
  expect(screen.getAllByRole("link", { name: /view source/i })).toHaveLength(3);
});

test("education route works directly and includes both qualifications", () => {
  window.history.replaceState({}, "", "/education");
  render(<App />);
  expect(
    screen.getByText("Bachelor of Technology (B.Tech.)"),
  ).toBeInTheDocument();
  expect(screen.getByText("Class XII")).toBeInTheDocument();
  expect(screen.getByText("7.97")).toBeInTheDocument();
});

test("mobile navigation expands and closes after navigating", () => {
  render(<App />);
  const menu = screen.getByRole("button", { name: /menu/i });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(
    within(screen.getByRole("navigation")).getByRole("link", {
      name: "Education",
    }),
  );
  expect(screen.getByRole("button", { name: /menu/i })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  expect(screen.getByText("Class XII")).toBeInTheDocument();
});

test("contact form explains the email handoff and does not claim delivery", () => {
  window.history.replaceState({}, "", "/contact");
  render(<App />);
  expect(screen.getByLabelText("Email address")).toHaveAttribute(
    "type",
    "email",
  );
  expect(
    screen.getByRole("button", { name: /open email draft/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/review it and press send there/i),
  ).toBeInTheDocument();
  expect(
    screen.queryByText(/message has been received/i),
  ).not.toBeInTheDocument();
});

test("unknown routes offer a way home", () => {
  window.history.replaceState({}, "", "/missing");
  render(<App />);
  expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute(
    "href",
    "/",
  );
});
