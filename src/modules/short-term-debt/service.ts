import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { ShortTermDebt } from '../../models/short-term-debt';
import { LegalEntity } from '../../models/legal-entity';
import { Currency } from '../../models/currency';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateShortTermDebtInput, UpdateShortTermDebtInput, QueryShortTermDebtInput } from './types';

export const fetchShortTermDebtList = async (params: QueryShortTermDebtInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await ShortTermDebt.findAndCountAll({
		attributes: [
// debtId, legalEntityId, currencyId, debtType, amountBorrowed, borrowingDate, repaymentDate, interestRate, outstandingBalance, status, createdAt, updatedAt
			[Sequelize.col('ShortTermDebt.debt_id'), 'debtId'],
			[Sequelize.col('ShortTermDebt.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('ShortTermDebt.currency_id'), 'currencyId'],
			[Sequelize.col('ShortTermDebt.debt_type'), 'debtType'],
			[Sequelize.col('ShortTermDebt.amount_borrowed'), 'amountBorrowed'],
			[Sequelize.col('ShortTermDebt.borrowing_date'), 'borrowingDate'],
			[Sequelize.col('ShortTermDebt.repayment_date'), 'repaymentDate'],
			[Sequelize.col('ShortTermDebt.interest_rate'), 'interestRate'],
			[Sequelize.col('ShortTermDebt.outstanding_balance'), 'outstandingBalance'],
			[Sequelize.col('ShortTermDebt.status'), 'status'],
			[Sequelize.col('ShortTermDebt.created_at'), 'createdAt'],
			[Sequelize.col('ShortTermDebt.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addShortTermDebt = async (payload: CreateShortTermDebtInput): Promise<any> => {
	// Prepare payload data and add properties

	const shortTermDebtDefaultPayload = {
			debtType: payload.debtType ?? "Line of Credit",
			amountBorrowed: payload.amountBorrowed ?? 0,
			borrowingDate: payload.borrowingDate ?? new Date(),
			repaymentDate: payload.repaymentDate ?? new Date(),
			interestRate: payload.interestRate ?? 0,
			outstandingBalance: payload.outstandingBalance ?? 0,
			status: payload.status ?? "Active"
	};
	const shortTermDebt = await ShortTermDebt.create({...payload, ...shortTermDebtDefaultPayload});

	return shortTermDebt.get({ plain: true });
};

export const editShortTermDebt = async (params: any): Promise<ShortTermDebt | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const shortTermDebt = await ShortTermDebt.findOne({
		attributes: [
// legalEntityId, currencyId, debtType, amountBorrowed, borrowingDate, repaymentDate, interestRate, outstandingBalance, status
			[Sequelize.col('ShortTermDebt.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('ShortTermDebt.currency_id'), 'currencyId'],
			[Sequelize.col('ShortTermDebt.debt_type'), 'debtType'],
			[Sequelize.col('ShortTermDebt.amount_borrowed'), 'amountBorrowed'],
			[Sequelize.col('ShortTermDebt.borrowing_date'), 'borrowingDate'],
			[Sequelize.col('ShortTermDebt.repayment_date'), 'repaymentDate'],
			[Sequelize.col('ShortTermDebt.interest_rate'), 'interestRate'],
			[Sequelize.col('ShortTermDebt.outstanding_balance'), 'outstandingBalance'],
			[Sequelize.col('ShortTermDebt.status'), 'status'],
		],
		where: {
			debtId : params.debtId,
			...where,
		},
		
	});

	if (!shortTermDebt) {
		return { errorCode: 'INVALID_SHORT_TERM_DEBT_ID', message: 'Invalid shortTermDebt ID' };
	}

	const shortTermDebtData = shortTermDebt.get({ plain: true });
	return convertStringFieldsToNumbers(shortTermDebtData, ['amountBorrowed', 'interestRate', 'outstandingBalance']) as ShortTermDebt;
};

export const updateShortTermDebt = async (params: any, payload: UpdateShortTermDebtInput): Promise<any> => {
	let where: any = {};

	const shortTermDebt = await ShortTermDebt.findOne({
		where: {
			debtId : params.debtId,
			...where,
		},
	});

	if (!shortTermDebt) {
		return { errorCode: 'INVALID_SHORT_TERM_DEBT_ID', message: 'Invalid shortTermDebt ID' };
	}

	await shortTermDebt.update(payload);

	return {
		message: 'ShortTermDebt updated successfully',
		data: shortTermDebt.get({ plain: true }),
	};
};

export const getShortTermDebt = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const shortTermDebt = await ShortTermDebt.findOne({
		attributes: [
// debtId, legalEntityId, currencyId, debtType, amountBorrowed, borrowingDate, repaymentDate, interestRate, outstandingBalance, status, createdAt, updatedAt
			[Sequelize.col('ShortTermDebt.debt_id'), 'debtId'],
			[Sequelize.col('ShortTermDebt.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('ShortTermDebt.currency_id'), 'currencyId'],
			[Sequelize.col('ShortTermDebt.debt_type'), 'debtType'],
			[Sequelize.col('ShortTermDebt.amount_borrowed'), 'amountBorrowed'],
			[Sequelize.col('ShortTermDebt.borrowing_date'), 'borrowingDate'],
			[Sequelize.col('ShortTermDebt.repayment_date'), 'repaymentDate'],
			[Sequelize.col('ShortTermDebt.interest_rate'), 'interestRate'],
			[Sequelize.col('ShortTermDebt.outstanding_balance'), 'outstandingBalance'],
			[Sequelize.col('ShortTermDebt.status'), 'status'],
			[Sequelize.col('ShortTermDebt.created_at'), 'createdAt'],
			[Sequelize.col('ShortTermDebt.updated_at'), 'updatedAt'],
		],
		where: {
			debtId : params.debtId,
			...where,
		},
		include: [...include],
		
	});

	if (!shortTermDebt) {
		return { errorCode: 'INVALID_SHORT_TERM_DEBT_ID', message: 'Invalid shortTermDebt ID' };
	}

	return {
		data: shortTermDebt.get({ plain: true }),
	};
};

export const deleteShortTermDebt = async (params: any): Promise<any> => {
	let where: any = {};

	const shortTermDebt = await ShortTermDebt.findOne({
		where: {
			debtId : params.debtId,
			...where,
		},
	});

	if (!shortTermDebt) {
		return { errorCode: 'INVALID_SHORT_TERM_DEBT_ID', message: 'Invalid shortTermDebt ID' };
	}

	await shortTermDebt.destroy();

	return { messageCode: 'SHORT_TERM_DEBT_DELETED_SUCCESSFULLY',  message: 'shortTermDebt Deleted Successfully' };
};

