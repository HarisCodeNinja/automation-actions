export interface CreateAuditTrailInput {
	userId?: string;
	actionType: string;
	tableName: string;
	recordId?: string;
	oldValue?: object;
	newValue?: object;
}

export interface UpdateAuditTrailInput {
	userId?: string;
	actionType: string;
	tableName: string;
	recordId?: string;
	oldValue?: object;
	newValue?: object;
}

export interface QueryAuditTrailInput {
	page : number;
	pageSize: number;

}
