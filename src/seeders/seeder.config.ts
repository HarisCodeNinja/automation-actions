/**
 * Seeder Configuration
 * 
 * Define the number of records to generate for each model.
 * Adjust these values based on your testing needs.
 */

export const seederConfig = {
  // Independent models (no foreign keys)
  auditTrail: 10,
  bankAccount: 10,
  cashPosition: 10,
  currency: 10,
  forecastDetail: 10,
  forecastScenario: 10,
  legalEntity: 10,
  shortTermDebt: 10,
  shortTermInvestment: 10,
  transaction: 10,
  user: 10

};

export type SeederConfig = typeof seederConfig;
