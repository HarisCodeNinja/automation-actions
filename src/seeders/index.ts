import logger from '../logger';

// Import all seeders
import { seedUsers } from './models/user';
import { seedLegalEntities } from './models/legal-entity';
import { seedForecastScenarios } from './models/forecast-scenario';
import { seedCurrencies } from './models/currency';
import { seedBankAccounts } from './models/bank-account';
import { seedAuditTrails } from './models/audit-trail';
import { seedTransactions } from './models/transaction';
import { seedShortTermInvestments } from './models/short-term-investment';
import { seedShortTermDebts } from './models/short-term-debt';
import { seedForecastDetails } from './models/forecast-detail';
import { seedCashPositions } from './models/cash-position';

// Import models for truncation
import { User } from '../models/user';
import { LegalEntity } from '../models/legal-entity';
import { ForecastScenario } from '../models/forecast-scenario';
import { Currency } from '../models/currency';
import { BankAccount } from '../models/bank-account';
import { AuditTrail } from '../models/audit-trail';
import { Transaction } from '../models/transaction';
import { ShortTermInvestment } from '../models/short-term-investment';
import { ShortTermDebt } from '../models/short-term-debt';
import { ForecastDetail } from '../models/forecast-detail';
import { CashPosition } from '../models/cash-position';

/**
 * Main seeder function
 * Seeds all models in the correct order based on foreign key dependencies
 */
export async function runSeeder(): Promise<void> {
  try {
    logger.info('Starting database seeding...');
    logger.info('WARNING: This will truncate all existing data!');
    
    // Truncate all tables in reverse dependency order
    logger.info('Truncating existing data...');
    await CashPosition.destroy({ where: {}, truncate: true, cascade: true });
await ForecastDetail.destroy({ where: {}, truncate: true, cascade: true });
await ShortTermDebt.destroy({ where: {}, truncate: true, cascade: true });
await ShortTermInvestment.destroy({ where: {}, truncate: true, cascade: true });
await Transaction.destroy({ where: {}, truncate: true, cascade: true });
await AuditTrail.destroy({ where: {}, truncate: true, cascade: true });
await BankAccount.destroy({ where: {}, truncate: true, cascade: true });
await Currency.destroy({ where: {}, truncate: true, cascade: true });
await ForecastScenario.destroy({ where: {}, truncate: true, cascade: true });
await LegalEntity.destroy({ where: {}, truncate: true, cascade: true });
await User.destroy({ where: {}, truncate: true, cascade: true });
    logger.info('All tables truncated');
    
    // Seed in dependency order
    logger.info('Seeding independent models...');
    const users = await seedUsers();
const legalEntities = await seedLegalEntities();
const forecastScenarios = await seedForecastScenarios(users);
const currencies = await seedCurrencies();
const bankAccounts = await seedBankAccounts(legalEntities, currencies);
const auditTrails = await seedAuditTrails(users);
const transactions = await seedTransactions(bankAccounts, currencies, users);
const shortTermInvestments = await seedShortTermInvestments(legalEntities, currencies);
const shortTermDebts = await seedShortTermDebts(legalEntities, currencies);
const forecastDetails = await seedForecastDetails(forecastScenarios, bankAccounts, currencies);
const cashPositions = await seedCashPositions(bankAccounts, currencies);
    
    logger.info('Database seeding completed successfully!');
    logger.info(`Summary:`);
    logger.info(`   - Users: ${users.length}`);
logger.info(`   - LegalEntities: ${legalEntities.length}`);
logger.info(`   - ForecastScenarios: ${forecastScenarios.length}`);
logger.info(`   - Currencies: ${currencies.length}`);
logger.info(`   - BankAccounts: ${bankAccounts.length}`);
logger.info(`   - AuditTrails: ${auditTrails.length}`);
logger.info(`   - Transactions: ${transactions.length}`);
logger.info(`   - ShortTermInvestments: ${shortTermInvestments.length}`);
logger.info(`   - ShortTermDebts: ${shortTermDebts.length}`);
logger.info(`   - ForecastDetails: ${forecastDetails.length}`);
logger.info(`   - CashPositions: ${cashPositions.length}`);
    
  } catch (error) {
    logger.error({ error }, 'Error during seeding');
    throw error;
  }
}
