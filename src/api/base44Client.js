// Base44 mock client — login/logout va auth funksiyalari

const STORAGE_KEY = 'f1rc_user';

function getStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function storeUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function clearUser() {
  localStorage.removeItem(STORAGE_KEY);
}

// Demo foydalanuvchilar (istalgan email/parol ishlaydi, rol emailga qarab)
function resolveRole(email) {
  if (email.includes('operator')) return 'operator';
  if (email.includes('manager')) return 'team_manager';
  if (email.includes('racer')) return 'racer';
  if (email.includes('viewer')) return 'viewer';
  return 'admin'; // default
}

export const base44 = {
  auth: {
    async loginViaEmailPassword(email, password) {
      if (!email || !password) {
        return { error: 'Email va parol kiritilishi shart' };
      }
      // Demo: istalgan email/parol qabul qilinadi
      const user = {
        id: 'demo-user-1',
        email,
        name: email.split('@')[0],
        role: resolveRole(email),
        createdAt: new Date().toISOString(),
      };
      storeUser(user);
      return { user };
    },

    async getUser() {
      return getStoredUser();
    },

    logout(redirectUrl = '/login') {
      clearUser();
      window.location.href = redirectUrl;
    },
  },

  // Umumiy sozlamalarni yuklash (mock)
  async getPublicSettings() {
    return { siteName: 'F1RC.UZ', theme: 'dark' };
  },
};
