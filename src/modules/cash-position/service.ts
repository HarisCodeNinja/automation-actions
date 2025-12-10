import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { CashPosition } from '../../models/cash-position';
import { BankAccount } from '../../models/bank-account';
import { Currency } from '../../models/currency';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateCashPositionInput, UpdateCashPositionInput, QueryCashPositionInput } from './types';

export const fetchCashPositionList = async (params: QueryCashPositionInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await CashPosition.findAndCountAll({
		attributes: [
// cashPositionId, bankAccountId, currencyId, positionDate, openingBalance, totalDeposits, totalWithdrawals, closingBalance, createdAt, updatedAt
			[Sequelize.col('CashPosition.cash_position_id'), 'cashPositionId'],
			[Sequelize.col('CashPosition.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('CashPosition.currency_id'), 'currencyId'],
			[Sequelize.col('CashPosition.position_date'), 'positionDate'],
			[Sequelize.col('CashPosition.opening_balance'), 'openingBalance'],
			[Sequelize.col('CashPosition.total_deposit'), 'totalDeposit'],
			[Sequelize.col('CashPosition.total_withdrawal'), 'totalWithdrawal'],
			[Sequelize.col('CashPosition.closing_balance'), 'closingBalance'],
			[Sequelize.col('CashPosition.created_at'), 'createdAt'],
			[Sequelize.col('CashPosition.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addCashPosition = async (payload: CreateCashPositionInput): Promise<any> => {
	// Prepare payload data and add properties

	const cashPositionDefaultPayload = {
			positionDate: payload.positionDate ?? new Date(),
			openingBalance: payload.openingBalance ?? 0,
			totalDeposit: payload.totalDeposit ?? 0,
			totalWithdrawal: payload.totalWithdrawal ?? 0,
			closingBalance: payload.closingBalance ?? 0
	};
	const cashPosition = await CashPosition.create({...payload, ...cashPositionDefaultPayload});

	return cashPosition.get({ plain: true });
};

export const editCashPosition = async (params: any): Promise<CashPosition | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const cashPosition = await CashPosition.findOne({
		attributes: [
// bankAccountId, currencyId, positionDate, openingBalance, totalDeposits, totalWithdrawals, closingBalance
			[Sequelize.col('CashPosition.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('CashPosition.currency_id'), 'currencyId'],
			[Sequelize.col('CashPosition.position_date'), 'positionDate'],
			[Sequelize.col('CashPosition.opening_balance'), 'openingBalance'],
			[Sequelize.col('CashPosition.total_deposit'), 'totalDeposit'],
			[Sequelize.col('CashPosition.total_withdrawal'), 'totalWithdrawal'],
			[Sequelize.col('CashPosition.closing_balance'), 'closingBalance'],
		],
		where: {
			cashPositionId : params.cashPositionId,
			...where,
		},
		
	});

	if (!cashPosition) {
		return { errorCode: 'INVALID_CASH_POSITION_ID', message: 'Invalid cashPosition ID' };
	}

	const cashPositionData = cashPosition.get({ plain: true });
	return convertStringFieldsToNumbers(cashPositionData, ['openingBalance', 'totalDeposit', 'totalWithdrawal', 'closingBalance']) as CashPosition;
};

export const updateCashPosition = async (params: any, payload: UpdateCashPositionInput): Promise<any> => {
	let where: any = {};

	const cashPosition = await CashPosition.findOne({
		where: {
			cashPositionId : params.cashPositionId,
			...where,
		},
	});

	if (!cashPosition) {
		return { errorCode: 'INVALID_CASH_POSITION_ID', message: 'Invalid cashPosition ID' };
	}

	await cashPosition.update(payload);

	return {
		message: 'CashPosition updated successfully',
		data: cashPosition.get({ plain: true }),
	};
};

export const getCashPosition = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const cashPosition = await CashPosition.findOne({
		attributes: [
// cashPositionId, bankAccountId, currencyId, positionDate, openingBalance, totalDeposits, totalWithdrawals, closingBalance, createdAt, updatedAt
			[Sequelize.col('CashPosition.cash_position_id'), 'cashPositionId'],
			[Sequelize.col('CashPosition.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('CashPosition.currency_id'), 'currencyId'],
			[Sequelize.col('CashPosition.position_date'), 'positionDate'],
			[Sequelize.col('CashPosition.opening_balance'), 'openingBalance'],
			[Sequelize.col('CashPosition.total_deposit'), 'totalDeposit'],
			[Sequelize.col('CashPosition.total_withdrawal'), 'totalWithdrawal'],
			[Sequelize.col('CashPosition.closing_balance'), 'closingBalance'],
			[Sequelize.col('CashPosition.created_at'), 'createdAt'],
			[Sequelize.col('CashPosition.updated_at'), 'updatedAt'],
		],
		where: {
			cashPositionId : params.cashPositionId,
			...where,
		},
		include: [...include],
		
	});

	if (!cashPosition) {
		return { errorCode: 'INVALID_CASH_POSITION_ID', message: 'Invalid cashPosition ID' };
	}

	return {
		data: cashPosition.get({ plain: true }),
	};
};

export const deleteCashPosition = async (params: any): Promise<any> => {
	let where: any = {};

	const cashPosition = await CashPosition.findOne({
		where: {
			cashPositionId : params.cashPositionId,
			...where,
		},
	});

	if (!cashPosition) {
		return { errorCode: 'INVALID_CASH_POSITION_ID', message: 'Invalid cashPosition ID' };
	}

	await cashPosition.destroy();

	return { messageCode: 'CASH_POSITION_DELETED_SUCCESSFULLY',  message: 'cashPosition Deleted Successfully' };
};

