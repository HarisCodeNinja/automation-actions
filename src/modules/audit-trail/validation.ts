import { z } from "zod";

export const auditTrailQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const auditTrailParamValidator = z.object({
	auditTrailId: z.uuid("Invalid UUID format"),
});


export const createAuditTrailPayloadValidator = z.object({
	userId: z.uuid("Invalid UUID format").nullish(),
	actionType: z.string({error: "Action Type is required"}),
	tableName: z.string({error: "Table Name is required"}),
	recordId: z.string().nullish().or(z.literal('')),
	oldValue: z.any().nullish(),
	newValue: z.any().nullish(),
});


export const updateAuditTrailPayloadValidator =  z.object({
	userId: z.uuid("Invalid UUID format").nullish(),
	actionType: z.string({error: "Action Type is required"}),
	tableName: z.string({error: "Table Name is required"}),
	recordId: z.string().nullish().or(z.literal('')),
	oldValue: z.any().nullish(),
	newValue: z.any().nullish(),
});


