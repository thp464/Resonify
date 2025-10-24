import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../app.jsx";

test("renders app without crashing", () => {
  render(<App />);
});
