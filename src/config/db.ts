import { Sequelize, Options } from 'sequelize';
import { env } from './env';
import logger from '../logger';
// imports models
import {establishRelationsAuditTrail, initializeAuditTrail } from './../models/audit-trail';
import {establishRelationsBankAccount, initializeBankAccount } from './../models/bank-account';
import {establishRelationsCashPosition, initializeCashPosition } from './../models/cash-position';
import { initializeCurrency } from './../models/currency';
import {establishRelationsForecastDetail, initializeForecastDetail } from './../models/forecast-detail';
import {establishRelationsForecastScenario, initializeForecastScenario } from './../models/forecast-scenario';
import { initializeLegalEntity } from './../models/legal-entity';
import {establishRelationsShortTermDebt, initializeShortTermDebt } from './../models/short-term-debt';
import {establishRelationsShortTermInvestment, initializeShortTermInvestment } from './../models/short-term-investment';
import {establishRelationsTransaction, initializeTransaction } from './../models/transaction';
import { initializeUser } from './../models/user';
import { initializePasswordResetToken, establishRelationsPasswordResetToken } from './../models/password-reset-token';
// imports hooks



// Database configuration
const CONFIG: Options = {
  host: env.DB_HOST,
  dialect: 'postgres',
  port: Number(process.env.DB_PORT),
  //## for postgre timezone setting
  timezone: env.DB_TIMEZONE, 

  //## for MySQL/MariaDB
  // dialectOptions: {
  //   useUTC: env.DB_TIMEZONE === '+00:00' ? true : false,
  //   timezone: env.DB_TIMEZONE,
  //   typeCast: true,
  //   pgLocal: true
  // },
  logging: false,
  pool: {
    max: 15,
    min: 0,
    acquire: 50000,
    idle: 10000,
  },
  define: {
    timestamps: false, // Disable timestamps
  },
};

export const sequelize = new Sequelize(process.env.DB_NAME as string, process.env.DB_USER as string, process.env.DB_PASS as string, CONFIG);
try {     
sequelize
  .authenticate()
  .then(() => {
    logger.info('sql connected');
  })
  .catch((err) => {
    logger.error('Error on conn' + err);
  });


// initialize models
initializeAuditTrail(sequelize);
initializeBankAccount(sequelize);
initializeCashPosition(sequelize);
initializeCurrency(sequelize);
initializeForecastDetail(sequelize);
initializeForecastScenario(sequelize);
initializeLegalEntity(sequelize);
initializeShortTermDebt(sequelize);
initializeShortTermInvestment(sequelize);
initializeTransaction(sequelize);
initializeUser(sequelize);
initializePasswordResetToken(sequelize);

// establish relations
establishRelationsAuditTrail();
establishRelationsBankAccount();
establishRelationsCashPosition();
establishRelationsForecastDetail();
establishRelationsForecastScenario();
establishRelationsShortTermDebt();
establishRelationsShortTermInvestment();
establishRelationsTransaction();
establishRelationsPasswordResetToken();





// Sync database after models and relations are established
sequelize.sync({ force: false, alter: false }).then(() => {
  logger.info('db synced');
    }).catch((err) => {
      logger.error('Error syncing db: ' + err);
    });
  

} catch (error) {
  console.log(error);
}
