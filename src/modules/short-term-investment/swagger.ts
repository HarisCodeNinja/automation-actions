import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaShortTermInvestmentSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea ShortTermInvestment API',
		version: '1.0.0',
		description: 'API documentation for managing short-term-investments in the default-area area.',
	},
	paths: {
		'/api/default-area/short-term-investments': {
			get: {
				summary: 'Get list of short-term-investments (DefaultArea)',
				description: 'Retrieve a paginated list of short-term-investments with default-area access',
				tags: ['DefaultArea - ShortTermInvestments'],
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
						description: 'Search term for filtering short-term-investments',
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
						name: 'investmentType',
						description: 'Filter by investmentType',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'amountInvested',
						description: 'Filter by amountInvested',
						schema: { type: 'number' }
					},
					{
						in: 'query',
						name: 'investmentDate',
						description: 'Filter by investmentDate',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'maturityDate',
						description: 'Filter by maturityDate',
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
						name: 'expectedReturn',
						description: 'Filter by expectedReturn',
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
						description: 'List of short-term-investments retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentListResponse' }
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
				summary: 'Create a new short-term-investment (DefaultArea)',
				description: 'Add a new short-term-investment to the system',
				tags: ['DefaultArea - ShortTermInvestments'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateShortTermInvestmentInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'ShortTermInvestment created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentCreateResponse' }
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
		'/api/default-area/short-term-investments/select': {
			get: {
				summary: 'Get short-term-investments for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of short-term-investments for dropdown selection purposes',
				tags: ['DefaultArea - ShortTermInvestments'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering short-term-investments',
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
						description: 'ShortTermInvestment selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentSelectResponse' }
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
		'/api/default-area/short-term-investments/{investmentId}': {
			get: {
				summary: 'Get short-term-investment for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific short-term-investment for editing',
				tags: ['DefaultArea - ShortTermInvestments'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'investmentId',
						required: true,
						description: 'ID of the short-term-investment to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ShortTermInvestment details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentEditResponse' }
							}
						}
					},
					404: {
						description: 'ShortTermInvestment not found',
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
				summary: 'Update a short-term-investment (DefaultArea)',
				description: 'Modify an existing short-term-investment in the system',
				tags: ['DefaultArea - ShortTermInvestments'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'investmentId',
						required: true,
						description: 'ID of the short-term-investment to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateShortTermInvestmentInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'ShortTermInvestment updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentUpdateResponse' }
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
						description: 'ShortTermInvestment not found',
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
				summary: 'Delete a short-term-investment (DefaultArea)',
				description: 'Remove a short-term-investment from the system',
				tags: ['DefaultArea - ShortTermInvestments'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'investmentId',
						required: true,
						description: 'ID of the short-term-investment to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'ShortTermInvestment deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentDeleteResponse' }
							}
						}
					},
					404: {
						description: 'ShortTermInvestment not found',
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
		'/api/default-area/short-term-investments/detail/{investmentId}': {
			get: {
				summary: 'Get detailed short-term-investment information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific short-term-investment',
				tags: ['DefaultArea - ShortTermInvestments'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'investmentId',
						required: true,
						description: 'ID of the short-term-investment to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'ShortTermInvestment details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/ShortTermInvestmentDetailResponse' }
							}
						}
					},
					404: {
						description: 'ShortTermInvestment not found',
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
			ShortTermInvestmentListItem: {
				type: 'object',
				properties: {
					investmentId: { type: 'string', format: 'uuid', description: 'investmentId' },
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					investmentType: { type: 'string', description: 'investmentType' },
					amountInvested: { type: 'number', description: 'amountInvested' },
					investmentDate: { type: 'string', format: 'date', description: 'investmentDate' },
					maturityDate: { type: 'string', format: 'date', description: 'maturityDate' },
					interestRate: { type: 'number', description: 'interestRate' },
					expectedReturn: { type: 'number', description: 'expectedReturn' },
					status: { type: 'string', description: 'status' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				},
				required: ['investmentId', ' legalEntityId', ' currencyId', ' investmentType', ' amountInvested', ' investmentDate', ' maturityDate', ' status', ' createdAt', ' updatedAt']
			},

			ShortTermInvestmentListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/ShortTermInvestmentListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of short-term-investments' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			ShortTermInvestmentSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique shortTermInvestment identifier'},
					label: { type: 'string', format: 'uuid', description: 'ShortTermInvestment display label'}
				},
				required: ['value', ' label']
			},

			ShortTermInvestmentSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/ShortTermInvestmentSelectItem' }
			},

			ShortTermInvestmentDetailResponse: {
				type: 'object',
				properties: {
					investmentId: { type: 'string', format: 'uuid', description: 'investmentId' },
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					investmentType: { type: 'string', description: 'investmentType' },
					amountInvested: { type: 'number', description: 'amountInvested' },
					investmentDate: { type: 'string', format: 'date', description: 'investmentDate' },
					maturityDate: { type: 'string', format: 'date', description: 'maturityDate' },
					interestRate: { type: 'number', nullable: true, description: 'interestRate' },
					expectedReturn: { type: 'number', nullable: true, description: 'expectedReturn' },
					status: { type: 'string', description: 'status' },
					createdAt: { type: 'string', format: 'date-time', description: 'createdAt' },
					updatedAt: { type: 'string', format: 'date-time', description: 'updatedAt' }
				}
			},

			CreateShortTermInvestmentInput: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					investmentType: { type: 'string', description: 'investmentType', example: 'investmentType Option' },
					amountInvested: { type: 'number', description: 'amountInvested', example: 99.99 },
					investmentDate: { type: 'string', format: 'date', description: 'investmentDate', example: '2024-01-01' },
					maturityDate: { type: 'string', format: 'date', description: 'maturityDate', example: '2024-01-01' },
					interestRate: { type: 'number', description: 'interestRate', example: 99.99 },
					expectedReturn: { type: 'number', description: 'expectedReturn', example: 99.99 },
					status: { type: 'string', description: 'status', example: 'status Option' }
				},
				required: ['legalEntityId', 'currencyId', 'investmentType', 'amountInvested', 'investmentDate', 'maturityDate', 'status']
			},

			ShortTermInvestmentCreateResponse: {
				type: 'object',
				properties: {
					investmentId: { type: 'string', format: 'uuid' }
				}
			},

			ShortTermInvestmentEditResponse: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					investmentType: { type: 'string', description: 'investmentType' },
					amountInvested: { type: 'number', description: 'amountInvested' },
					investmentDate: { type: 'string', format: 'date', description: 'investmentDate' },
					maturityDate: { type: 'string', format: 'date', description: 'maturityDate' },
					interestRate: { type: 'number', nullable: true, description: 'interestRate' },
					expectedReturn: { type: 'number', nullable: true, description: 'expectedReturn' },
					status: { type: 'string', description: 'status' }
				}
			},

			UpdateShortTermInvestmentInput: {
				type: 'object',
				properties: {
					legalEntityId: { type: 'string', description: 'legalEntityId' },
					currencyId: { type: 'string', description: 'currencyId' },
					investmentType: { type: 'string', description: 'investmentType' },
					amountInvested: { type: 'number', description: 'amountInvested' },
					investmentDate: { type: 'string', format: 'date', description: 'investmentDate' },
					maturityDate: { type: 'string', format: 'date', description: 'maturityDate' },
					interestRate: { type: 'number', description: 'interestRate' },
					expectedReturn: { type: 'number', description: 'expectedReturn' },
					status: { type: 'string', description: 'status' }
				},
				required: ['legalEntityId', 'currencyId', 'investmentType', 'amountInvested', 'investmentDate', 'maturityDate', 'status']
			},

			ShortTermInvestmentUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'ShortTermInvestment updated successfully' },
					data: {
						type: 'object',
						properties: {
							legalEntityId: { type: 'string', description: 'legalEntityId' },
							currencyId: { type: 'string', description: 'currencyId' },
							investmentType: { type: 'string', description: 'investmentType' },
							amountInvested: { type: 'number', description: 'amountInvested' },
							investmentDate: { type: 'string', format: 'date', description: 'investmentDate' },
							maturityDate: { type: 'string', format: 'date', description: 'maturityDate' },
							interestRate: { type: 'number', nullable: true, description: 'interestRate' },
							expectedReturn: { type: 'number', nullable: true, description: 'expectedReturn' },
							status: { type: 'string', description: 'status' }
						}
					}
				}
			},

			ShortTermInvestmentDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'ShortTermInvestment deleted successfully' }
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

export default defaultAreaShortTermInvestmentSwagger;
