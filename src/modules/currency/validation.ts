import { z } from "zod";
import { Op } from "sequelize";
import { Currency } from "../../models/currency";

export const currencyQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const currencyParamValidator = z.object({
	currencyId: z.uuid("Invalid UUID format"),
});


export const createCurrencyPayloadValidator = z.object({
	currencyCode: z.string({error: "Currency Code is required"}).refine(async (value) => {
				const existingCurrency = await Currency.findOne({ where: { currencyCode: value } });
				return !existingCurrency;
			}, "CurrencyCode already exists"),
	currencyName: z.string({error: "Currency Name is required"}).refine(async (value) => {
				const existingCurrency = await Currency.findOne({ where: { currencyName: value } });
				return !existingCurrency;
			}, "CurrencyName already exists"),
	symbol: z.string().nullish().or(z.literal('')),
	exchangeRateToBase: z.coerce.number({error: "Exchange Rate To Base is required"}),
});


export const updateCurrencyPayloadValidator = (currencyId: string) => z.object({
	currencyCode: z.string({error: "Currency Code is required"}).refine(async (value) => {
		const existingCurrency = await Currency.findOne({ 
			where: { 
				currencyCode: value,
				currencyId:  { [Op.ne]: currencyId }
			} 
		});
		return !existingCurrency;
	}, "CurrencyCode already exists"),
	currencyName: z.string({error: "Currency Name is required"}).refine(async (value) => {
		const existingCurrency = await Currency.findOne({ 
			where: { 
				currencyName: value,
				currencyId:  { [Op.ne]: currencyId }
			} 
		});
		return !existingCurrency;
	}, "CurrencyName already exists"),
	symbol: z.string().nullish().or(z.literal('')),
	exchangeRateToBase: z.coerce.number({error: "Exchange Rate To Base is required"}),
});


