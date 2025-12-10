export interface CreateCurrencyInput {
	currencyCode: string;
	currencyName: string;
	symbol?: string;
	exchangeRateToBase: number;
}

export interface UpdateCurrencyInput {
	currencyCode: string;
	currencyName: string;
	symbol?: string;
	exchangeRateToBase: number;
}

export interface QueryCurrencyInput {
	page : number;
	pageSize: number;

}
