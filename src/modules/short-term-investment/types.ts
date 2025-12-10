export interface CreateShortTermInvestmentInput {
	legalEntityId: string;
	currencyId: string;
	investmentType: string;
	amountInvested: number;
	investmentDate: Date;
	maturityDate: Date;
	interestRate?: number;
	expectedReturn?: number;
	status: string;
}

export interface UpdateShortTermInvestmentInput {
	legalEntityId: string;
	currencyId: string;
	investmentType: string;
	amountInvested: number;
	investmentDate: Date;
	maturityDate: Date;
	interestRate?: number;
	expectedReturn?: number;
	status: string;
}

export interface QueryShortTermInvestmentInput {
	page : number;
	pageSize: number;

}
