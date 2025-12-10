import { z } from "zod";

export const forecastDetailQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const forecastDetailParamValidator = z.object({
	forecastDetailId: z.uuid("Invalid UUID format"),
});


export const createForecastDetailPayloadValidator = z.object({
	forecastScenarioId: z.uuid("Invalid UUID format"),
	bankAccountId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	forecastDate: z.coerce.date({error: "Forecast Date is required"}),
	forecastedAmount: z.coerce.number({error: "Forecasted Amount is required"}),
	forecastCategory: z.string({error: "Forecast Category is required"}),
});


export const updateForecastDetailPayloadValidator =  z.object({
	forecastScenarioId: z.uuid("Invalid UUID format"),
	bankAccountId: z.uuid("Invalid UUID format"),
	currencyId: z.uuid("Invalid UUID format"),
	forecastDate: z.coerce.date({error: "Forecast Date is required"}),
	forecastedAmount: z.coerce.number({error: "Forecasted Amount is required"}),
	forecastCategory: z.string({error: "Forecast Category is required"}),
});


