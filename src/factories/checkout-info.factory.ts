import { random } from '@utils/random.utils';
import type { CheckoutInfo } from '@shared/types/user.types';

export const CheckoutInfoFactory = {
  random(): CheckoutInfo {
    return {
      firstName: random.firstName(),
      lastName: random.lastName(),
      postalCode: random.postalCode(),
    };
  },
};
