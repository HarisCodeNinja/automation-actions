import { z } from "zod";
import { Op } from "sequelize";
import { LegalEntity } from "../../models/legal-entity";

export const legalEntityQueryValidator = z.object({
	page: z.coerce.number().optional().nullable(),
	pageSize: z.coerce.number().optional().nullable(),
});


export const legalEntityParamValidator = z.object({
	legalEntityId: z.uuid("Invalid UUID format"),
});


export const createLegalEntityPayloadValidator = z.object({
	entityName: z.string({error: "Entity Name is required"}).refine(async (value) => {
				const existingLegalEntity = await LegalEntity.findOne({ where: { entityName: value } });
				return !existingLegalEntity;
			}, "EntityName already exists"),
	country: z.string({error: "Country is required"}),
	taxId: z.string().refine(async (value) => {
				const existingLegalEntity = await LegalEntity.findOne({ where: { taxId: value } });
				return !existingLegalEntity;
			}, "TaxId already exists").nullish().or(z.literal('')),
	address: z.string().nullish().or(z.literal('')),
	contactPerson: z.string().nullish().or(z.literal('')),
	contactEmail: z.email("Invalid email format").nullish().or(z.literal('')),
});


export const updateLegalEntityPayloadValidator = (legalEntityId: string) => z.object({
	entityName: z.string({error: "Entity Name is required"}).refine(async (value) => {
		const existingLegalEntity = await LegalEntity.findOne({ 
			where: { 
				entityName: value,
				legalEntityId:  { [Op.ne]: legalEntityId }
			} 
		});
		return !existingLegalEntity;
	}, "EntityName already exists"),
	country: z.string({error: "Country is required"}),
	taxId: z.string().refine(async (value) => {
		const existingLegalEntity = await LegalEntity.findOne({ 
			where: { 
				taxId: value,
				legalEntityId:  { [Op.ne]: legalEntityId }
			} 
		});
		return !existingLegalEntity;
	}, "TaxId already exists").nullish().or(z.literal('')),
	address: z.string().nullish().or(z.literal('')),
	contactPerson: z.string().nullish().or(z.literal('')),
	contactEmail: z.email("Invalid email format").nullish().or(z.literal('')),
});


