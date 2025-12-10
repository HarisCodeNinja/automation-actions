export interface CreateForecastDetailInput {
	forecastScenarioId: string;
	bankAccountId: string;
	currencyId: string;
	forecastDate: Date;
	forecastedAmount: number;
	forecastCategory: string;
}

export interface UpdateForecastDetailInput {
	forecastScenarioId: string;
	bankAccountId: string;
	currencyId: string;
	forecastDate: Date;
	forecastedAmount: number;
	forecastCategory: string;
}

export interface QueryForecastDetailInput {
	page : number;
	pageSize: number;

}
