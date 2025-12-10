export interface CreateBankAccountInput {
	legalEntityId: string;
	currencyId: string;
	accountNumber: string;
	bankName: string;
	accountType: string;
	currentBalance: number;
	isActive: boolean;
	bicSwift?: string;
	iban?: string;
	openingDate: Date;
}

export interface UpdateBankAccountInput {
	legalEntityId: string;
	currencyId: string;
	accountNumber: string;
	bankName: string;
	accountType: string;
	currentBalance: number;
	isActive: boolean;
	bicSwift?: string;
	iban?: string;
	openingDate: Date;
}

export interface QueryBankAccountInput {
	page : number;
	pageSize: number;

}
