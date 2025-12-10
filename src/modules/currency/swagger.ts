import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaCurrencySwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea Currency API',
		version: '1.0.0',
		description: 'API documentation for managing currencies in the default-area area.',
	},
	paths: {
		'/api/default-area/currencies': {
			get: {
				summary: 'Get list of currencies (DefaultArea)',
				description: 'Retrieve a paginated list of currencies with default-area access',
				tags: ['DefaultArea - Currencies'],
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
						description: 'Search term for filtering currencies',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'currencyCode',
						description: 'Filter by currencyCode',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'currencyName',
						description: 'Filter by currencyName',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'symbol',
						description: 'Filter by symbol',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'exchangeRateToBase',
						description: 'Filter by exchangeRateToBase',
						schema: { type: 'number' }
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
						description: 'List of currencies retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencyListResponse' }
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
				summary: 'Create a new currency (DefaultArea)',
				description: 'Add a new currency to the system',
				tags: ['DefaultArea - Currencies'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateCurrencyInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'Currency created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencyCreateResponse' }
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
		'/api/default-area/currencies/select': {
			get: {
				summary: 'Get currencies for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of currencies for dropdown selection purposes',
				tags: ['DefaultArea - Currencies'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering currencies',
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
						description: 'Currency selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencySelectResponse' }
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
		'/api/default-area/currencies/{currencyId}': {
			get: {
				summary: 'Get currency for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific currency for editing',
				tags: ['DefaultArea - Currencies'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'currencyId',
						required: true,
						description: 'ID of the currency to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'Currency details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencyEditResponse' }
							}
						}
					},
					404: {
						description: 'Currency not found',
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
				summary: 'Update a currency (DefaultArea)',
				description: 'Modify an existing currency in the system',
				tags: ['DefaultArea - Currencies'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'currencyId',
						required: true,
						description: 'ID of the currency to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateCurrencyInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'Currency updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencyUpdateResponse' }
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
						description: 'Currency not found',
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
				summary: 'Delete a currency (DefaultArea)',
				description: 'Remove a currency from the system',
				tags: ['DefaultArea - Currencies'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'currencyId',
						required: true,
						description: 'ID of the currency to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'Currency deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencyDeleteResponse' }
							}
						}
					},
					404: {
						description: 'Currency not found',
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
		'/api/default-area/currencies/detail/{currencyId}': {
			get: {
				summary: 'Get detailed currency information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific currency',
				tags: ['DefaultArea - Currencies'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'currencyId',
						required: true,
						description: 'ID of the currency to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'Currency details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CurrencyDetailResponse' }
							}
						}
					},
					404: {
						description: 'Currency not found',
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
			CurrencyListItem: {
				type: 'object',
				properties: {
					currencyId: { type: 'string', format: 'uuid', description: 'currencyId' },
					currencyCode: { type: 'string', description: 'currencyCode' },
					currencyName: { type: 'string', description: 'currencyName' },
					symbol: { type: 'string', description: 'symbol' },
					exchangeRateToBase: { type: 'number', description: 'exchangeRateToBase' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['currencyId', ' currencyCode', ' currencyName', ' exchangeRateToBase', ' createdAt', ' updatedAt']
			},

			CurrencyListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/CurrencyListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of currencies' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			CurrencySelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique currency identifier'},
					label: { type: 'string', description: 'Currency display label'}
				},
				required: ['value', ' label']
			},

			CurrencySelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/CurrencySelectItem' }
			},

			CurrencyDetailResponse: {
				type: 'object',
				properties: {
					currencyId: { type: 'string', format: 'uuid', description: 'currencyId' },
					currencyCode: { type: 'string', description: 'currencyCode' },
					currencyName: { type: 'string', description: 'currencyName' },
					symbol: { type: 'string', nullable: true, description: 'symbol' },
					exchangeRateToBase: { type: 'number', description: 'exchangeRateToBase' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateCurrencyInput: {
				type: 'object',
				properties: {
					currencyCode: { type: 'string', description: 'currencyCode', example: 'Example currencyCode' },
					currencyName: { type: 'string', description: 'currencyName', example: 'Example currencyName' },
					symbol: { type: 'string', description: 'symbol', example: 'Example symbol' },
					exchangeRateToBase: { type: 'number', description: 'exchangeRateToBase', example: 99.99 }
				},
				required: ['currencyCode', 'currencyName', 'exchangeRateToBase']
			},

			CurrencyCreateResponse: {
				type: 'object',
				properties: {
					currencyId: { type: 'string', format: 'uuid' }
				}
			},

			CurrencyEditResponse: {
				type: 'object',
				properties: {
					currencyCode: { type: 'string', description: 'currencyCode' },
					currencyName: { type: 'string', description: 'currencyName' },
					symbol: { type: 'string', nullable: true, description: 'symbol' },
					exchangeRateToBase: { type: 'number', description: 'exchangeRateToBase' }
				}
			},

			UpdateCurrencyInput: {
				type: 'object',
				properties: {
					currencyCode: { type: 'string', description: 'currencyCode' },
					currencyName: { type: 'string', description: 'currencyName' },
					symbol: { type: 'string', description: 'symbol' },
					exchangeRateToBase: { type: 'number', description: 'exchangeRateToBase' }
				},
				required: ['currencyCode', 'currencyName', 'exchangeRateToBase']
			},

			CurrencyUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'Currency updated successfully' },
					data: {
						type: 'object',
						properties: {
							currencyCode: { type: 'string', description: 'currencyCode' },
							currencyName: { type: 'string', description: 'currencyName' },
							symbol: { type: 'string', nullable: true, description: 'symbol' },
							exchangeRateToBase: { type: 'number', description: 'exchangeRateToBase' }
						}
					}
				}
			},

			CurrencyDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'Currency deleted successfully' }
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

export default defaultAreaCurrencySwagger;
