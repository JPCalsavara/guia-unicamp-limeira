import { beforeEach } from 'vitest';

// O cookie de preferencias persiste entre testes no jsdom; cada teste comeca sem ele
beforeEach(() => {
  if (typeof document !== 'undefined') {
    document.cookie = 'ft_prefs=; Path=/; Max-Age=0';
  }
});
