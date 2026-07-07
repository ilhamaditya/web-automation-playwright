import { random } from '@utils/random.utils';
import type { CheckoutInfo } from '@shared/types/user.types';

/**
 * Fluent builder for the checkout form. Prefer this over the factory when a
 * scenario needs to override just one field (e.g. "postal code is empty")
 * while getting realistic random values for the rest.
 */
export class CheckoutInfoBuilder {
  private firstName = random.firstName();
  private lastName = random.lastName();
  private postalCode = random.postalCode();

  withFirstName(value: string): this {
    this.firstName = value;
    return this;
  }

  withLastName(value: string): this {
    this.lastName = value;
    return this;
  }

  withPostalCode(value: string): this {
    this.postalCode = value;
    return this;
  }

  build(): CheckoutInfo {
    return {
      firstName: this.firstName,
      lastName: this.lastName,
      postalCode: this.postalCode,
    };
  }
}
