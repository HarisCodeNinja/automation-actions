import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaCashPositionSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea CashPosition API',
		version: '1.0.0',
		description: 'API documentation for managing cash-positions in the default-area area.',
	},
	paths: {
		'/api/default-area/cash-positions': {
			get: {
				summary: 'Get list of cash-positions (DefaultArea)',
				description: 'Retrieve a paginated list of cash-positions with default-area access',
				tags: ['DefaultArea - CashPositions'],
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
						description: 'Search term for filtering cash-positions',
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
						name: 'positionDate',
						description: 'Filter by positionDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'openingBalance',
						description: 'Filter by openingBalance',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'totalDeposit',
						description: 'Filter by totalDeposits',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'totalWithdrawal',
						description: 'Filter by totalWithdrawals',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'closingBalance',
						description: 'Filter by closingBalance',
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
						description: 'List of cash-positions retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionListResponse' }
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
				summary: 'Create a new cash-position (DefaultArea)',
				description: 'Add a new cash-position to the system',
				tags: ['DefaultArea - CashPositions'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateCashPositionInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'CashPosition created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionCreateResponse' }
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
		'/api/default-area/cash-positions/select': {
			get: {
				summary: 'Get cash-positions for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of cash-positions for dropdown selection purposes',
				tags: ['DefaultArea - CashPositions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering cash-positions',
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
						description: 'CashPosition selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionSelectResponse' }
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
		'/api/default-area/cash-positions/{cashPositionId}': {
			get: {
				summary: 'Get cash-position for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific cash-position for editing',
				tags: ['DefaultArea - CashPositions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'cashPositionId',
						required: true,
						description: 'ID of the cash-position to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'CashPosition details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionEditResponse' }
							}
						}
					},
					404: {
						description: 'CashPosition not found',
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
				summary: 'Update a cash-position (DefaultArea)',
				description: 'Modify an existing cash-position in the system',
				tags: ['DefaultArea - CashPositions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'cashPositionId',
						required: true,
						description: 'ID of the cash-position to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateCashPositionInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'CashPosition updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionUpdateResponse' }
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
						description: 'CashPosition not found',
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
				summary: 'Delete a cash-position (DefaultArea)',
				description: 'Remove a cash-position from the system',
				tags: ['DefaultArea - CashPositions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'cashPositionId',
						required: true,
						description: 'ID of the cash-position to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'CashPosition deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionDeleteResponse' }
							}
						}
					},
					404: {
						description: 'CashPosition not found',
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
		'/api/default-area/cash-positions/detail/{cashPositionId}': {
			get: {
				summary: 'Get detailed cash-position information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific cash-position',
				tags: ['DefaultArea - CashPositions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'cashPositionId',
						required: true,
						description: 'ID of the cash-position to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'CashPosition details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CashPositionDetailResponse' }
							}
						}
					},
					404: {
						description: 'CashPosition not found',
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
			CashPositionListItem: {
				type: 'object',
				properties: {
					cashPositionId: { type: 'string', format: 'uuid', description: 'cashPositionId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					positionDate: { type: 'string', format: 'date', description: 'positionDate' },
					openingBalance: { type: 'number', description: 'openingBalance' },
					totalDeposit: { type: 'number', description: 'totalDeposits' },
					totalWithdrawal: { type: 'number', description: 'totalWithdrawals' },
					closingBalance: { type: 'number', description: 'closingBalance' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['cashPositionId', ' bankAccountId', ' currencyId', ' positionDate', ' openingBalance', ' totalDeposit', ' totalWithdrawal', ' closingBalance', ' createdAt', ' updatedAt']
			},

			CashPositionListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/CashPositionListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of cash-positions' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			CashPositionSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique cashPosition identifier'},
					label: { type: 'string', format: 'uuid', description: 'CashPosition display label'}
				},
				required: ['value', ' label']
			},

			CashPositionSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/CashPositionSelectItem' }
			},

			CashPositionDetailResponse: {
				type: 'object',
				properties: {
					cashPositionId: { type: 'string', format: 'uuid', description: 'cashPositionId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					positionDate: { type: 'string', format: 'date', description: 'positionDate' },
					openingBalance: { type: 'number', description: 'openingBalance' },
					totalDeposit: { type: 'number', description: 'totalDeposits' },
					totalWithdrawal: { type: 'number', description: 'totalWithdrawals' },
					closingBalance: { type: 'number', description: 'closingBalance' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateCashPositionInput: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					positionDate: { type: 'string', format: 'date', description: 'positionDate', example: '2024-01-01' },
					openingBalance: { type: 'number', description: 'openingBalance', example: 99.99 },
					totalDeposit: { type: 'number', description: 'totalDeposits', example: 99.99 },
					totalWithdrawal: { type: 'number', description: 'totalWithdrawals', example: 99.99 },
					closingBalance: { type: 'number', description: 'closingBalance', example: 99.99 }
				},
				required: ['bankAccountId', 'currencyId', 'positionDate', 'openingBalance', 'totalDeposit', 'totalWithdrawal', 'closingBalance']
			},

			CashPositionCreateResponse: {
				type: 'object',
				properties: {
					cashPositionId: { type: 'string', format: 'uuid' }
				}
			},

			CashPositionEditResponse: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					positionDate: { type: 'string', format: 'date', description: 'positionDate' },
					openingBalance: { type: 'number', description: 'openingBalance' },
					totalDeposit: { type: 'number', description: 'totalDeposits' },
					totalWithdrawal: { type: 'number', description: 'totalWithdrawals' },
					closingBalance: { type: 'number', description: 'closingBalance' }
				}
			},

			UpdateCashPositionInput: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					positionDate: { type: 'string', format: 'date', description: 'positionDate' },
					openingBalance: { type: 'number', description: 'openingBalance' },
					totalDeposit: { type: 'number', description: 'totalDeposits' },
					totalWithdrawal: { type: 'number', description: 'totalWithdrawals' },
					closingBalance: { type: 'number', description: 'closingBalance' }
				},
				required: ['bankAccountId', 'currencyId', 'positionDate', 'openingBalance', 'totalDeposit', 'totalWithdrawal', 'closingBalance']
			},

			CashPositionUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'CashPosition updated successfully' },
					data: {
						type: 'object',
						properties: {
							bankAccountId: { type: 'string', description: 'bankAccountId' },
							currencyId: { type: 'string', description: 'currencyId' },
							positionDate: { type: 'string', format: 'date', description: 'positionDate' },
							openingBalance: { type: 'number', description: 'openingBalance' },
							totalDeposit: { type: 'number', description: 'totalDeposits' },
							totalWithdrawal: { type: 'number', description: 'totalWithdrawals' },
							closingBalance: { type: 'number', description: 'closingBalance' }
						}
					}
				}
			},

			CashPositionDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'CashPosition deleted successfully' }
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

export default defaultAreaCashPositionSwagger;
