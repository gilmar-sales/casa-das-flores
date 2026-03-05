import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { LocalStorage } from 'quasar';
import type { Profile, LoginCredentials, SignUpData } from '../types';
import { api } from '../boot/axios';

const TOKEN_KEY = '@casa-das-flores-Token';

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref<string | null>(null);
  const profile = ref<Profile | null>(null);
  const showSignIn = ref(false);
  const showSignUp = ref(false);

  // Getters
  const isAuthenticated = computed(() => token.value !== null);
  const isAdmin = computed(() => profile.value?.role === 'admin');

  // Actions
  const initializeAuth = async () => {
    const storedToken = LocalStorage.getItem(TOKEN_KEY);
    if (storedToken) {
      token.value = storedToken as string;
      await fetchProfile();
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await api.get('/customers/profile');
      profile.value = response.data;
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      logout();
    }
  };

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await api.post('/customers/auth', credentials);
      token.value = response.data.token;
      LocalStorage.set(TOKEN_KEY, response.data.token);
      await fetchProfile();
      showSignIn.value = false;
      return { success: true };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const signUp = async (data: SignUpData) => {
    try {
      await api.post('/customers', data);
      // After successful signup, login automatically
      await login({ email: data.email, password: data.password });
      showSignUp.value = false;
      return { success: true };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Sign up failed'
      };
    }
  };

  const logout = () => {
    token.value = null;
    profile.value = null;
    LocalStorage.remove(TOKEN_KEY);
    window.location.href = '/';
  };

  const updateProfile = (newProfile: Profile) => {
    profile.value = newProfile;
  };

  const toggleSignIn = () => {
    showSignIn.value = !showSignIn.value;
    if (showSignIn.value) {
      showSignUp.value = false;
    }
  };

  const toggleSignUp = () => {
    showSignUp.value = !showSignUp.value;
    if (showSignUp.value) {
      showSignIn.value = false;
    }
  };

  return {
    // State
    token,
    profile,
    showSignIn,
    showSignUp,

    // Getters
    isAuthenticated,
    isAdmin,

    // Actions
    initializeAuth,
    fetchProfile,
    login,
    signUp,
    logout,
    updateProfile,
    toggleSignIn,
    toggleSignUp
  };
});
