import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { Transaction } from '../../models/transaction';
import { BankAccount } from '../../models/bank-account';
import { Currency } from '../../models/currency';
import { User } from '../../models/user';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateTransactionInput, UpdateTransactionInput, QueryTransactionInput } from './types';

export const fetchTransactionList = async (params: QueryTransactionInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await Transaction.findAndCountAll({
		attributes: [
// transactionId, bankAccountId, currencyId, transactionType, amount, transactionDate, description, referenceNumber, status, relatedTransactionId, approvedById, approvalDate, createdAt, updatedAt
			[Sequelize.col('Transaction.transaction_id'), 'transactionId'],
			[Sequelize.col('Transaction.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('Transaction.currency_id'), 'currencyId'],
			[Sequelize.col('Transaction.transaction_type'), 'transactionType'],
			[Sequelize.col('Transaction.amount'), 'amount'],
			[Sequelize.col('Transaction.transaction_date'), 'transactionDate'],
			[Sequelize.col('Transaction.description'), 'description'],
			[Sequelize.col('Transaction.reference_number'), 'referenceNumber'],
			[Sequelize.col('Transaction.status'), 'status'],
			[Sequelize.col('Transaction.related_transaction_id'), 'relatedTransactionId'],
			[Sequelize.col('Transaction.approved_by'), 'approvedBy'],
			[Sequelize.col('Transaction.approval_date'), 'approvalDate'],
			[Sequelize.col('Transaction.created_at'), 'createdAt'],
			[Sequelize.col('Transaction.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addTransaction = async (payload: CreateTransactionInput): Promise<any> => {
	// Prepare payload data and add properties

	const transactionDefaultPayload = {
			transactionType: payload.transactionType ?? "Deposit",
			amount: payload.amount ?? 0,
			transactionDate: payload.transactionDate ?? new Date(),
			status: payload.status ?? "Pending",
			approvalDate: payload.approvalDate ?? new Date()
	};
	const transaction = await Transaction.create({...payload, ...transactionDefaultPayload});

	const result = transaction.get({ plain: true }) as Record<string, unknown>;
	const paymentRedirectUrl = (transaction as any).getDataValue?.(
		'paymentRedirectUrl',
	) as string | undefined;

	if (paymentRedirectUrl) {
		result.paymentRedirectUrl = paymentRedirectUrl;
	}

	return result;
};

export const editTransaction = async (params: any): Promise<Transaction | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const transaction = await Transaction.findOne({
		attributes: [
// bankAccountId, currencyId, transactionType, amount, transactionDate, description, referenceNumber, status, relatedTransactionId, approvedById, approvalDate
			[Sequelize.col('Transaction.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('Transaction.currency_id'), 'currencyId'],
			[Sequelize.col('Transaction.transaction_type'), 'transactionType'],
			[Sequelize.col('Transaction.amount'), 'amount'],
			[Sequelize.col('Transaction.transaction_date'), 'transactionDate'],
			[Sequelize.col('Transaction.description'), 'description'],
			[Sequelize.col('Transaction.reference_number'), 'referenceNumber'],
			[Sequelize.col('Transaction.status'), 'status'],
			[Sequelize.col('Transaction.related_transaction_id'), 'relatedTransactionId'],
			[Sequelize.col('Transaction.approved_by'), 'approvedBy'],
			[Sequelize.col('Transaction.approval_date'), 'approvalDate'],
		],
		where: {
			transactionId : params.transactionId,
			...where,
		},
		
	});

	if (!transaction) {
		return { errorCode: 'INVALID_TRANSACTION_ID', message: 'Invalid transaction ID' };
	}

	const transactionData = transaction.get({ plain: true });
	return convertStringFieldsToNumbers(transactionData, ['amount']) as Transaction;
};

export const updateTransaction = async (params: any, payload: UpdateTransactionInput): Promise<any> => {
	let where: any = {};

	const transaction = await Transaction.findOne({
		where: {
			transactionId : params.transactionId,
			...where,
		},
	});

	if (!transaction) {
		return { errorCode: 'INVALID_TRANSACTION_ID', message: 'Invalid transaction ID' };
	}

	await transaction.update(payload);

	return {
		message: 'Transaction updated successfully',
		data: transaction.get({ plain: true }),
	};
};

export const getTransaction = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const transaction = await Transaction.findOne({
		attributes: [
// transactionId, bankAccountId, currencyId, transactionType, amount, transactionDate, description, referenceNumber, status, relatedTransactionId, approvedById, approvalDate, createdAt, updatedAt
			[Sequelize.col('Transaction.transaction_id'), 'transactionId'],
			[Sequelize.col('Transaction.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('Transaction.currency_id'), 'currencyId'],
			[Sequelize.col('Transaction.transaction_type'), 'transactionType'],
			[Sequelize.col('Transaction.amount'), 'amount'],
			[Sequelize.col('Transaction.transaction_date'), 'transactionDate'],
			[Sequelize.col('Transaction.description'), 'description'],
			[Sequelize.col('Transaction.reference_number'), 'referenceNumber'],
			[Sequelize.col('Transaction.status'), 'status'],
			[Sequelize.col('Transaction.related_transaction_id'), 'relatedTransactionId'],
			[Sequelize.col('Transaction.approved_by'), 'approvedBy'],
			[Sequelize.col('Transaction.approval_date'), 'approvalDate'],
			[Sequelize.col('Transaction.created_at'), 'createdAt'],
			[Sequelize.col('Transaction.updated_at'), 'updatedAt'],
		],
		where: {
			transactionId : params.transactionId,
			...where,
		},
		include: [...include],
		
	});

	if (!transaction) {
		return { errorCode: 'INVALID_TRANSACTION_ID', message: 'Invalid transaction ID' };
	}

	return {
		data: transaction.get({ plain: true }),
	};
};

export const deleteTransaction = async (params: any): Promise<any> => {
	let where: any = {};

	const transaction = await Transaction.findOne({
		where: {
			transactionId : params.transactionId,
			...where,
		},
	});

	if (!transaction) {
		return { errorCode: 'INVALID_TRANSACTION_ID', message: 'Invalid transaction ID' };
	}

	await transaction.destroy();

	return { messageCode: 'TRANSACTION_DELETED_SUCCESSFULLY',  message: 'transaction Deleted Successfully' };
};
