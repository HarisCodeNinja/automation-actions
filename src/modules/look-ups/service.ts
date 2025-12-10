import { Sequelize } from 'sequelize';
import { AuditTrail } from '../../models/audit-trail';
import { BankAccount } from '../../models/bank-account';
import { CashPosition } from '../../models/cash-position';
import { Currency } from '../../models/currency';
import { ForecastDetail } from '../../models/forecast-detail';
import { ForecastScenario } from '../../models/forecast-scenario';
import { LegalEntity } from '../../models/legal-entity';
import { ShortTermDebt } from '../../models/short-term-debt';
import { ShortTermInvestment } from '../../models/short-term-investment';
import { Transaction } from '../../models/transaction';
import { User } from '../../models/user';

export const selectAuditTrail = async () => {

	const results = await AuditTrail.findAll({
		attributes: [
			[Sequelize.col('AuditTrail.audit_trail_id'), 'value'],
			[Sequelize.col('AuditTrail.action_type'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectBankAccount = async () => {

	const results = await BankAccount.findAll({
		attributes: [
			[Sequelize.col('BankAccount.bank_account_id'), 'value'],
			[Sequelize.col('BankAccount.account_number'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectCashPosition = async () => {

	const results = await CashPosition.findAll({
		attributes: [
			[Sequelize.col('CashPosition.cash_position_id'), 'value'],
			[Sequelize.col('CashPosition.cash_position_id'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectCurrency = async () => {

	const results = await Currency.findAll({
		attributes: [
			[Sequelize.col('Currency.currency_id'), 'value'],
			[Sequelize.col('Currency.currency_code'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectForecastDetail = async () => {

	const results = await ForecastDetail.findAll({
		attributes: [
			[Sequelize.col('ForecastDetail.forecast_detail_id'), 'value'],
			[Sequelize.col('ForecastDetail.forecast_detail_id'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectForecastScenario = async () => {

	const results = await ForecastScenario.findAll({
		attributes: [
			[Sequelize.col('ForecastScenario.forecast_scenario_id'), 'value'],
			[Sequelize.col('ForecastScenario.scenario_name'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectLegalEntity = async () => {

	const results = await LegalEntity.findAll({
		attributes: [
			[Sequelize.col('LegalEntity.legal_entity_id'), 'value'],
			[Sequelize.col('LegalEntity.entity_name'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectShortTermDebt = async () => {

	const results = await ShortTermDebt.findAll({
		attributes: [
			[Sequelize.col('ShortTermDebt.debt_id'), 'value'],
			[Sequelize.col('ShortTermDebt.debt_id'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectShortTermInvestment = async () => {

	const results = await ShortTermInvestment.findAll({
		attributes: [
			[Sequelize.col('ShortTermInvestment.investment_id'), 'value'],
			[Sequelize.col('ShortTermInvestment.investment_id'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectTransaction = async () => {

	const results = await Transaction.findAll({
		attributes: [
			[Sequelize.col('Transaction.transaction_id'), 'value'],
			[Sequelize.col('Transaction.reference_number'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};
export const selectUser = async () => {

	const results = await User.findAll({
		attributes: [
			[Sequelize.col('User.user_id'), 'value'],
			[Sequelize.col('User.email'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};