export const setAuthData = (token, user) => {
  if (token) localStorage.setItem("token", token);

  if (user) {
    // remove password before saving
    const { password, ...safeUser } = user;
    localStorage.setItem("user", JSON.stringify(safeUser));
  }
};

export const getToken = () => localStorage.getItem("token");

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
