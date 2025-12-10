import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { LegalEntity } from '../../models/legal-entity';


import { CreateLegalEntityInput, UpdateLegalEntityInput, QueryLegalEntityInput } from './types';

export const fetchLegalEntityList = async (params: QueryLegalEntityInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await LegalEntity.findAndCountAll({
		attributes: [
// legalEntityId, entityName, country, taxId, address, contactPerson, contactEmail, createdAt, updatedAt
			[Sequelize.col('LegalEntity.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('LegalEntity.entity_name'), 'entityName'],
			[Sequelize.col('LegalEntity.country'), 'country'],
			[Sequelize.col('LegalEntity.tax_id'), 'taxId'],
			[Sequelize.col('LegalEntity.address'), 'address'],
			[Sequelize.col('LegalEntity.contact_person'), 'contactPerson'],
			[Sequelize.col('LegalEntity.contact_email'), 'contactEmail'],
			[Sequelize.col('LegalEntity.created_at'), 'createdAt'],
			[Sequelize.col('LegalEntity.updated_at'), 'updatedAt'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
};

export const selectLegalEntity = async () => {

	const results = await LegalEntity.findAll({
		attributes: [
			[Sequelize.col('LegalEntity.legal_entity_id'), 'value'],
			[Sequelize.col('LegalEntity.entity_name'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};

export const addLegalEntity = async (payload: CreateLegalEntityInput): Promise<any> => {
	// Prepare payload data and add properties

	const legalEntity = await LegalEntity.create(payload);

	return legalEntity.get({ plain: true });
};

export const editLegalEntity = async (params: any): Promise<LegalEntity | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const legalEntity = await LegalEntity.findOne({
		attributes: [
// entityName, country, taxId, address, contactPerson, contactEmail
			[Sequelize.col('LegalEntity.entity_name'), 'entityName'],
			[Sequelize.col('LegalEntity.country'), 'country'],
			[Sequelize.col('LegalEntity.tax_id'), 'taxId'],
			[Sequelize.col('LegalEntity.address'), 'address'],
			[Sequelize.col('LegalEntity.contact_person'), 'contactPerson'],
			[Sequelize.col('LegalEntity.contact_email'), 'contactEmail'],
		],
		where: {
			legalEntityId : params.legalEntityId,
			...where,
		},
		
	});

	if (!legalEntity) {
		return { errorCode: 'INVALID_LEGAL_ENTITY_ID', message: 'Invalid legalEntity ID' };
	}

	return legalEntity.get({ plain: true }) as LegalEntity;
};

export const updateLegalEntity = async (params: any, payload: UpdateLegalEntityInput): Promise<any> => {
	let where: any = {};

	const legalEntity = await LegalEntity.findOne({
		where: {
			legalEntityId : params.legalEntityId,
			...where,
		},
	});

	if (!legalEntity) {
		return { errorCode: 'INVALID_LEGAL_ENTITY_ID', message: 'Invalid legalEntity ID' };
	}

	await legalEntity.update(payload);

	return {
		message: 'LegalEntity updated successfully',
		data: legalEntity.get({ plain: true }),
	};
};

export const getLegalEntity = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const legalEntity = await LegalEntity.findOne({
		attributes: [
// legalEntityId, entityName, country, taxId, address, contactPerson, contactEmail, createdAt, updatedAt
			[Sequelize.col('LegalEntity.legal_entity_id'), 'legalEntityId'],
			[Sequelize.col('LegalEntity.entity_name'), 'entityName'],
			[Sequelize.col('LegalEntity.country'), 'country'],
			[Sequelize.col('LegalEntity.tax_id'), 'taxId'],
			[Sequelize.col('LegalEntity.address'), 'address'],
			[Sequelize.col('LegalEntity.contact_person'), 'contactPerson'],
			[Sequelize.col('LegalEntity.contact_email'), 'contactEmail'],
			[Sequelize.col('LegalEntity.created_at'), 'createdAt'],
			[Sequelize.col('LegalEntity.updated_at'), 'updatedAt'],
		],
		where: {
			legalEntityId : params.legalEntityId,
			...where,
		},
		include: [...include],
		
	});

	if (!legalEntity) {
		return { errorCode: 'INVALID_LEGAL_ENTITY_ID', message: 'Invalid legalEntity ID' };
	}

	return {
		data: legalEntity.get({ plain: true }),
	};
};

export const deleteLegalEntity = async (params: any): Promise<any> => {
	let where: any = {};

	const legalEntity = await LegalEntity.findOne({
		where: {
			legalEntityId : params.legalEntityId,
			...where,
		},
	});

	if (!legalEntity) {
		return { errorCode: 'INVALID_LEGAL_ENTITY_ID', message: 'Invalid legalEntity ID' };
	}

	await legalEntity.destroy();

	return { messageCode: 'LEGAL_ENTITY_DELETED_SUCCESSFULLY',  message: 'legalEntity Deleted Successfully' };
};

