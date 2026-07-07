import { env } from '@config/env';
import type { Credentials } from '@shared/types/user.types';

/**
 * SauceDemo ships a fixed set of demo accounts with meaningful behavioral
 * differences (locked out, glitchy UI, broken images). Modeling them as named
 * factory functions keeps that intent readable in step definitions instead of
 * scattering the literal strings across feature files.
 */
export const UserFactory = {
  standard(): Credentials {
    return { username: env.STANDARD_USER, password: env.STANDARD_PASSWORD };
  },
  lockedOut(): Credentials {
    return { username: env.LOCKED_OUT_USER, password: env.STANDARD_PASSWORD };
  },
  problem(): Credentials {
    return { username: 'problem_user', password: env.STANDARD_PASSWORD };
  },
  performanceGlitch(): Credentials {
    return { username: 'performance_glitch_user', password: env.STANDARD_PASSWORD };
  },
  withInvalidPassword(): Credentials {
    return { username: env.STANDARD_USER, password: 'wrong-password' };
  },
};
