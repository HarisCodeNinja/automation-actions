import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaForecastScenarioSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea ForecastScenario API',
		version: '1.0.0',
		description: 'API documentation for managing forecast-scenarios in the default-area area.',
	},
	paths: {
		'/api/default-area/forecast-scenarios': {
			get: {
				summary: 'Get list of forecast-scenarios (DefaultArea)',
				description: 'Retrieve a paginated list of forecast-scenarios with default-area access',
				tags: ['DefaultArea - ForecastScenarios'],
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
						description: 'Search term for filtering forecast-scenarios',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'scenarioName',
						description: 'Filter by scenarioName',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'startDate',
						description: 'Filter by startDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'endDate',
						description: 'Filter by endDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'description',
						description: 'Filter by description',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'status',
						description: 'Filter by status',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'createdBy',
						description: 'Filter by createdById',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'finalizedBy',
						description: 'Filter by finalizedById',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'finalizedDate',
						description: 'Filter by finalizedDate',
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
						description: 'List of forecast-scenarios retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioListResponse' }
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
				summary: 'Create a new forecast-scenario (DefaultArea)',
				description: 'Add a new forecast-scenario to the system',
				tags: ['DefaultArea - ForecastScenarios'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateForecastScenarioInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'ForecastScenario created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioCreateResponse' }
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
		'/api/default-area/forecast-scenarios/select': {
			get: {
				summary: 'Get forecast-scenarios for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of forecast-scenarios for dropdown selection purposes',
				tags: ['DefaultArea - ForecastScenarios'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering forecast-scenarios',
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
						description: 'ForecastScenario selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioSelectResponse' }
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
		'/api/default-area/forecast-scenarios/{forecastScenarioId}': {
			get: {
				summary: 'Get forecast-scenario for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific forecast-scenario for editing',
				tags: ['DefaultArea - ForecastScenarios'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastScenarioId',
						required: true,
						description: 'ID of the forecast-scenario to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ForecastScenario details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioEditResponse' }
							}
						}
					},
					404: {
						description: 'ForecastScenario not found',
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
				summary: 'Update a forecast-scenario (DefaultArea)',
				description: 'Modify an existing forecast-scenario in the system',
				tags: ['DefaultArea - ForecastScenarios'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastScenarioId',
						required: true,
						description: 'ID of the forecast-scenario to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateForecastScenarioInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'ForecastScenario updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioUpdateResponse' }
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
						description: 'ForecastScenario not found',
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
				summary: 'Delete a forecast-scenario (DefaultArea)',
				description: 'Remove a forecast-scenario from the system',
				tags: ['DefaultArea - ForecastScenarios'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastScenarioId',
						required: true,
						description: 'ID of the forecast-scenario to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'ForecastScenario deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioDeleteResponse' }
							}
						}
					},
					404: {
						description: 'ForecastScenario not found',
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
		'/api/default-area/forecast-scenarios/detail/{forecastScenarioId}': {
			get: {
				summary: 'Get detailed forecast-scenario information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific forecast-scenario',
				tags: ['DefaultArea - ForecastScenarios'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'forecastScenarioId',
						required: true,
						description: 'ID of the forecast-scenario to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ForecastScenario details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ForecastScenarioDetailResponse' }
							}
						}
					},
					404: {
						description: 'ForecastScenario not found',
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
			ForecastScenarioListItem: {
				type: 'object',
				properties: {
					forecastScenarioId: { type: 'string', format: 'uuid', description: 'forecastScenarioId' },
					scenarioName: { type: 'string', description: 'scenarioName' },
					startDate: { type: 'string', format: 'date', description: 'startDate' },
					endDate: { type: 'string', format: 'date', description: 'endDate' },
					description: { type: 'string', description: 'description' },
					status: { type: 'string', description: 'status' },
					createdBy: { type: 'string', description: 'createdById' },
					finalizedBy: { type: 'string', description: 'finalizedById' },
					finalizedDate: { type: 'string', format: 'date-time', description: 'finalizedDate' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['forecastScenarioId', ' scenarioName', ' startDate', ' endDate', ' status', ' createdBy', ' createdAt', ' updatedAt']
			},

			ForecastScenarioListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/ForecastScenarioListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of forecast-scenarios' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			ForecastScenarioSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique forecastScenario identifier'},
					label: { type: 'string', description: 'ForecastScenario display label'}
				},
				required: ['value', ' label']
			},

			ForecastScenarioSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/ForecastScenarioSelectItem' }
			},

			ForecastScenarioDetailResponse: {
				type: 'object',
				properties: {
					forecastScenarioId: { type: 'string', format: 'uuid', description: 'forecastScenarioId' },
					scenarioName: { type: 'string', description: 'scenarioName' },
					startDate: { type: 'string', format: 'date', description: 'startDate' },
					endDate: { type: 'string', format: 'date', description: 'endDate' },
					description: { type: 'string', nullable: true, description: 'description' },
					status: { type: 'string', description: 'status' },
					createdBy: { type: 'string', description: 'createdById' },
					finalizedBy: { type: 'string', nullable: true, description: 'finalizedById' },
					finalizedDate: { type: 'string', format: 'date-time', nullable: true, description: 'finalizedDate' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateForecastScenarioInput: {
				type: 'object',
				properties: {
					scenarioName: { type: 'string', description: 'scenarioName', example: 'Example scenarioName' },
					startDate: { type: 'string', format: 'date', description: 'startDate', example: '2024-01-01' },
					endDate: { type: 'string', format: 'date', description: 'endDate', example: '2024-01-01' },
					description: { type: 'string', description: 'description' },
					status: { type: 'string', description: 'status', example: 'status Option' },
					createdBy: { type: 'string', description: 'createdById' },
					finalizedBy: { type: 'string', description: 'finalizedById' },
					finalizedDate: { type: 'string', format: 'date-time', description: 'finalizedDate', example: '2024-01-01T12:00:00Z' }
				},
				required: ['scenarioName', 'startDate', 'endDate', 'status', 'createdBy']
			},

			ForecastScenarioCreateResponse: {
				type: 'object',
				properties: {
					forecastScenarioId: { type: 'string', format: 'uuid' }
				}
			},

			ForecastScenarioEditResponse: {
				type: 'object',
				properties: {
					scenarioName: { type: 'string', description: 'scenarioName' },
					startDate: { type: 'string', format: 'date', description: 'startDate' },
					endDate: { type: 'string', format: 'date', description: 'endDate' },
					description: { type: 'string', nullable: true, description: 'description' },
					status: { type: 'string', description: 'status' },
					createdBy: { type: 'string', description: 'createdById' },
					finalizedBy: { type: 'string', nullable: true, description: 'finalizedById' },
					finalizedDate: { type: 'string', format: 'date-time', nullable: true, description: 'finalizedDate' }
				}
			},

			UpdateForecastScenarioInput: {
				type: 'object',
				properties: {
					scenarioName: { type: 'string', description: 'scenarioName' },
					startDate: { type: 'string', format: 'date', description: 'startDate' },
					endDate: { type: 'string', format: 'date', description: 'endDate' },
					description: { type: 'string', description: 'description' },
					status: { type: 'string', description: 'status' },
					createdBy: { type: 'string', description: 'createdById' },
					finalizedBy: { type: 'string', description: 'finalizedById' },
					finalizedDate: { type: 'string', format: 'date-time', description: 'finalizedDate' }
				},
				required: ['scenarioName', 'startDate', 'endDate', 'status', 'createdBy']
			},

			ForecastScenarioUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'ForecastScenario updated successfully' },
					data: {
						type: 'object',
						properties: {
							scenarioName: { type: 'string', description: 'scenarioName' },
							startDate: { type: 'string', format: 'date', description: 'startDate' },
							endDate: { type: 'string', format: 'date', description: 'endDate' },
							description: { type: 'string', nullable: true, description: 'description' },
							status: { type: 'string', description: 'status' },
							createdBy: { type: 'string', description: 'createdById' },
							finalizedBy: { type: 'string', nullable: true, description: 'finalizedById' },
							finalizedDate: { type: 'string', format: 'date-time', nullable: true, description: 'finalizedDate' }
						}
					}
				}
			},

			ForecastScenarioDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'ForecastScenario deleted successfully' }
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

export default defaultAreaForecastScenarioSwagger;
