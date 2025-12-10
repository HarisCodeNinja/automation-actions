import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaLegalEntitySwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea LegalEntity API',
		version: '1.0.0',
		description: 'API documentation for managing legal-entities in the default-area area.',
	},
	paths: {
		'/api/default-area/legal-entities': {
			get: {
				summary: 'Get list of legal-entities (DefaultArea)',
				description: 'Retrieve a paginated list of legal-entities with default-area access',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'page',
						description: 'Page number for pagination',
						schema: { type: 'integer', minimum: 1, default: 1 }
					},
					{
						in: 'query',
						name: 'pageSize',
						description: 'Number of items per page',
						schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 }
					},
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering legal-entities',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'entityName',
						description: 'Filter by entityName',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'country',
						description: 'Filter by country',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'taxId',
						description: 'Filter by taxId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'address',
						description: 'Filter by address',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'contactPerson',
						description: 'Filter by contactPerson',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'contactEmail',
						description: 'Filter by contactEmail',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'createdAt',
						description: 'Filter by createdAt',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'updatedAt',
						description: 'Filter by updatedAt',
						schema: { type: 'string' }
					},
				],
				responses: {
					200: {
						description: 'List of legal-entities retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntityListResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
			post: {
				summary: 'Create a new legal-entity (DefaultArea)',
				description: 'Add a new legal-entity to the system',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateLegalEntityInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'LegalEntity created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntityCreateResponse' }
							}
						}
					},
					400: {
						description: 'Bad request - Invalid input data',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ValidationErrorResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
		},
		'/api/default-area/legal-entities/select': {
			get: {
				summary: 'Get legal-entities for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of legal-entities for dropdown selection purposes',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering legal-entities',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'limit',
						description: 'Number of items to return',
						schema: { type: 'integer', minimum: 1, maximum: 50, default: 10 }
					}
				],
				responses: {
					200: {
						description: 'LegalEntity selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntitySelectResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
		},
		'/api/default-area/legal-entities/{legalEntityId}': {
			get: {
				summary: 'Get legal-entity for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific legal-entity for editing',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'legalEntityId',
						required: true,
						description: 'ID of the legal-entity to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'LegalEntity details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntityEditResponse' }
							}
						}
					},
					404: {
						description: 'LegalEntity not found',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
			put: {
				summary: 'Update a legal-entity (DefaultArea)',
				description: 'Modify an existing legal-entity in the system',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'legalEntityId',
						required: true,
						description: 'ID of the legal-entity to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateLegalEntityInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'LegalEntity updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntityUpdateResponse' }
							}
						}
					},
					400: {
						description: 'Bad request - Invalid input data',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ValidationErrorResponse' }
							}
						}
					},
					404: {
						description: 'LegalEntity not found',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
			delete: {
				summary: 'Delete a legal-entity (DefaultArea)',
				description: 'Remove a legal-entity from the system',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'legalEntityId',
						required: true,
						description: 'ID of the legal-entity to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'LegalEntity deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntityDeleteResponse' }
							}
						}
					},
					404: {
						description: 'LegalEntity not found',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
		},
		'/api/default-area/legal-entities/detail/{legalEntityId}': {
			get: {
				summary: 'Get detailed legal-entity information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific legal-entity',
				tags: ['DefaultArea - LegalEntities'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'legalEntityId',
						required: true,
						description: 'ID of the legal-entity to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'LegalEntity details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/LegalEntityDetailResponse' }
							}
						}
					},
					404: {
						description: 'LegalEntity not found',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					401: {
						description: 'Unauthorized - Invalid or missing token',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					403: {
						description: 'Forbidden - Insufficient permissions',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					},
					500: {
						description: 'Internal server error',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ErrorResponse' }
							}
						}
					}				}
			},
		},
	},
	components: {
		schemas: {
			LegalEntityListItem: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', format: 'uuid', description: 'legalEntityId' },
					entityName: { type: 'string', description: 'entityName' },
					country: { type: 'string', description: 'country' },
					taxId: { type: 'string', description: 'taxId' },
					address: { type: 'string', description: 'address' },
					contactPerson: { type: 'string', description: 'contactPerson' },
					contactEmail: { type: 'string', format: 'email', description: 'contactEmail' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['legalEntityId', ' entityName', ' country', ' createdAt', ' updatedAt']
			},

			LegalEntityListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/LegalEntityListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of legal-entities' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			LegalEntitySelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique legalEntity identifier'},
					label: { type: 'string', description: 'LegalEntity display label'}
				},
				required: ['value', ' label']
			},

			LegalEntitySelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/LegalEntitySelectItem' }
			},

			LegalEntityDetailResponse: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', format: 'uuid', description: 'legalEntityId' },
					entityName: { type: 'string', description: 'entityName' },
					country: { type: 'string', description: 'country' },
					taxId: { type: 'string', nullable: true, description: 'taxId' },
					address: { type: 'string', nullable: true, description: 'address' },
					contactPerson: { type: 'string', nullable: true, description: 'contactPerson' },
					contactEmail: { type: 'string', format: 'email', nullable: true, description: 'contactEmail' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateLegalEntityInput: {
				type: 'object',
				properties: {
					entityName: { type: 'string', description: 'entityName', example: 'Example entityName' },
					country: { type: 'string', description: 'country', example: 'Example country' },
					taxId: { type: 'string', description: 'taxId', example: 'Example taxId' },
					address: { type: 'string', description: 'address' },
					contactPerson: { type: 'string', description: 'contactPerson', example: 'Example contactPerson' },
					contactEmail: { type: 'string', format: 'email', description: 'contactEmail', example: 'user@example.com' }
				},
				required: ['entityName', 'country']
			},

			LegalEntityCreateResponse: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', format: 'uuid' }
				}
			},

			LegalEntityEditResponse: {
				type: 'object',
				properties: {
					entityName: { type: 'string', description: 'entityName' },
					country: { type: 'string', description: 'country' },
					taxId: { type: 'string', nullable: true, description: 'taxId' },
					address: { type: 'string', nullable: true, description: 'address' },
					contactPerson: { type: 'string', nullable: true, description: 'contactPerson' },
					contactEmail: { type: 'string', format: 'email', nullable: true, description: 'contactEmail' }
				}
			},

			UpdateLegalEntityInput: {
				type: 'object',
				properties: {
					entityName: { type: 'string', description: 'entityName' },
					country: { type: 'string', description: 'country' },
					taxId: { type: 'string', description: 'taxId' },
					address: { type: 'string', description: 'address' },
					contactPerson: { type: 'string', description: 'contactPerson' },
					contactEmail: { type: 'string', format: 'email', description: 'contactEmail' }
				},
				required: ['entityName', 'country']
			},

			LegalEntityUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'LegalEntity updated successfully' },
					data: {
						type: 'object',
						properties: {
							entityName: { type: 'string', description: 'entityName' },
							country: { type: 'string', description: 'country' },
							taxId: { type: 'string', nullable: true, description: 'taxId' },
							address: { type: 'string', nullable: true, description: 'address' },
							contactPerson: { type: 'string', nullable: true, description: 'contactPerson' },
							contactEmail: { type: 'string', format: 'email', nullable: true, description: 'contactEmail' }
						}
					}
				}
			},

			LegalEntityDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'LegalEntity deleted successfully' }
				}
			},

			ErrorResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', description: 'Error message' },
					timestamp: { type: 'string', format: 'date-time', description: 'Error timestamp' }
				},
				required: ['message']
			},

		},
	},
};

export default defaultAreaLegalEntitySwagger;
