import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaBankAccountSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea BankAccount API',
		version: '1.0.0',
		description: 'API documentation for managing bank-accounts in the default-area area.',
	},
	paths: {
		'/api/default-area/bank-accounts': {
			get: {
				summary: 'Get list of bank-accounts (DefaultArea)',
				description: 'Retrieve a paginated list of bank-accounts with default-area access',
				tags: ['DefaultArea - BankAccounts'],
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
						description: 'Search term for filtering bank-accounts',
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
						name: 'accountNumber',
						description: 'Filter by accountNumber',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'bankName',
						description: 'Filter by bankName',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'accountType',
						description: 'Filter by accountType',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'currentBalance',
						description: 'Filter by currentBalance',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'isActive',
						description: 'Filter by isActive',
						schema: { type: 'boolean' }
					},
					{
						in: 'query',
						name: 'bicSwift',
						description: 'Filter by bicSwift',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'iban',
						description: 'Filter by iban',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'openingDate',
						description: 'Filter by openingDate',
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
						description: 'List of bank-accounts retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountListResponse' }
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
				summary: 'Create a new bank-account (DefaultArea)',
				description: 'Add a new bank-account to the system',
				tags: ['DefaultArea - BankAccounts'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateBankAccountInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'BankAccount created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountCreateResponse' }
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
		'/api/default-area/bank-accounts/select': {
			get: {
				summary: 'Get bank-accounts for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of bank-accounts for dropdown selection purposes',
				tags: ['DefaultArea - BankAccounts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering bank-accounts',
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
						description: 'BankAccount selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountSelectResponse' }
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
		'/api/default-area/bank-accounts/{bankAccountId}': {
			get: {
				summary: 'Get bank-account for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific bank-account for editing',
				tags: ['DefaultArea - BankAccounts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'bankAccountId',
						required: true,
						description: 'ID of the bank-account to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'BankAccount details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountEditResponse' }
							}
						}
					},
					404: {
						description: 'BankAccount not found',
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
				summary: 'Update a bank-account (DefaultArea)',
				description: 'Modify an existing bank-account in the system',
				tags: ['DefaultArea - BankAccounts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'bankAccountId',
						required: true,
						description: 'ID of the bank-account to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateBankAccountInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'BankAccount updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountUpdateResponse' }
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
						description: 'BankAccount not found',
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
				summary: 'Delete a bank-account (DefaultArea)',
				description: 'Remove a bank-account from the system',
				tags: ['DefaultArea - BankAccounts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'bankAccountId',
						required: true,
						description: 'ID of the bank-account to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'BankAccount deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountDeleteResponse' }
							}
						}
					},
					404: {
						description: 'BankAccount not found',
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
		'/api/default-area/bank-accounts/detail/{bankAccountId}': {
			get: {
				summary: 'Get detailed bank-account information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific bank-account',
				tags: ['DefaultArea - BankAccounts'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'bankAccountId',
						required: true,
						description: 'ID of the bank-account to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'BankAccount details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/BankAccountDetailResponse' }
							}
						}
					},
					404: {
						description: 'BankAccount not found',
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
			BankAccountListItem: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', format: 'uuid', description: 'bankAccountId' },
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					accountNumber: { type: 'string', description: 'accountNumber' },
					bankName: { type: 'string', description: 'bankName' },
					accountType: { type: 'string', description: 'accountType' },
					currentBalance: { type: 'number', description: 'currentBalance' },
					isActive: { type: 'boolean', description: 'isActive' },
					bicSwift: { type: 'string', description: 'bicSwift' },
					iban: { type: 'string', description: 'iban' },
					openingDate: { type: 'string', format: 'date', description: 'openingDate' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['bankAccountId', ' legalEntityId', ' currencyId', ' accountNumber', ' bankName', ' accountType', ' currentBalance', ' isActive', ' openingDate', ' createdAt', ' updatedAt']
			},

			BankAccountListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/BankAccountListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of bank-accounts' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			BankAccountSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique bankAccount identifier'},
					label: { type: 'string', description: 'BankAccount display label'}
				},
				required: ['value', ' label']
			},

			BankAccountSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/BankAccountSelectItem' }
			},

			BankAccountDetailResponse: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', format: 'uuid', description: 'bankAccountId' },
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					accountNumber: { type: 'string', description: 'accountNumber' },
					bankName: { type: 'string', description: 'bankName' },
					accountType: { type: 'string', description: 'accountType' },
					currentBalance: { type: 'number', description: 'currentBalance' },
					isActive: { type: 'boolean', description: 'isActive' },
					bicSwift: { type: 'string', nullable: true, description: 'bicSwift' },
					iban: { type: 'string', nullable: true, description: 'iban' },
					openingDate: { type: 'string', format: 'date', description: 'openingDate' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateBankAccountInput: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					accountNumber: { type: 'string', description: 'accountNumber', example: 'Example accountNumber' },
					bankName: { type: 'string', description: 'bankName', example: 'Example bankName' },
					accountType: { type: 'string', description: 'accountType', example: 'accountType Option' },
					currentBalance: { type: 'number', description: 'currentBalance', example: 99.99 },
					isActive: { type: 'boolean', description: 'isActive', example: true },
					bicSwift: { type: 'string', description: 'bicSwift', example: 'Example bicSwift' },
					iban: { type: 'string', description: 'iban', example: 'Example iban' },
					openingDate: { type: 'string', format: 'date', description: 'openingDate', example: '2024-01-01' }
				},
				required: ['legalEntityId', 'currencyId', 'accountNumber', 'bankName', 'accountType', 'currentBalance', 'isActive', 'openingDate']
			},

			BankAccountCreateResponse: {
				type: 'object',
				properties: {
					bankAccountId: { type: 'string', format: 'uuid' }
				}
			},

			BankAccountEditResponse: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					accountNumber: { type: 'string', description: 'accountNumber' },
					bankName: { type: 'string', description: 'bankName' },
					accountType: { type: 'string', description: 'accountType' },
					currentBalance: { type: 'number', description: 'currentBalance' },
					isActive: { type: 'boolean', description: 'isActive' },
					bicSwift: { type: 'string', nullable: true, description: 'bicSwift' },
					iban: { type: 'string', nullable: true, description: 'iban' },
					openingDate: { type: 'string', format: 'date', description: 'openingDate' }
				}
			},

			UpdateBankAccountInput: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					accountNumber: { type: 'string', description: 'accountNumber' },
					bankName: { type: 'string', description: 'bankName' },
					accountType: { type: 'string', description: 'accountType' },
					currentBalance: { type: 'number', description: 'currentBalance' },
					isActive: { type: 'boolean', description: 'isActive' },
					bicSwift: { type: 'string', description: 'bicSwift' },
					iban: { type: 'string', description: 'iban' },
					openingDate: { type: 'string', format: 'date', description: 'openingDate' }
				},
				required: ['legalEntityId', 'currencyId', 'accountNumber', 'bankName', 'accountType', 'currentBalance', 'isActive', 'openingDate']
			},

			BankAccountUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'BankAccount updated successfully' },
					data: {
						type: 'object',
						properties: {
							legalEntityId: { type: 'string', description: 'legalEntityId' },
							currencyId: { type: 'string', description: 'currencyId' },
							accountNumber: { type: 'string', description: 'accountNumber' },
							bankName: { type: 'string', description: 'bankName' },
							accountType: { type: 'string', description: 'accountType' },
							currentBalance: { type: 'number', description: 'currentBalance' },
							isActive: { type: 'boolean', description: 'isActive' },
							bicSwift: { type: 'string', nullable: true, description: 'bicSwift' },
							iban: { type: 'string', nullable: true, description: 'iban' },
							openingDate: { type: 'string', format: 'date', description: 'openingDate' }
						}
					}
				}
			},

			BankAccountDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'BankAccount deleted successfully' }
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

export default defaultAreaBankAccountSwagger;
