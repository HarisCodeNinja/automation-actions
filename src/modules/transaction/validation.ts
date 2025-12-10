import { z } from "zod";
import { Op } from "sequelize";
import { Transaction } from "../../models/transaction";

export const transactionQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const transactionParamValidator = z.object({
	transactionId: z.uuid("Invalid UUID format"),
});


export const createTransactionPayloadValidator = z.object({
	bankAccountId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	transactionType: z.string({error: "Transaction Type is required"}),
	amount: z.coerce.number({error: "Amount is required"}),
	transactionDate: z.coerce.date({error: "Transaction Date is required"}),
	description: z.string().nullish().or(z.literal('')),
	referenceNumber: z.string().refine(async (value) => {
				const existingTransaction = await Transaction.findOne({ where: { referenceNumber: value } });
				return !existingTransaction;
			}, "ReferenceNumber already exists").nullish().or(z.literal('')),
	status: z.string({error: "Status is required"}),
	relatedTransactionId: z.uuid("Invalid UUID format").nullish(),
	approvedBy: z.uuid("Invalid UUID format").nullish(),
	approvalDate: z.coerce.date().nullish(),
});


export const updateTransactionPayloadValidator = (transactionId: string) => z.object({
	bankAccountId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	transactionType: z.string({error: "Transaction Type is required"}),
	amount: z.coerce.number({error: "Amount is required"}),
	transactionDate: z.coerce.date({error: "Transaction Date is required"}),
	description: z.string().nullish().or(z.literal('')),
	referenceNumber: z.string().refine(async (value) => {
		const existingTransaction = await Transaction.findOne({ 
			where: { 
				referenceNumber: value,
				transactionId:  { [Op.ne]: transactionId }
			} 
		});
		return !existingTransaction;
	}, "ReferenceNumber already exists").nullish().or(z.literal('')),
	status: z.string({error: "Status is required"}),
	relatedTransactionId: z.uuid("Invalid UUID format").nullish(),
	approvedBy: z.uuid("Invalid UUID format").nullish(),
	approvalDate: z.coerce.date().nullish(),
});


