import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaTransactionSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea Transaction API',
		version: '1.0.0',
		description: 'API documentation for managing transactions in the default-area area.',
	},
	paths: {
		'/api/default-area/transactions': {
			get: {
				summary: 'Get list of transactions (DefaultArea)',
				description: 'Retrieve a paginated list of transactions with default-area access',
				tags: ['DefaultArea - Transactions'],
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
						description: 'Search term for filtering transactions',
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
						name: 'transactionType',
						description: 'Filter by transactionType',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'amount',
						description: 'Filter by amount',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'transactionDate',
						description: 'Filter by transactionDate',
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
						name: 'referenceNumber',
						description: 'Filter by referenceNumber',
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
						name: 'relatedTransactionId',
						description: 'Filter by relatedTransactionId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'approvedBy',
						description: 'Filter by approvedById',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'approvalDate',
						description: 'Filter by approvalDate',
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
						description: 'List of transactions retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionListResponse' }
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
				summary: 'Create a new transaction (DefaultArea)',
				description: 'Add a new transaction to the system',
				tags: ['DefaultArea - Transactions'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateTransactionInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'Transaction created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionCreateResponse' }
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
		'/api/default-area/transactions/select': {
			get: {
				summary: 'Get transactions for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of transactions for dropdown selection purposes',
				tags: ['DefaultArea - Transactions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering transactions',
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
						description: 'Transaction selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionSelectResponse' }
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
		'/api/default-area/transactions/{transactionId}': {
			get: {
				summary: 'Get transaction for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific transaction for editing',
				tags: ['DefaultArea - Transactions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'transactionId',
						required: true,
						description: 'ID of the transaction to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'Transaction details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionEditResponse' }
							}
						}
					},
					404: {
						description: 'Transaction not found',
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
				summary: 'Update a transaction (DefaultArea)',
				description: 'Modify an existing transaction in the system',
				tags: ['DefaultArea - Transactions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'transactionId',
						required: true,
						description: 'ID of the transaction to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateTransactionInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'Transaction updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionUpdateResponse' }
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
						description: 'Transaction not found',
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
				summary: 'Delete a transaction (DefaultArea)',
				description: 'Remove a transaction from the system',
				tags: ['DefaultArea - Transactions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'transactionId',
						required: true,
						description: 'ID of the transaction to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'Transaction deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionDeleteResponse' }
							}
						}
					},
					404: {
						description: 'Transaction not found',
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
		'/api/default-area/transactions/detail/{transactionId}': {
			get: {
				summary: 'Get detailed transaction information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific transaction',
				tags: ['DefaultArea - Transactions'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'transactionId',
						required: true,
						description: 'ID of the transaction to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'Transaction details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/TransactionDetailResponse' }
							}
						}
					},
					404: {
						description: 'Transaction not found',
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
			TransactionListItem: {
				type: 'object',
				properties: {
					transactionId: { type: 'string', format: 'uuid', description: 'transactionId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					transactionType: { type: 'string', description: 'transactionType' },
					amount: { type: 'number', description: 'amount' },
					transactionDate: { type: 'string', format: 'date-time', description: 'transactionDate' },
					description: { type: 'string', description: 'description' },
					referenceNumber: { type: 'string', description: 'referenceNumber' },
					status: { type: 'string', description: 'status' },
					relatedTransactionId: { type: 'string', description: 'relatedTransactionId' },
					approvedBy: { type: 'string', description: 'approvedById' },
					approvalDate: { type: 'string', format: 'date-time', description: 'approvalDate' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['transactionId', ' bankAccountId', ' currencyId', ' transactionType', ' amount', ' transactionDate', ' status', ' createdAt', ' updatedAt']
			},

			TransactionListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/TransactionListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of transactions' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			TransactionSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique transaction identifier'},
					label: { type: 'string', description: 'Transaction display label'}
				},
				required: ['value', ' label']
			},

			TransactionSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/TransactionSelectItem' }
			},

			TransactionDetailResponse: {
				type: 'object',
				properties: {
					transactionId: { type: 'string', format: 'uuid', description: 'transactionId' },
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					transactionType: { type: 'string', description: 'transactionType' },
					amount: { type: 'number', description: 'amount' },
					transactionDate: { type: 'string', format: 'date-time', description: 'transactionDate' },
					description: { type: 'string', nullable: true, description: 'description' },
					referenceNumber: { type: 'string', nullable: true, description: 'referenceNumber' },
					status: { type: 'string', description: 'status' },
					relatedTransactionId: { type: 'string', nullable: true, description: 'relatedTransactionId' },
					approvedBy: { type: 'string', nullable: true, description: 'approvedById' },
					approvalDate: { type: 'string', format: 'date-time', nullable: true, description: 'approvalDate' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateTransactionInput: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					transactionType: { type: 'string', description: 'transactionType', example: 'transactionType Option' },
					amount: { type: 'number', description: 'amount', example: 99.99 },
					transactionDate: { type: 'string', format: 'date-time', description: 'transactionDate', example: '2024-01-01T12:00:00Z' },
					description: { type: 'string', description: 'description' },
					referenceNumber: { type: 'string', description: 'referenceNumber', example: 'Example referenceNumber' },
					status: { type: 'string', description: 'status', example: 'status Option' },
					relatedTransactionId: { type: 'string', description: 'relatedTransactionId' },
					approvedBy: { type: 'string', description: 'approvedById' },
					approvalDate: { type: 'string', format: 'date-time', description: 'approvalDate', example: '2024-01-01T12:00:00Z' }
				},
				required: ['bankAccountId', 'currencyId', 'transactionType', 'amount', 'transactionDate', 'status']
			},

			TransactionCreateResponse: {
				type: 'object',
				properties: {
					transactionId: { type: 'string', format: 'uuid' }
				}
			},

			TransactionEditResponse: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					transactionType: { type: 'string', description: 'transactionType' },
					amount: { type: 'number', description: 'amount' },
					transactionDate: { type: 'string', format: 'date-time', description: 'transactionDate' },
					description: { type: 'string', nullable: true, description: 'description' },
					referenceNumber: { type: 'string', nullable: true, description: 'referenceNumber' },
					status: { type: 'string', description: 'status' },
					relatedTransactionId: { type: 'string', nullable: true, description: 'relatedTransactionId' },
					approvedBy: { type: 'string', nullable: true, description: 'approvedById' },
					approvalDate: { type: 'string', format: 'date-time', nullable: true, description: 'approvalDate' }
				}
			},

			UpdateTransactionInput: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', description: 'bankAccountId' },
					currencyId: { type: 'string', description: 'currencyId' },
					transactionType: { type: 'string', description: 'transactionType' },
					amount: { type: 'number', description: 'amount' },
					transactionDate: { type: 'string', format: 'date-time', description: 'transactionDate' },
					description: { type: 'string', description: 'description' },
					referenceNumber: { type: 'string', description: 'referenceNumber' },
					status: { type: 'string', description: 'status' },
					relatedTransactionId: { type: 'string', description: 'relatedTransactionId' },
					approvedBy: { type: 'string', description: 'approvedById' },
					approvalDate: { type: 'string', format: 'date-time', description: 'approvalDate' }
				},
				required: ['bankAccountId', 'currencyId', 'transactionType', 'amount', 'transactionDate', 'status']
			},

			TransactionUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'Transaction updated successfully' },
					data: {
						type: 'object',
						properties: {
							bankAccountId: { type: 'string', description: 'bankAccountId' },
							currencyId: { type: 'string', description: 'currencyId' },
							transactionType: { type: 'string', description: 'transactionType' },
							amount: { type: 'number', description: 'amount' },
							transactionDate: { type: 'string', format: 'date-time', description: 'transactionDate' },
							description: { type: 'string', nullable: true, description: 'description' },
							referenceNumber: { type: 'string', nullable: true, description: 'referenceNumber' },
							status: { type: 'string', description: 'status' },
							relatedTransactionId: { type: 'string', nullable: true, description: 'relatedTransactionId' },
							approvedBy: { type: 'string', nullable: true, description: 'approvedById' },
							approvalDate: { type: 'string', format: 'date-time', nullable: true, description: 'approvalDate' }
						}
					}
				}
			},

			TransactionDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'Transaction deleted successfully' }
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

export default defaultAreaTransactionSwagger;
