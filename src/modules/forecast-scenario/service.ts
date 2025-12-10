import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { ForecastScenario } from '../../models/forecast-scenario';
import { User } from '../../models/user';


import { CreateForecastScenarioInput, UpdateForecastScenarioInput, QueryForecastScenarioInput } from './types';

export const fetchForecastScenarioList = async (params: QueryForecastScenarioInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await ForecastScenario.findAndCountAll({
		attributes: [
// forecastScenarioId, scenarioName, startDate, endDate, description, status, createdById, finalizedById, finalizedDate, createdAt, updatedAt
			[Sequelize.col('ForecastScenario.forecast_scenario_id'), 'forecastScenarioId'],
			[Sequelize.col('ForecastScenario.scenario_name'), 'scenarioName'],
			[Sequelize.col('ForecastScenario.start_date'), 'startDate'],
			[Sequelize.col('ForecastScenario.end_date'), 'endDate'],
			[Sequelize.col('ForecastScenario.description'), 'description'],
			[Sequelize.col('ForecastScenario.status'), 'status'],
			[Sequelize.col('ForecastScenario.created_by'), 'createdBy'],
			[Sequelize.col('ForecastScenario.finalized_by'), 'finalizedBy'],
			[Sequelize.col('ForecastScenario.finalized_date'), 'finalizedDate'],
			[Sequelize.col('ForecastScenario.created_at'), 'createdAt'],
			[Sequelize.col('ForecastScenario.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addForecastScenario = async (payload: CreateForecastScenarioInput): Promise<any> => {
	// Prepare payload data and add properties

	const forecastScenarioDefaultPayload = {
			startDate: payload.startDate ?? new Date(),
			endDate: payload.endDate ?? new Date(),
			status: payload.status ?? "Draft",
			finalizedDate: payload.finalizedDate ?? new Date()
	};
	const forecastScenario = await ForecastScenario.create({...payload, ...forecastScenarioDefaultPayload});

	return forecastScenario.get({ plain: true });
};

export const editForecastScenario = async (params: any): Promise<ForecastScenario | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const forecastScenario = await ForecastScenario.findOne({
		attributes: [
// scenarioName, startDate, endDate, description, status, createdById, finalizedById, finalizedDate
			[Sequelize.col('ForecastScenario.scenario_name'), 'scenarioName'],
			[Sequelize.col('ForecastScenario.start_date'), 'startDate'],
			[Sequelize.col('ForecastScenario.end_date'), 'endDate'],
			[Sequelize.col('ForecastScenario.description'), 'description'],
			[Sequelize.col('ForecastScenario.status'), 'status'],
			[Sequelize.col('ForecastScenario.created_by'), 'createdBy'],
			[Sequelize.col('ForecastScenario.finalized_by'), 'finalizedBy'],
			[Sequelize.col('ForecastScenario.finalized_date'), 'finalizedDate'],
		],
		where: {
			forecastScenarioId : params.forecastScenarioId,
			...where,
		},
		
	});

	if (!forecastScenario) {
		return { errorCode: 'INVALID_FORECAST_SCENARIO_ID', message: 'Invalid forecastScenario ID' };
	}

	return forecastScenario.get({ plain: true }) as ForecastScenario;
};

export const updateForecastScenario = async (params: any, payload: UpdateForecastScenarioInput): Promise<any> => {
	let where: any = {};

	const forecastScenario = await ForecastScenario.findOne({
		where: {
			forecastScenarioId : params.forecastScenarioId,
			...where,
		},
	});

	if (!forecastScenario) {
		return { errorCode: 'INVALID_FORECAST_SCENARIO_ID', message: 'Invalid forecastScenario ID' };
	}

	await forecastScenario.update(payload);

	return {
		message: 'ForecastScenario updated successfully',
		data: forecastScenario.get({ plain: true }),
	};
};

export const getForecastScenario = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const forecastScenario = await ForecastScenario.findOne({
		attributes: [
// forecastScenarioId, scenarioName, startDate, endDate, description, status, createdById, finalizedById, finalizedDate, createdAt, updatedAt
			[Sequelize.col('ForecastScenario.forecast_scenario_id'), 'forecastScenarioId'],
			[Sequelize.col('ForecastScenario.scenario_name'), 'scenarioName'],
			[Sequelize.col('ForecastScenario.start_date'), 'startDate'],
			[Sequelize.col('ForecastScenario.end_date'), 'endDate'],
			[Sequelize.col('ForecastScenario.description'), 'description'],
			[Sequelize.col('ForecastScenario.status'), 'status'],
			[Sequelize.col('ForecastScenario.created_by'), 'createdBy'],
			[Sequelize.col('ForecastScenario.finalized_by'), 'finalizedBy'],
			[Sequelize.col('ForecastScenario.finalized_date'), 'finalizedDate'],
			[Sequelize.col('ForecastScenario.created_at'), 'createdAt'],
			[Sequelize.col('ForecastScenario.updated_at'), 'updatedAt'],
		],
		where: {
			forecastScenarioId : params.forecastScenarioId,
			...where,
		},
		include: [...include],
		
	});

	if (!forecastScenario) {
		return { errorCode: 'INVALID_FORECAST_SCENARIO_ID', message: 'Invalid forecastScenario ID' };
	}

	return {
		data: forecastScenario.get({ plain: true }),
	};
};

export const deleteForecastScenario = async (params: any): Promise<any> => {
	let where: any = {};

	const forecastScenario = await ForecastScenario.findOne({
		where: {
			forecastScenarioId : params.forecastScenarioId,
			...where,
		},
	});

	if (!forecastScenario) {
		return { errorCode: 'INVALID_FORECAST_SCENARIO_ID', message: 'Invalid forecastScenario ID' };
	}

	await forecastScenario.destroy();

	return { messageCode: 'FORECAST_SCENARIO_DELETED_SUCCESSFULLY',  message: 'forecastScenario Deleted Successfully' };
};

