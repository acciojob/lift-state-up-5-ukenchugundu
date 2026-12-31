import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import App from "../components/App";
import LoginForm from "../components/LoginForm";

afterEach(cleanup);

describe("Lift State Up 5 - Login Flow", () => {
  test("renders Parent Component heading and login form initially", () => {
    const { container } = render(<App />);
    const heading = container.querySelector("h1");
    const usernameInput = container.querySelector('input[type="text"]');
    const passwordInput = container.querySelector('input[type="password"]');
    const submitButton = container.querySelector('button[type="submit"]');

    expect(heading).not.toBeNull();
    expect(heading.textContent).toBe("Parent Component");
    expect(usernameInput).not.toBeNull();
    expect(passwordInput).not.toBeNull();
    expect(submitButton).not.toBeNull();
    expect(submitButton.textContent).toBe("Login");
    expect(container.textContent).not.toContain("You are logged in!");
  });

  test("updates parent isLoggedIn state to true on form submit and shows logged-in message", () => {
    const { container } = render(<App />);
    const usernameInput = container.querySelector('input[type="text"]');
    const passwordInput = container.querySelector('input[type="password"]');
    const form = container.querySelector("form");

    fireEvent.change(usernameInput, { target: { value: "Name" } });
    fireEvent.change(passwordInput, { target: { value: "secret" } });
    expect(usernameInput.value).toBe("Name");
    expect(passwordInput.value).toBe("secret");

    fireEvent.submit(form);

    expect(container.querySelector("form")).toBeNull();
    expect(container.textContent).toContain("You are logged in!");
  });

  test("child LoginForm respects isLoggedIn prop and invokes onLogin", () => {
    const onLogin = jest.fn();
    const { container, rerender } = render(
      <LoginForm isLoggedIn={false} onLogin={onLogin} />
    );

    fireEvent.submit(container.querySelector("form"));
    expect(onLogin).toHaveBeenCalledTimes(1);

    rerender(<LoginForm isLoggedIn={true} onLogin={onLogin} />);
    expect(container.querySelector("form")).toBeNull();
    expect(container.textContent).toContain("You are logged in!");
  });
});
