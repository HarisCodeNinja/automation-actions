import { Op, Sequelize, fn, BaseError } from 'sequelize';
import { AuditTrail } from '../../models/audit-trail';
import { User } from '../../models/user';


import { CreateAuditTrailInput, UpdateAuditTrailInput, QueryAuditTrailInput } from './types';

export const fetchAuditTrailList = async (params: QueryAuditTrailInput) => {
	const pageSize = Math.min(params.pageSize || 10, 1000);
	const curPage = params.page || 0;

	const { count, rows } = await AuditTrail.findAndCountAll({
		attributes: [
// auditTrailId, userId, actionType, tableName, recordId, oldValue, newValue, timestamp, ipAddress
			[Sequelize.col('AuditTrail.audit_trail_id'), 'auditTrailId'],
			[Sequelize.col('AuditTrail.user_id'), 'userId'],
			[Sequelize.col('AuditTrail.action_type'), 'actionType'],
			[Sequelize.col('AuditTrail.table_name'), 'tableName'],
			[Sequelize.col('AuditTrail.record_id'), 'recordId'],
			[Sequelize.col('AuditTrail.old_value'), 'oldValue'],
			[Sequelize.col('AuditTrail.new_value'), 'newValue'],
			[Sequelize.col('AuditTrail.timestamp'), 'timestamp'],
			[Sequelize.col('AuditTrail.ip_address'), 'ipAddress'],
		],
		offset: Number(curPage) * Number(pageSize),
		limit: Number(pageSize),
		
	});

	const plainRows = rows.map((row) => row.get({ plain: true }));
	return {data: plainRows, meta: { total: count, page: curPage, pageSize } };
};

export const selectAuditTrail = async () => {

	const results = await AuditTrail.findAll({
		attributes: [
			[Sequelize.col('AuditTrail.audit_trail_id'), 'value'],
			[Sequelize.col('AuditTrail.action_type'), 'label'],
		],
	});

	const plainRows = results.map((item) => item.get({ plain: true }));
	return plainRows;
};

export const addAuditTrail = async (payload: CreateAuditTrailInput, ipAddress: string): Promise<any> => {
	// Prepare payload data and add properties

	const systemGeneratedFields = {
		ipAddress: ipAddress
	};
	const auditTrail = await AuditTrail.create({...payload, ...systemGeneratedFields});

	return auditTrail.get({ plain: true });
};

export const editAuditTrail = async (params: any): Promise<AuditTrail | { errorCode: string, message: string }> => {
	// Initialize filters and include relationships
	let where: any = {};
	const include: any[] = [];

	const auditTrail = await AuditTrail.findOne({
		attributes: [
// userId, actionType, tableName, recordId, oldValue, newValue
			[Sequelize.col('AuditTrail.user_id'), 'userId'],
			[Sequelize.col('AuditTrail.action_type'), 'actionType'],
			[Sequelize.col('AuditTrail.table_name'), 'tableName'],
			[Sequelize.col('AuditTrail.record_id'), 'recordId'],
			[Sequelize.col('AuditTrail.old_value'), 'oldValue'],
			[Sequelize.col('AuditTrail.new_value'), 'newValue'],
		],
		where: {
			auditTrailId : params.auditTrailId,
			...where,
		},
		
	});

	if (!auditTrail) {
		return { errorCode: 'INVALID_AUDIT_TRAIL_ID', message: 'Invalid auditTrail ID' };
	}

	return auditTrail.get({ plain: true }) as AuditTrail;
};

export const updateAuditTrail = async (params: any, payload: UpdateAuditTrailInput): Promise<any> => {
	let where: any = {};

	const auditTrail = await AuditTrail.findOne({
		where: {
			auditTrailId : params.auditTrailId,
			...where,
		},
	});

	if (!auditTrail) {
		return { errorCode: 'INVALID_AUDIT_TRAIL_ID', message: 'Invalid auditTrail ID' };
	}

	await auditTrail.update(payload);

	return {
		message: 'AuditTrail updated successfully',
		data: auditTrail.get({ plain: true }),
	};
};

export const getAuditTrail = async (params: any): Promise<any> => {
	let where: any = {};
	const include: any[] = [];

	const auditTrail = await AuditTrail.findOne({
		attributes: [
// auditTrailId, userId, actionType, tableName, recordId, oldValue, newValue, timestamp, ipAddress
			[Sequelize.col('AuditTrail.audit_trail_id'), 'auditTrailId'],
			[Sequelize.col('AuditTrail.user_id'), 'userId'],
			[Sequelize.col('AuditTrail.action_type'), 'actionType'],
			[Sequelize.col('AuditTrail.table_name'), 'tableName'],
			[Sequelize.col('AuditTrail.record_id'), 'recordId'],
			[Sequelize.col('AuditTrail.old_value'), 'oldValue'],
			[Sequelize.col('AuditTrail.new_value'), 'newValue'],
			[Sequelize.col('AuditTrail.timestamp'), 'timestamp'],
			[Sequelize.col('AuditTrail.ip_address'), 'ipAddress'],
		],
		where: {
			auditTrailId : params.auditTrailId,
			...where,
		},
		include: [...include],
		
	});

	if (!auditTrail) {
		return { errorCode: 'INVALID_AUDIT_TRAIL_ID', message: 'Invalid auditTrail ID' };
	}

	return {
		data: auditTrail.get({ plain: true }),
	};
};

export const deleteAuditTrail = async (params: any): Promise<any> => {
	let where: any = {};

	const auditTrail = await AuditTrail.findOne({
		where: {
			auditTrailId : params.auditTrailId,
			...where,
		},
	});

	if (!auditTrail) {
		return { errorCode: 'INVALID_AUDIT_TRAIL_ID', message: 'Invalid auditTrail ID' };
	}

	await auditTrail.destroy();

	return { messageCode: 'AUDIT_TRAIL_DELETED_SUCCESSFULLY',  message: 'auditTrail Deleted Successfully' };
};

