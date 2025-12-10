export interface CreateTransactionInput {
	bankAccountId: string;
	currencyId: string;
	transactionType: string;
	amount: number;
	transactionDate: Date;
	description?: string;
	referenceNumber?: string;
	status: string;
	relatedTransactionId?: string;
	approvedBy?: string;
	approvalDate?: Date;
}

export interface UpdateTransactionInput {
	bankAccountId: string;
	currencyId: string;
	transactionType: string;
	amount: number;
	transactionDate: Date;
	description?: string;
	referenceNumber?: string;
	status: string;
	relatedTransactionId?: string;
	approvedBy?: string;
	approvalDate?: Date;
}

export interface QueryTransactionInput {
	page : number;
	pageSize: number;

}
