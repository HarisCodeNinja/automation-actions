import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { ShortTermInvestment } from '../../models/short-term-investment';
import { LegalEntity } from '../../models/legal-entity';
import { Currency } from '../../models/currency';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateShortTermInvestmentInput, UpdateShortTermInvestmentInput, QueryShortTermInvestmentInput } from './types';

export const fetchShortTermInvestmentList = async (params: QueryShortTermInvestmentInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await ShortTermInvestment.findAndCountAll({
		attributes: [
// investmentId, legalEntityId, currencyId, investmentType, amountInvested, investmentDate, maturityDate, interestRate, expectedReturn, status, createdAt, updatedAt
			[Sequelize.col('ShortTermInvestment.investment_id'), 'investmentId'],
			[Sequelize.col('ShortTermInvestment.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('ShortTermInvestment.currency_id'), 'currencyId'],
			[Sequelize.col('ShortTermInvestment.investment_type'), 'investmentType'],
			[Sequelize.col('ShortTermInvestment.amount_invested'), 'amountInvested'],
			[Sequelize.col('ShortTermInvestment.investment_date'), 'investmentDate'],
			[Sequelize.col('ShortTermInvestment.maturity_date'), 'maturityDate'],
			[Sequelize.col('ShortTermInvestment.interest_rate'), 'interestRate'],
			[Sequelize.col('ShortTermInvestment.expected_return'), 'expectedReturn'],
			[Sequelize.col('ShortTermInvestment.status'), 'status'],
			[Sequelize.col('ShortTermInvestment.created_at'), 'createdAt'],
			[Sequelize.col('ShortTermInvestment.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addShortTermInvestment = async (payload: CreateShortTermInvestmentInput): Promise<any> => {
	// Prepare payload data and add properties

	const shortTermInvestmentDefaultPayload = {
			investmentType: payload.investmentType ?? "Money Market Fund",
			amountInvested: payload.amountInvested ?? 0,
			investmentDate: payload.investmentDate ?? new Date(),
			maturityDate: payload.maturityDate ?? new Date(),
			interestRate: payload.interestRate ?? 0,
			expectedReturn: payload.expectedReturn ?? 0,
			status: payload.status ?? "Active"
	};
	const shortTermInvestment = await ShortTermInvestment.create({...payload, ...shortTermInvestmentDefaultPayload});

	return shortTermInvestment.get({ plain: true });
};

export const editShortTermInvestment = async (params: any): Promise<ShortTermInvestment | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const shortTermInvestment = await ShortTermInvestment.findOne({
		attributes: [
// legalEntityId, currencyId, investmentType, amountInvested, investmentDate, maturityDate, interestRate, expectedReturn, status
			[Sequelize.col('ShortTermInvestment.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('ShortTermInvestment.currency_id'), 'currencyId'],
			[Sequelize.col('ShortTermInvestment.investment_type'), 'investmentType'],
			[Sequelize.col('ShortTermInvestment.amount_invested'), 'amountInvested'],
			[Sequelize.col('ShortTermInvestment.investment_date'), 'investmentDate'],
			[Sequelize.col('ShortTermInvestment.maturity_date'), 'maturityDate'],
			[Sequelize.col('ShortTermInvestment.interest_rate'), 'interestRate'],
			[Sequelize.col('ShortTermInvestment.expected_return'), 'expectedReturn'],
			[Sequelize.col('ShortTermInvestment.status'), 'status'],
		],
		where: {
			investmentId : params.investmentId,
			...where,
		},
		
	});

	if (!shortTermInvestment) {
		return { errorCode: 'INVALID_SHORT_TERM_INVESTMENT_ID', message: 'Invalid shortTermInvestment ID' };
	}

	const shortTermInvestmentData = shortTermInvestment.get({ plain: true });
	return convertStringFieldsToNumbers(shortTermInvestmentData, ['amountInvested', 'interestRate', 'expectedReturn']) as ShortTermInvestment;
};

export const updateShortTermInvestment = async (params: any, payload: UpdateShortTermInvestmentInput): Promise<any> => {
	let where: any = {};

	const shortTermInvestment = await ShortTermInvestment.findOne({
		where: {
			investmentId : params.investmentId,
			...where,
		},
	});

	if (!shortTermInvestment) {
		return { errorCode: 'INVALID_SHORT_TERM_INVESTMENT_ID', message: 'Invalid shortTermInvestment ID' };
	}

	await shortTermInvestment.update(payload);

	return {
		message: 'ShortTermInvestment updated successfully',
		data: shortTermInvestment.get({ plain: true }),
	};
};

export const getShortTermInvestment = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const shortTermInvestment = await ShortTermInvestment.findOne({
		attributes: [
// investmentId, legalEntityId, currencyId, investmentType, amountInvested, investmentDate, maturityDate, interestRate, expectedReturn, status, createdAt, updatedAt
			[Sequelize.col('ShortTermInvestment.investment_id'), 'investmentId'],
			[Sequelize.col('ShortTermInvestment.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('ShortTermInvestment.currency_id'), 'currencyId'],
			[Sequelize.col('ShortTermInvestment.investment_type'), 'investmentType'],
			[Sequelize.col('ShortTermInvestment.amount_invested'), 'amountInvested'],
			[Sequelize.col('ShortTermInvestment.investment_date'), 'investmentDate'],
			[Sequelize.col('ShortTermInvestment.maturity_date'), 'maturityDate'],
			[Sequelize.col('ShortTermInvestment.interest_rate'), 'interestRate'],
			[Sequelize.col('ShortTermInvestment.expected_return'), 'expectedReturn'],
			[Sequelize.col('ShortTermInvestment.status'), 'status'],
			[Sequelize.col('ShortTermInvestment.created_at'), 'createdAt'],
			[Sequelize.col('ShortTermInvestment.updated_at'), 'updatedAt'],
		],
		where: {
			investmentId : params.investmentId,
			...where,
		},
		include: [...include],
		
	});

	if (!shortTermInvestment) {
		return { errorCode: 'INVALID_SHORT_TERM_INVESTMENT_ID', message: 'Invalid shortTermInvestment ID' };
	}

	return {
		data: shortTermInvestment.get({ plain: true }),
	};
};

export const deleteShortTermInvestment = async (params: any): Promise<any> => {
	let where: any = {};

	const shortTermInvestment = await ShortTermInvestment.findOne({
		where: {
			investmentId : params.investmentId,
			...where,
		},
	});

	if (!shortTermInvestment) {
		return { errorCode: 'INVALID_SHORT_TERM_INVESTMENT_ID', message: 'Invalid shortTermInvestment ID' };
	}

	await shortTermInvestment.destroy();

	return { messageCode: 'SHORT_TERM_INVESTMENT_DELETED_SUCCESSFULLY',  message: 'shortTermInvestment Deleted Successfully' };
};

