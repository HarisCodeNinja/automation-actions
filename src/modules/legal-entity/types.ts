export interface CreateLegalEntityInput {
	entityName: string;
	country: string;
	taxId?: string;
	address?: string;
	contactPerson?: string;
	contactEmail?: string;
}

export interface UpdateLegalEntityInput {
	entityName: string;
	country: string;
	taxId?: string;
	address?: string;
	contactPerson?: string;
	contactEmail?: string;
}

export interface QueryLegalEntityInput {
	page : number;
	pageSize: number;

}
