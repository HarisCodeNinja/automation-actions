import { z } from "zod";
import { Op } from "sequelize";
import { CashPosition } from "../../models/cash-position";

export const cashPositionQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const cashPositionParamValidator = z.object({
	cashPositionId: z.uuid("Invalid UUID format"),
});


export const createCashPositionPayloadValidator = z.object({
	bankAccountId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	positionDate: z.coerce.date({error: "Position Date is required"}).refine(async (value) => {
				const existingCashPosition = await CashPosition.findOne({ where: { positionDate: value } });
				return !existingCashPosition;
			}, "PositionDate already exists"),
	openingBalance: z.coerce.number({error: "Opening Balance is required"}),
	totalDeposit: z.coerce.number({error: "Total Deposits is required"}),
	totalWithdrawal: z.coerce.number({error: "Total Withdrawals is required"}),
	closingBalance: z.coerce.number({error: "Closing Balance is required"}),
});


export const updateCashPositionPayloadValidator = (cashPositionId: string) => z.object({
	bankAccountId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	positionDate: z.coerce.date({error: "Position Date is required"}).refine(async (value) => {
		const existingCashPosition = await CashPosition.findOne({ 
			where: { 
				positionDate: value,
				cashPositionId:  { [Op.ne]: cashPositionId }
			} 
		});
		return !existingCashPosition;
	}, "PositionDate already exists"),
	openingBalance: z.coerce.number({error: "Opening Balance is required"}),
	totalDeposit: z.coerce.number({error: "Total Deposits is required"}),
	totalWithdrawal: z.coerce.number({error: "Total Withdrawals is required"}),
	closingBalance: z.coerce.number({error: "Closing Balance is required"}),
});


