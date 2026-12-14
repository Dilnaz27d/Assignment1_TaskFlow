import { httpClient } from '../../../shared/api/httpClient';

// Data access layer of the auth feature.
// NOTE: json-server is a mock API, so "login" simply looks the user up.
// A real backend would check the password on the server and return a token.

function withoutPassword(user) {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export const authApi = {
  async login(email, password) {
    const users = await httpClient.get(`/users?email=${encodeURIComponent(email)}`);
    const user = users.find((u) => u.password === password);

    if (!user) {
      throw new Error('Wrong email or password.');
    }
    return withoutPassword(user);
  },

  async updateProfile(userId, changes) {
    const user = await httpClient.patch(`/users/${userId}`, changes);
    return withoutPassword(user);
  },
};
