import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { BankAccount } from '../../models/bank-account';
import { LegalEntity } from '../../models/legal-entity';
import { Currency } from '../../models/currency';
import { convertStringFieldsToNumbers } from '../../util/dataTransform';


import { CreateBankAccountInput, UpdateBankAccountInput, QueryBankAccountInput } from './types';

export const fetchBankAccountList = async (params: QueryBankAccountInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await BankAccount.findAndCountAll({
		attributes: [
// bankAccountId, legalEntityId, currencyId, accountNumber, bankName, accountType, currentBalance, isActive, bicSwift, iban, openingDate, createdAt, updatedAt
			[Sequelize.col('BankAccount.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('BankAccount.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('BankAccount.currency_id'), 'currencyId'],
			[Sequelize.col('BankAccount.account_number'), 'accountNumber'],
			[Sequelize.col('BankAccount.bank_name'), 'bankName'],
			[Sequelize.col('BankAccount.account_type'), 'accountType'],
			[Sequelize.col('BankAccount.current_balance'), 'currentBalance'],
			[Sequelize.col('BankAccount.is_active'), 'isActive'],
			[Sequelize.col('BankAccount.bic_swift'), 'bicSwift'],
			[Sequelize.col('BankAccount.iban'), 'iban'],
			[Sequelize.col('BankAccount.opening_date'), 'openingDate'],
			[Sequelize.col('BankAccount.created_at'), 'createdAt'],
			[Sequelize.col('BankAccount.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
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

export const addBankAccount = async (payload: CreateBankAccountInput): Promise<any> => {
	// Prepare payload data and add properties

	const bankAccountDefaultPayload = {
			accountType: payload.accountType ?? "Checking",
			currentBalance: payload.currentBalance ?? 0,
			isActive: payload.isActive ?? true,
			openingDate: payload.openingDate ?? new Date()
	};
	const bankAccount = await BankAccount.create({...payload, ...bankAccountDefaultPayload});

	return bankAccount.get({ plain: true });
};

export const editBankAccount = async (params: any): Promise<BankAccount | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const bankAccount = await BankAccount.findOne({
		attributes: [
// legalEntityId, currencyId, accountNumber, bankName, accountType, currentBalance, isActive, bicSwift, iban, openingDate
			[Sequelize.col('BankAccount.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('BankAccount.currency_id'), 'currencyId'],
			[Sequelize.col('BankAccount.account_number'), 'accountNumber'],
			[Sequelize.col('BankAccount.bank_name'), 'bankName'],
			[Sequelize.col('BankAccount.account_type'), 'accountType'],
			[Sequelize.col('BankAccount.current_balance'), 'currentBalance'],
			[Sequelize.col('BankAccount.is_active'), 'isActive'],
			[Sequelize.col('BankAccount.bic_swift'), 'bicSwift'],
			[Sequelize.col('BankAccount.iban'), 'iban'],
			[Sequelize.col('BankAccount.opening_date'), 'openingDate'],
		],
		where: {
			bankAccountId : params.bankAccountId,
			...where,
		},
		
	});

	if (!bankAccount) {
		return { errorCode: 'INVALID_BANK_ACCOUNT_ID', message: 'Invalid bankAccount ID' };
	}

	const bankAccountData = bankAccount.get({ plain: true });
	return convertStringFieldsToNumbers(bankAccountData, ['currentBalance']) as BankAccount;
};

export const updateBankAccount = async (params: any, payload: UpdateBankAccountInput): Promise<any> => {
	let where: any = {};

	const bankAccount = await BankAccount.findOne({
		where: {
			bankAccountId : params.bankAccountId,
			...where,
		},
	});

	if (!bankAccount) {
		return { errorCode: 'INVALID_BANK_ACCOUNT_ID', message: 'Invalid bankAccount ID' };
	}

	await bankAccount.update(payload);

	return {
		message: 'BankAccount updated successfully',
		data: bankAccount.get({ plain: true }),
	};
};

export const getBankAccount = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const bankAccount = await BankAccount.findOne({
		attributes: [
// bankAccountId, legalEntityId, currencyId, accountNumber, bankName, accountType, currentBalance, isActive, bicSwift, iban, openingDate, createdAt, updatedAt
			[Sequelize.col('BankAccount.bank_account_id'), 'bankAccountId'],
			[Sequelize.col('BankAccount.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('BankAccount.currency_id'), 'currencyId'],
			[Sequelize.col('BankAccount.account_number'), 'accountNumber'],
			[Sequelize.col('BankAccount.bank_name'), 'bankName'],
			[Sequelize.col('BankAccount.account_type'), 'accountType'],
			[Sequelize.col('BankAccount.current_balance'), 'currentBalance'],
			[Sequelize.col('BankAccount.is_active'), 'isActive'],
			[Sequelize.col('BankAccount.bic_swift'), 'bicSwift'],
			[Sequelize.col('BankAccount.iban'), 'iban'],
			[Sequelize.col('BankAccount.opening_date'), 'openingDate'],
			[Sequelize.col('BankAccount.created_at'), 'createdAt'],
			[Sequelize.col('BankAccount.updated_at'), 'updatedAt'],
		],
		where: {
			bankAccountId : params.bankAccountId,
			...where,
		},
		include: [...include],
		
	});

	if (!bankAccount) {
		return { errorCode: 'INVALID_BANK_ACCOUNT_ID', message: 'Invalid bankAccount ID' };
	}

	return {
		data: bankAccount.get({ plain: true }),
	};
};

export const deleteBankAccount = async (params: any): Promise<any> => {
	let where: any = {};

	const bankAccount = await BankAccount.findOne({
		where: {
			bankAccountId : params.bankAccountId,
			...where,
		},
	});

	if (!bankAccount) {
		return { errorCode: 'INVALID_BANK_ACCOUNT_ID', message: 'Invalid bankAccount ID' };
	}

	await bankAccount.destroy();

	return { messageCode: 'BANK_ACCOUNT_DELETED_SUCCESSFULLY',  message: 'bankAccount Deleted Successfully' };
};

