export interface CreateShortTermDebtInput {
	legalEntityId: string;
	currencyId: string;
	debtType: string;
	amountBorrowed: number;
	borrowingDate: Date;
	repaymentDate: Date;
	interestRate?: number;
	outstandingBalance: number;
	status: string;
}

export interface UpdateShortTermDebtInput {
	legalEntityId: string;
	currencyId: string;
	debtType: string;
	amountBorrowed: number;
	borrowingDate: Date;
	repaymentDate: Date;
	interestRate?: number;
	outstandingBalance: number;
	status: string;
}

export interface QueryShortTermDebtInput {
	page : number;
	pageSize: number;

}
