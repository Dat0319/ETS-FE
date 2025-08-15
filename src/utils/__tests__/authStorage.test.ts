import { Mock, afterEach, describe, expect, test, vi } from "vitest";
import {
  getAccessToken,
  getRefreshToken,
  getUser,
  isAuthenticated,
  removeAuth,
  setAuth,
  updateAccessToken,
  updateUser,
} from "../authStorage";
import { getItem, removeItem, setItem } from "../localStorage";
// Mock the localStorage functions
vi.mock("./localStorage", () => ({
  setItem: vi.fn(),
  getItem: vi.fn(),
  removeItem: vi.fn(),
}));

describe("Authentication Functions", () => {
  const tokens = { accessToken: "access_token", refreshToken: "refresh_token" };
  const user = { id: "1", email: "test@example.com", name: "Test User" };
  afterEach(() => {
    vi.clearAllMocks();
  });
  test("setAuth should store tokens and user in localStorage", () => {
    setAuth(tokens, user);
    expect(setItem).toHaveBeenCalledWith("auth_token", tokens.accessToken);
    expect(setItem).toHaveBeenCalledWith("refresh_token", tokens.refreshToken);
    expect(setItem).toHaveBeenCalledWith("user", user);
  });
  test("getAccessToken should return access token", () => {
    (getItem as Mock).mockReturnValue(tokens.accessToken);
    expect(getAccessToken()).toBe(tokens.accessToken);
  });
  test("getAccessToken should return null if no token is stored", () => {
    (getItem as Mock).mockReturnValue(null);
    expect(getAccessToken()).toBe(null);
  });
  test("getRefreshToken should return refresh token", () => {
    (getItem as Mock).mockReturnValue(tokens.refreshToken);
    expect(getRefreshToken()).toBe(tokens.refreshToken);
  });
  test("getRefreshToken should return null if no refresh token is stored", () => {
    (getItem as Mock).mockReturnValue(null);
    expect(getRefreshToken()).toBe(null);
  });
  test("getUser should return user object", () => {
    (getItem as Mock).mockReturnValue(user);
    expect(getUser()).toEqual(user);
  });
  test("getUser should return null if no user is stored", () => {
    (getItem as Mock).mockReturnValue(null);
    expect(getUser()).toBe(null);
  });
  test("removeAuth should remove tokens and user from localStorage", () => {
    removeAuth();
    expect(removeItem).toHaveBeenCalledWith("auth_token");
    expect(removeItem).toHaveBeenCalledWith("refresh_token");
    expect(removeItem).toHaveBeenCalledWith("user");
  });
  test("isAuthenticated should return true if token and user exist", () => {
    (getItem as Mock)
      .mockReturnValueOnce(tokens.accessToken)
      .mockReturnValueOnce(user);
    expect(isAuthenticated()).toBe(true);
  });
  test("isAuthenticated should return false if no token", () => {
    (getItem as Mock).mockReturnValueOnce(null).mockReturnValueOnce(user);
    expect(isAuthenticated()).toBe(false);
  });
  test("isAuthenticated should return false if no user", () => {
    (getItem as Mock)
      .mockReturnValueOnce(tokens.accessToken)
      .mockReturnValueOnce(null);
    expect(isAuthenticated()).toBe(false);
  });
  test("updateAccessToken should update the access token in localStorage", () => {
    updateAccessToken("new_access_token");
    expect(setItem).toHaveBeenCalledWith("auth_token", "new_access_token");
  });
  test("updateUser should update the user in localStorage", () => {
    const newUser = { id: "2", email: "new@example.com", name: "New User" };
    updateUser(newUser);
    expect(setItem).toHaveBeenCalledWith("user", newUser);
  });
});
