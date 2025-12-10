import { z } from "zod";

export const shortTermInvestmentQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const shortTermInvestmentParamValidator = z.object({
	investmentId: z.uuid("Invalid UUID format"),
});


export const createShortTermInvestmentPayloadValidator = z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	investmentType: z.string({error: "Investment Type is required"}),
	amountInvested: z.coerce.number({error: "Amount Invested is required"}),
	investmentDate: z.coerce.date({error: "Investment Date is required"}),
	maturityDate: z.coerce.date({error: "Maturity Date is required"}),
	interestRate: z.coerce.number().nullish(),
	expectedReturn: z.coerce.number().nullish(),
	status: z.string({error: "Status is required"}),
});


export const updateShortTermInvestmentPayloadValidator =  z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	investmentType: z.string({error: "Investment Type is required"}),
	amountInvested: z.coerce.number({error: "Amount Invested is required"}),
	investmentDate: z.coerce.date({error: "Investment Date is required"}),
	maturityDate: z.coerce.date({error: "Maturity Date is required"}),
	interestRate: z.coerce.number().nullish(),
	expectedReturn: z.coerce.number().nullish(),
	status: z.string({error: "Status is required"}),
});


