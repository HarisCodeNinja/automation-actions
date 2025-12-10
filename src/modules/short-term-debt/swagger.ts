import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaShortTermDebtSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea ShortTermDebt API',
		version: '1.0.0',
		description: 'API documentation for managing short-term-debts in the default-area area.',
	},
	paths: {
		'/api/default-area/short-term-debts': {
			get: {
				summary: 'Get list of short-term-debts (DefaultArea)',
				description: 'Retrieve a paginated list of short-term-debts with default-area access',
				tags: ['DefaultArea - ShortTermDebts'],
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
						description: 'Search term for filtering short-term-debts',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'legalEntityId',
						description: 'Filter by legalEntityId',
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
						name: 'debtType',
						description: 'Filter by debtType',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'amountBorrowed',
						description: 'Filter by amountBorrowed',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'borrowingDate',
						description: 'Filter by borrowingDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'repaymentDate',
						description: 'Filter by repaymentDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'interestRate',
						description: 'Filter by interestRate',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'outstandingBalance',
						description: 'Filter by outstandingBalance',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'status',
						description: 'Filter by status',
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
						description: 'List of short-term-debts retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtListResponse' }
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
				summary: 'Create a new short-term-debt (DefaultArea)',
				description: 'Add a new short-term-debt to the system',
				tags: ['DefaultArea - ShortTermDebts'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateShortTermDebtInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'ShortTermDebt created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtCreateResponse' }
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
		'/api/default-area/short-term-debts/select': {
			get: {
				summary: 'Get short-term-debts for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of short-term-debts for dropdown selection purposes',
				tags: ['DefaultArea - ShortTermDebts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering short-term-debts',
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
						description: 'ShortTermDebt selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtSelectResponse' }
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
		'/api/default-area/short-term-debts/{debtId}': {
			get: {
				summary: 'Get short-term-debt for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific short-term-debt for editing',
				tags: ['DefaultArea - ShortTermDebts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'debtId',
						required: true,
						description: 'ID of the short-term-debt to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ShortTermDebt details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtEditResponse' }
							}
						}
					},
					404: {
						description: 'ShortTermDebt not found',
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
				summary: 'Update a short-term-debt (DefaultArea)',
				description: 'Modify an existing short-term-debt in the system',
				tags: ['DefaultArea - ShortTermDebts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'debtId',
						required: true,
						description: 'ID of the short-term-debt to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateShortTermDebtInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'ShortTermDebt updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtUpdateResponse' }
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
						description: 'ShortTermDebt not found',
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
				summary: 'Delete a short-term-debt (DefaultArea)',
				description: 'Remove a short-term-debt from the system',
				tags: ['DefaultArea - ShortTermDebts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'debtId',
						required: true,
						description: 'ID of the short-term-debt to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'ShortTermDebt deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtDeleteResponse' }
							}
						}
					},
					404: {
						description: 'ShortTermDebt not found',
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
		'/api/default-area/short-term-debts/detail/{debtId}': {
			get: {
				summary: 'Get detailed short-term-debt information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific short-term-debt',
				tags: ['DefaultArea - ShortTermDebts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'debtId',
						required: true,
						description: 'ID of the short-term-debt to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ShortTermDebt details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermDebtDetailResponse' }
							}
						}
					},
					404: {
						description: 'ShortTermDebt not found',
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
			ShortTermDebtListItem: {
				type: 'object',
				properties: {
					debtId: { type: 'string', format: 'uuid', description: 'debtId' },
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					debtType: { type: 'string', description: 'debtType' },
					amountBorrowed: { type: 'number', description: 'amountBorrowed' },
					borrowingDate: { type: 'string', format: 'date', description: 'borrowingDate' },
					repaymentDate: { type: 'string', format: 'date', description: 'repaymentDate' },
					interestRate: { type: 'number', description: 'interestRate' },
					outstandingBalance: { type: 'number', description: 'outstandingBalance' },
					status: { type: 'string', description: 'status' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['debtId', ' legalEntityId', ' currencyId', ' debtType', ' amountBorrowed', ' borrowingDate', ' repaymentDate', ' outstandingBalance', ' status', ' createdAt', ' updatedAt']
			},

			ShortTermDebtListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/ShortTermDebtListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of short-term-debts' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			ShortTermDebtSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique shortTermDebt identifier'},
					label: { type: 'string', format: 'uuid', description: 'ShortTermDebt display label'}
				},
				required: ['value', ' label']
			},

			ShortTermDebtSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/ShortTermDebtSelectItem' }
			},

			ShortTermDebtDetailResponse: {
				type: 'object',
				properties: {
					debtId: { type: 'string', format: 'uuid', description: 'debtId' },
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					debtType: { type: 'string', description: 'debtType' },
					amountBorrowed: { type: 'number', description: 'amountBorrowed' },
					borrowingDate: { type: 'string', format: 'date', description: 'borrowingDate' },
					repaymentDate: { type: 'string', format: 'date', description: 'repaymentDate' },
					interestRate: { type: 'number', nullable: true, description: 'interestRate' },
					outstandingBalance: { type: 'number', description: 'outstandingBalance' },
					status: { type: 'string', description: 'status' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateShortTermDebtInput: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					debtType: { type: 'string', description: 'debtType', example: 'debtType Option' },
					amountBorrowed: { type: 'number', description: 'amountBorrowed', example: 99.99 },
					borrowingDate: { type: 'string', format: 'date', description: 'borrowingDate', example: '2024-01-01' },
					repaymentDate: { type: 'string', format: 'date', description: 'repaymentDate', example: '2024-01-01' },
					interestRate: { type: 'number', description: 'interestRate', example: 99.99 },
					outstandingBalance: { type: 'number', description: 'outstandingBalance', example: 99.99 },
					status: { type: 'string', description: 'status', example: 'status Option' }
				},
				required: ['legalEntityId', 'currencyId', 'debtType', 'amountBorrowed', 'borrowingDate', 'repaymentDate', 'outstandingBalance', 'status']
			},

			ShortTermDebtCreateResponse: {
				type: 'object',
				properties: {
					debtId: { type: 'string', format: 'uuid' }
				}
			},

			ShortTermDebtEditResponse: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					debtType: { type: 'string', description: 'debtType' },
					amountBorrowed: { type: 'number', description: 'amountBorrowed' },
					borrowingDate: { type: 'string', format: 'date', description: 'borrowingDate' },
					repaymentDate: { type: 'string', format: 'date', description: 'repaymentDate' },
					interestRate: { type: 'number', nullable: true, description: 'interestRate' },
					outstandingBalance: { type: 'number', description: 'outstandingBalance' },
					status: { type: 'string', description: 'status' }
				}
			},

			UpdateShortTermDebtInput: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					debtType: { type: 'string', description: 'debtType' },
					amountBorrowed: { type: 'number', description: 'amountBorrowed' },
					borrowingDate: { type: 'string', format: 'date', description: 'borrowingDate' },
					repaymentDate: { type: 'string', format: 'date', description: 'repaymentDate' },
					interestRate: { type: 'number', description: 'interestRate' },
					outstandingBalance: { type: 'number', description: 'outstandingBalance' },
					status: { type: 'string', description: 'status' }
				},
				required: ['legalEntityId', 'currencyId', 'debtType', 'amountBorrowed', 'borrowingDate', 'repaymentDate', 'outstandingBalance', 'status']
			},

			ShortTermDebtUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'ShortTermDebt updated successfully' },
					data: {
						type: 'object',
						properties: {
							legalEntityId: { type: 'string', description: 'legalEntityId' },
							currencyId: { type: 'string', description: 'currencyId' },
							debtType: { type: 'string', description: 'debtType' },
							amountBorrowed: { type: 'number', description: 'amountBorrowed' },
							borrowingDate: { type: 'string', format: 'date', description: 'borrowingDate' },
							repaymentDate: { type: 'string', format: 'date', description: 'repaymentDate' },
							interestRate: { type: 'number', nullable: true, description: 'interestRate' },
							outstandingBalance: { type: 'number', description: 'outstandingBalance' },
							status: { type: 'string', description: 'status' }
						}
					}
				}
			},

			ShortTermDebtDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'ShortTermDebt deleted successfully' }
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

export default defaultAreaShortTermDebtSwagger;
