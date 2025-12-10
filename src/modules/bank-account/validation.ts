import { z } from "zod";
import { Op } from "sequelize";
import { BankAccount } from "../../models/bank-account";

export const bankAccountQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const bankAccountParamValidator = z.object({
	bankAccountId: z.uuid("Invalid UUID format"),
});


export const createBankAccountPayloadValidator = z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	accountNumber: z.string({error: "Account Number is required"}).refine(async (value) => {
				const existingBankAccount = await BankAccount.findOne({ where: { accountNumber: value } });
				return !existingBankAccount;
			}, "AccountNumber already exists"),
	bankName: z.string({error: "Bank Name is required"}),
	accountType: z.string({error: "Account Type is required"}),
	currentBalance: z.coerce.number({error: "Current Balance is required"}),
	isActive: z.coerce.boolean().refine(val => val === true || val === false, "Must be active or inactive"),
	bicSwift: z.string().nullish().or(z.literal('')),
	iban: z.string().nullish().or(z.literal('')),
	openingDate: z.coerce.date({error: "Opening Date is required"}),
});


export const updateBankAccountPayloadValidator = (bankAccountId: string) => z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	accountNumber: z.string({error: "Account Number is required"}).refine(async (value) => {
		const existingBankAccount = await BankAccount.findOne({ 
			where: { 
				accountNumber: value,
				bankAccountId:  { [Op.ne]: bankAccountId }
			} 
		});
		return !existingBankAccount;
	}, "AccountNumber already exists"),
	bankName: z.string({error: "Bank Name is required"}),
	accountType: z.string({error: "Account Type is required"}),
	currentBalance: z.coerce.number({error: "Current Balance is required"}),
	isActive: z.coerce.boolean().refine(val => val === true || val === false, "Must be active or inactive"),
	bicSwift: z.string().nullish().or(z.literal('')),
	iban: z.string().nullish().or(z.literal('')),
	openingDate: z.coerce.date({error: "Opening Date is required"}),
});


