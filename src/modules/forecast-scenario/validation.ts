import { z } from "zod";
import { Op } from "sequelize";
import { ForecastScenario } from "../../models/forecast-scenario";

export const forecastScenarioQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const forecastScenarioParamValidator = z.object({
	forecastScenarioId: z.uuid("Invalid UUID format"),
});


export const createForecastScenarioPayloadValidator = z.object({
	scenarioName: z.string({error: "Scenario Name is required"}).refine(async (value) => {
				const existingForecastScenario = await ForecastScenario.findOne({ where: { scenarioName: value } });
				return !existingForecastScenario;
			}, "ScenarioName already exists"),
	startDate: z.coerce.date({error: "Start Date is required"}),
	endDate: z.coerce.date({error: "End Date is required"}),
	description: z.string().nullish().or(z.literal('')),
	status: z.string({error: "Status is required"}),
	createdBy: z.uuid("Invalid UUID format"),
	finalizedBy: z.uuid("Invalid UUID format").nullish(),
	finalizedDate: z.coerce.date().nullish(),
});


export const updateForecastScenarioPayloadValidator = (forecastScenarioId: string) => z.object({
	scenarioName: z.string({error: "Scenario Name is required"}).refine(async (value) => {
		const existingForecastScenario = await ForecastScenario.findOne({ 
			where: { 
				scenarioName: value,
				forecastScenarioId:  { [Op.ne]: forecastScenarioId }
			} 
		});
		return !existingForecastScenario;
	}, "ScenarioName already exists"),
	startDate: z.coerce.date({error: "Start Date is required"}),
	endDate: z.coerce.date({error: "End Date is required"}),
	description: z.string().nullish().or(z.literal('')),
	status: z.string({error: "Status is required"}),
	createdBy: z.uuid("Invalid UUID format"),
	finalizedBy: z.uuid("Invalid UUID format").nullish(),
	finalizedDate: z.coerce.date().nullish(),
});


