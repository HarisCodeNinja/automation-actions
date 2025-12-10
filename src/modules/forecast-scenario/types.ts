export interface CreateForecastScenarioInput {
	scenarioName: string;
	startDate: Date;
	endDate: Date;
	description?: string;
	status: string;
	createdBy: string;
	finalizedBy?: string;
	finalizedDate?: Date;
}

export interface UpdateForecastScenarioInput {
	scenarioName: string;
	startDate: Date;
	endDate: Date;
	description?: string;
	status: string;
	createdBy: string;
	finalizedBy?: string;
	finalizedDate?: Date;
}

export interface QueryForecastScenarioInput {
	page : number;
	pageSize: number;

}
