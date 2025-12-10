import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { ForecastDetail } from '../../models/forecast-detail';
import { ForecastScenario } from '../../models/forecast-scenario';
import { BankAccount } from '../../models/bank-account';
import { Currency } from '../../models/currency';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateForecastDetailInput, UpdateForecastDetailInput, QueryForecastDetailInput } from './types';

export const fetchForecastDetailList = async (params: QueryForecastDetailInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await ForecastDetail.findAndCountAll({
		attributes: [
// forecastDetailId, forecastScenarioId, bankAccountId, currencyId, forecastDate, forecastedAmount, forecastCategory, createdAt, updatedAt
			[Sequelize.col('ForecastDetail.forecast_detail_id'), 'forecastDetailId'],
			[Sequelize.col('ForecastDetail.forecast_scenario_id'), 'forecastScenarioId'],
			[Sequelize.col('ForecastDetail.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('ForecastDetail.currency_id'), 'currencyId'],
			[Sequelize.col('ForecastDetail.forecast_date'), 'forecastDate'],
			[Sequelize.col('ForecastDetail.forecasted_amount'), 'forecastedAmount'],
			[Sequelize.col('ForecastDetail.forecast_category'), 'forecastCategory'],
			[Sequelize.col('ForecastDetail.created_at'), 'createdAt'],
			[Sequelize.col('ForecastDetail.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addForecastDetail = async (payload: CreateForecastDetailInput): Promise<any> => {
	// Prepare payload data and add properties

	const forecastDetailDefaultPayload = {
			forecastDate: payload.forecastDate ?? new Date(),
			forecastedAmount: payload.forecastedAmount ?? 0,
			forecastCategory: payload.forecastCategory ?? "Operating"
	};
	const forecastDetail = await ForecastDetail.create({...payload, ...forecastDetailDefaultPayload});

	return forecastDetail.get({ plain: true });
};

export const editForecastDetail = async (params: any): Promise<ForecastDetail | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const forecastDetail = await ForecastDetail.findOne({
		attributes: [
// forecastScenarioId, bankAccountId, currencyId, forecastDate, forecastedAmount, forecastCategory
			[Sequelize.col('ForecastDetail.forecast_scenario_id'), 'forecastScenarioId'],
			[Sequelize.col('ForecastDetail.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('ForecastDetail.currency_id'), 'currencyId'],
			[Sequelize.col('ForecastDetail.forecast_date'), 'forecastDate'],
			[Sequelize.col('ForecastDetail.forecasted_amount'), 'forecastedAmount'],
			[Sequelize.col('ForecastDetail.forecast_category'), 'forecastCategory'],
		],
		where: {
			forecastDetailId : params.forecastDetailId,
			...where,
		},
		
	});

	if (!forecastDetail) {
		return { errorCode: 'INVALID_FORECAST_DETAIL_ID', message: 'Invalid forecastDetail ID' };
	}

	const forecastDetailData = forecastDetail.get({ plain: true });
	return convertStringFieldsToNumbers(forecastDetailData, ['forecastedAmount']) as ForecastDetail;
};

export const updateForecastDetail = async (params: any, payload: UpdateForecastDetailInput): Promise<any> => {
	let where: any = {};

	const forecastDetail = await ForecastDetail.findOne({
		where: {
			forecastDetailId : params.forecastDetailId,
			...where,
		},
	});

	if (!forecastDetail) {
		return { errorCode: 'INVALID_FORECAST_DETAIL_ID', message: 'Invalid forecastDetail ID' };
	}

	await forecastDetail.update(payload);

	return {
		message: 'ForecastDetail updated successfully',
		data: forecastDetail.get({ plain: true }),
	};
};

export const getForecastDetail = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const forecastDetail = await ForecastDetail.findOne({
		attributes: [
// forecastDetailId, forecastScenarioId, bankAccountId, currencyId, forecastDate, forecastedAmount, forecastCategory, createdAt, updatedAt
			[Sequelize.col('ForecastDetail.forecast_detail_id'), 'forecastDetailId'],
			[Sequelize.col('ForecastDetail.forecast_scenario_id'), 'forecastScenarioId'],
			[Sequelize.col('ForecastDetail.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('ForecastDetail.currency_id'), 'currencyId'],
			[Sequelize.col('ForecastDetail.forecast_date'), 'forecastDate'],
			[Sequelize.col('ForecastDetail.forecasted_amount'), 'forecastedAmount'],
			[Sequelize.col('ForecastDetail.forecast_category'), 'forecastCategory'],
			[Sequelize.col('ForecastDetail.created_at'), 'createdAt'],
			[Sequelize.col('ForecastDetail.updated_at'), 'updatedAt'],
		],
		where: {
			forecastDetailId : params.forecastDetailId,
			...where,
		},
		include: [...include],
		
	});

	if (!forecastDetail) {
		return { errorCode: 'INVALID_FORECAST_DETAIL_ID', message: 'Invalid forecastDetail ID' };
	}

	return {
		data: forecastDetail.get({ plain: true }),
	};
};

export const deleteForecastDetail = async (params: any): Promise<any> => {
	let where: any = {};

	const forecastDetail = await ForecastDetail.findOne({
		where: {
			forecastDetailId : params.forecastDetailId,
			...where,
		},
	});

	if (!forecastDetail) {
		return { errorCode: 'INVALID_FORECAST_DETAIL_ID', message: 'Invalid forecastDetail ID' };
	}

	await forecastDetail.destroy();

	return { messageCode: 'FORECAST_DETAIL_DELETED_SUCCESSFULLY',  message: 'forecastDetail Deleted Successfully' };
};

