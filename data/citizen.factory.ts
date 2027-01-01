import { faker } from '@faker-js/faker';

export type Citizen = {
  fullName: string;
  email: string;
  phone: string;
  reference: string;
};

/** Complete, unique applicant data with defaults and Partial overrides. */
export function buildCitizen(overrides: Partial<Citizen> = {}): Citizen {
  return {
    fullName: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    phone: `010${faker.string.numeric(8)}`,
    reference: `QA-${faker.string.alphanumeric({ length: 6, casing: 'upper' })}`,
    ...overrides,
  };
}
