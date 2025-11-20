import { faker } from '@faker-js/faker';

export const TestData = {
  accountName: faker.company.name(),
  leadLastName: faker.person.lastName(),
  companyName: faker.company.name(),
  phone10Digit: faker.phone.number('##########'),  
  invalidAlphaPhone: faker.string.alphanumeric(6),
  shortPhone: faker.phone.number('#####')
};

export const LeadTestData = {
  leadFirstName: faker.person.firstName(),
  leadLastName: faker.person.lastName(),
  companyName: faker.company.name(),
};
