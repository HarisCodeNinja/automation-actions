import { z } from "zod";

export const shortTermDebtQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const shortTermDebtParamValidator = z.object({
	debtId: z.uuid("Invalid UUID format"),
});


export const createShortTermDebtPayloadValidator = z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	debtType: z.string({error: "Debt Type is required"}),
	amountBorrowed: z.coerce.number({error: "Amount Borrowed is required"}),
	borrowingDate: z.coerce.date({error: "Borrowing Date is required"}),
	repaymentDate: z.coerce.date({error: "Repayment Date is required"}),
	interestRate: z.coerce.number().nullish(),
	outstandingBalance: z.coerce.number({error: "Outstanding Balance is required"}),
	status: z.string({error: "Status is required"}),
});


export const updateShortTermDebtPayloadValidator =  z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	debtType: z.string({error: "Debt Type is required"}),
	amountBorrowed: z.coerce.number({error: "Amount Borrowed is required"}),
	borrowingDate: z.coerce.date({error: "Borrowing Date is required"}),
	repaymentDate: z.coerce.date({error: "Repayment Date is required"}),
	interestRate: z.coerce.number().nullish(),
	outstandingBalance: z.coerce.number({error: "Outstanding Balance is required"}),
	status: z.string({error: "Status is required"}),
});


