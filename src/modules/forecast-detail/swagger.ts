import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaForecastDetailSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea ForecastDetail API',
		version: '1.0.0',
		description: 'API documentation for managing forecast-details in the default-area area.',
	},
	paths: {
		'/api/default-area/forecast-details': {
			get: {
				summary: 'Get list of forecast-details (DefaultArea)',
				description: 'Retrieve a paginated list of forecast-details with default-area access',
				tags: ['DefaultArea - ForecastDetails'],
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
						description: 'Search term for filtering forecast-details',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'forecastScenarioId',
						description: 'Filter by forecastScenarioId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'bankAccountId',
						description: 'Filter by bankAccountId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'currencyId',
						description: 'Filter by currencyId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'forecastDate',
						description: 'Filter by forecastDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'forecastedAmount',
						description: 'Filter by forecastedAmount',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'forecastCategory',
						description: 'Filter by forecastCategory',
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
						description: 'List of forecast-details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailListResponse' }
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
				summary: 'Create a new forecast-detail (DefaultArea)',
				description: 'Add a new forecast-detail to the system',
				tags: ['DefaultArea - ForecastDetails'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateForecastDetailInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'ForecastDetail created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailCreateResponse' }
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
		'/api/default-area/forecast-details/select': {
			get: {
				summary: 'Get forecast-details for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of forecast-details for dropdown selection purposes',
				tags: ['DefaultArea - ForecastDetails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering forecast-details',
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
						description: 'ForecastDetail selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailSelectResponse' }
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
		'/api/default-area/forecast-details/{forecastDetailId}': {
			get: {
				summary: 'Get forecast-detail for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific forecast-detail for editing',
				tags: ['DefaultArea - ForecastDetails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastDetailId',
						required: true,
						description: 'ID of the forecast-detail to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ForecastDetail details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailEditResponse' }
							}
						}
					},
					404: {
						description: 'ForecastDetail not found',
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
				summary: 'Update a forecast-detail (DefaultArea)',
				description: 'Modify an existing forecast-detail in the system',
				tags: ['DefaultArea - ForecastDetails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastDetailId',
						required: true,
						description: 'ID of the forecast-detail to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateForecastDetailInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'ForecastDetail updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailUpdateResponse' }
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
						description: 'ForecastDetail not found',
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
				summary: 'Delete a forecast-detail (DefaultArea)',
				description: 'Remove a forecast-detail from the system',
				tags: ['DefaultArea - ForecastDetails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastDetailId',
						required: true,
						description: 'ID of the forecast-detail to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'ForecastDetail deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailDeleteResponse' }
							}
						}
					},
					404: {
						description: 'ForecastDetail not found',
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
		'/api/default-area/forecast-details/detail/{forecastDetailId}': {
			get: {
				summary: 'Get detailed forecast-detail information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific forecast-detail',
				tags: ['DefaultArea - ForecastDetails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastDetailId',
						required: true,
						description: 'ID of the forecast-detail to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ForecastDetail details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastDetailDetailResponse' }
							}
						}
					},
					404: {
						description: 'ForecastDetail not found',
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
			ForecastDetailListItem: {
				type: 'object',
				properties: {
					forecastDetailId: { type: 'string', format: 'uuid', description: 'forecastDetailId' },
					forecastScenarioId: { type: 'string', description: 'forecastScenarioId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					forecastDate: { type: 'string', format: 'date', description: 'forecastDate' },
					forecastedAmount: { type: 'number', description: 'forecastedAmount' },
					forecastCategory: { type: 'string', description: 'forecastCategory' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['forecastDetailId', ' forecastScenarioId', ' bankAccountId', ' currencyId', ' forecastDate', ' forecastedAmount', ' forecastCategory', ' createdAt', ' updatedAt']
			},

			ForecastDetailListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/ForecastDetailListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of forecast-details' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			ForecastDetailSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique forecastDetail identifier'},
					label: { type: 'string', format: 'uuid', description: 'ForecastDetail display label'}
				},
				required: ['value', ' label']
			},

			ForecastDetailSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/ForecastDetailSelectItem' }
			},

			ForecastDetailDetailResponse: {
				type: 'object',
				properties: {
					forecastDetailId: { type: 'string', format: 'uuid', description: 'forecastDetailId' },
					forecastScenarioId: { type: 'string', description: 'forecastScenarioId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					forecastDate: { type: 'string', format: 'date', description: 'forecastDate' },
					forecastedAmount: { type: 'number', description: 'forecastedAmount' },
					forecastCategory: { type: 'string', description: 'forecastCategory' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateForecastDetailInput: {
				type: 'object',
				properties: {
					forecastScenarioId: { type: 'string', description: 'forecastScenarioId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					forecastDate: { type: 'string', format: 'date', description: 'forecastDate', example: '2024-01-01' },
					forecastedAmount: { type: 'number', description: 'forecastedAmount', example: 99.99 },
					forecastCategory: { type: 'string', description: 'forecastCategory', example: 'forecastCategory Option' }
				},
				required: ['forecastScenarioId', 'bankAccountId', 'currencyId', 'forecastDate', 'forecastedAmount', 'forecastCategory']
			},

			ForecastDetailCreateResponse: {
				type: 'object',
				properties: {
					forecastDetailId: { type: 'string', format: 'uuid' }
				}
			},

			ForecastDetailEditResponse: {
				type: 'object',
				properties: {
					forecastScenarioId: { type: 'string', description: 'forecastScenarioId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					forecastDate: { type: 'string', format: 'date', description: 'forecastDate' },
					forecastedAmount: { type: 'number', description: 'forecastedAmount' },
					forecastCategory: { type: 'string', description: 'forecastCategory' }
				}
			},

			UpdateForecastDetailInput: {
				type: 'object',
				properties: {
					forecastScenarioId: { type: 'string', description: 'forecastScenarioId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					forecastDate: { type: 'string', format: 'date', description: 'forecastDate' },
					forecastedAmount: { type: 'number', description: 'forecastedAmount' },
					forecastCategory: { type: 'string', description: 'forecastCategory' }
				},
				required: ['forecastScenarioId', 'bankAccountId', 'currencyId', 'forecastDate', 'forecastedAmount', 'forecastCategory']
			},

			ForecastDetailUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'ForecastDetail updated successfully' },
					data: {
						type: 'object',
						properties: {
							forecastScenarioId: { type: 'string', description: 'forecastScenarioId' },
							bankAccountId: { type: 'string', description: 'bankAccountId' },
							currencyId: { type: 'string', description: 'currencyId' },
							forecastDate: { type: 'string', format: 'date', description: 'forecastDate' },
							forecastedAmount: { type: 'number', description: 'forecastedAmount' },
							forecastCategory: { type: 'string', description: 'forecastCategory' }
						}
					}
				}
			},

			ForecastDetailDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'ForecastDetail deleted successfully' }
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

export default defaultAreaForecastDetailSwagger;
