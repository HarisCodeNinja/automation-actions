export interface CreateCashPositionInput {
	bankAccountId: string;
	currencyId: string;
	positionDate: Date;
	openingBalance: number;
	totalDeposit: number;
	totalWithdrawal: number;
	closingBalance: number;
}

export interface UpdateCashPositionInput {
	bankAccountId: string;
	currencyId: string;
	positionDate: Date;
	openingBalance: number;
	totalDeposit: number;
	totalWithdrawal: number;
	closingBalance: number;
}

export interface QueryCashPositionInput {
	page : number;
	pageSize: number;

}
