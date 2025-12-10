import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { Currency } from '../../models/currency';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateCurrencyInput, UpdateCurrencyInput, QueryCurrencyInput } from './types';

export const fetchCurrencyList = async (params: QueryCurrencyInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await Currency.findAndCountAll({
		attributes: [
// currencyId, currencyCode, currencyName, symbol, exchangeRateToBase, createdAt, updatedAt
			[Sequelize.col('Currency.currency_id'), 'currencyId'],
			[Sequelize.col('Currency.currency_code'), 'currencyCode'],
			[Sequelize.col('Currency.currency_name'), 'currencyName'],
			[Sequelize.col('Currency.symbol'), 'symbol'],
			[Sequelize.col('Currency.exchange_rate_to_base'), 'exchangeRateToBase'],
			[Sequelize.col('Currency.created_at'), 'createdAt'],
			[Sequelize.col('Currency.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addCurrency = async (payload: CreateCurrencyInput): Promise<any> => {
	// Prepare payload data and add properties

	const currencyDefaultPayload = {
			exchangeRateToBase: payload.exchangeRateToBase ?? 1
	};
	const currency = await Currency.create({...payload, ...currencyDefaultPayload});

	return currency.get({ plain: true });
};

export const editCurrency = async (params: any): Promise<Currency | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const currency = await Currency.findOne({
		attributes: [
// currencyCode, currencyName, symbol, exchangeRateToBase
			[Sequelize.col('Currency.currency_code'), 'currencyCode'],
			[Sequelize.col('Currency.currency_name'), 'currencyName'],
			[Sequelize.col('Currency.symbol'), 'symbol'],
			[Sequelize.col('Currency.exchange_rate_to_base'), 'exchangeRateToBase'],
		],
		where: {
			currencyId : params.currencyId,
			...where,
		},
		
	});

	if (!currency) {
		return { errorCode: 'INVALID_CURRENCY_ID', message: 'Invalid currency ID' };
	}

	const currencyData = currency.get({ plain: true });
	return convertStringFieldsToNumbers(currencyData, ['exchangeRateToBase']) as Currency;
};

export const updateCurrency = async (params: any, payload: UpdateCurrencyInput): Promise<any> => {
	let where: any = {};

	const currency = await Currency.findOne({
		where: {
			currencyId : params.currencyId,
			...where,
		},
	});

	if (!currency) {
		return { errorCode: 'INVALID_CURRENCY_ID', message: 'Invalid currency ID' };
	}

	await currency.update(payload);

	return {
		message: 'Currency updated successfully',
		data: currency.get({ plain: true }),
	};
};

export const getCurrency = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const currency = await Currency.findOne({
		attributes: [
// currencyId, currencyCode, currencyName, symbol, exchangeRateToBase, createdAt, updatedAt
			[Sequelize.col('Currency.currency_id'), 'currencyId'],
			[Sequelize.col('Currency.currency_code'), 'currencyCode'],
			[Sequelize.col('Currency.currency_name'), 'currencyName'],
			[Sequelize.col('Currency.symbol'), 'symbol'],
			[Sequelize.col('Currency.exchange_rate_to_base'), 'exchangeRateToBase'],
			[Sequelize.col('Currency.created_at'), 'createdAt'],
			[Sequelize.col('Currency.updated_at'), 'updatedAt'],
		],
		where: {
			currencyId : params.currencyId,
			...where,
		},
		include: [...include],
		
	});

	if (!currency) {
		return { errorCode: 'INVALID_CURRENCY_ID', message: 'Invalid currency ID' };
	}

	return {
		data: currency.get({ plain: true }),
	};
};

export const deleteCurrency = async (params: any): Promise<any> => {
	let where: any = {};

	const currency = await Currency.findOne({
		where: {
			currencyId : params.currencyId,
			...where,
		},
	});

	if (!currency) {
		return { errorCode: 'INVALID_CURRENCY_ID', message: 'Invalid currency ID' };
	}

	await currency.destroy();

	return { messageCode: 'CURRENCY_DELETED_SUCCESSFULLY',  message: 'currency Deleted Successfully' };
};

