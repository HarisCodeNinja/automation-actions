import { SwaggerDefinition } from 'swagger-jsdoc';

const defaultAreaAuditTrailSwagger: SwaggerDefinition = {
	openapi: '3.0.0',
	info: {
		title: 'DefaultArea AuditTrail API',
		version: '1.0.0',
		description: 'API documentation for managing audit-trails in the default-area area.',
	},
	paths: {
		'/api/default-area/audit-trails': {
			get: {
				summary: 'Get list of audit-trails (DefaultArea)',
				description: 'Retrieve a paginated list of audit-trails with default-area access',
				tags: ['DefaultArea - AuditTrails'],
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
						description: 'Search term for filtering audit-trails',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'userId',
						description: 'Filter by userId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'actionType',
						description: 'Filter by actionType',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'tableName',
						description: 'Filter by tableName',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'recordId',
						description: 'Filter by recordId',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'oldValue',
						description: 'Filter by oldValue',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'newValue',
						description: 'Filter by newValue',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'timestamp',
						description: 'Filter by timestamp',
						schema: { type: 'string' }
					},
					{
						in: 'query',
						name: 'ipAddress',
						description: 'Filter by ipAddress',
						schema: { type: 'string' }
					},
				],
				responses: {
					200: {
						description: 'List of audit-trails retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailListResponse' }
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
				summary: 'Create a new audit-trail (DefaultArea)',
				description: 'Add a new audit-trail to the system',
				tags: ['DefaultArea - AuditTrails'],
				security: [{ bearerAuth: [] }],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreateAuditTrailInput' }
						}
					}
				},
				responses: {
					201: {
						description: 'AuditTrail created successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailCreateResponse' }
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
		'/api/default-area/audit-trails/select': {
			get: {
				summary: 'Get audit-trails for selection dropdown (DefaultArea)',
				description: 'Retrieve a simplified list of audit-trails for dropdown selection purposes',
				tags: ['DefaultArea - AuditTrails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'query',
						name: 'search',
						description: 'Search term for filtering audit-trails',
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
						description: 'AuditTrail selection list retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailSelectResponse' }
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
		'/api/default-area/audit-trails/{auditTrailId}': {
			get: {
				summary: 'Get audit-trail for editing (DefaultArea)',
				description: 'Retrieve detailed information about a specific audit-trail for editing',
				tags: ['DefaultArea - AuditTrails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'auditTrailId',
						required: true,
						description: 'ID of the audit-trail to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'AuditTrail details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailEditResponse' }
							}
						}
					},
					404: {
						description: 'AuditTrail not found',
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
				summary: 'Update a audit-trail (DefaultArea)',
				description: 'Modify an existing audit-trail in the system',
				tags: ['DefaultArea - AuditTrails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'auditTrailId',
						required: true,
						description: 'ID of the audit-trail to update',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/UpdateAuditTrailInput' }
						}
					}
				},
				responses: {
					200: {
						description: 'AuditTrail updated successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailUpdateResponse' }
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
						description: 'AuditTrail not found',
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
				summary: 'Delete a audit-trail (DefaultArea)',
				description: 'Remove a audit-trail from the system',
				tags: ['DefaultArea - AuditTrails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'auditTrailId',
						required: true,
						description: 'ID of the audit-trail to delete',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					202: {
						description: 'AuditTrail deletion accepted',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailDeleteResponse' }
							}
						}
					},
					404: {
						description: 'AuditTrail not found',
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
		'/api/default-area/audit-trails/detail/{auditTrailId}': {
			get: {
				summary: 'Get detailed audit-trail information (DefaultArea)',
				description: 'Retrieve comprehensive details about a specific audit-trail',
				tags: ['DefaultArea - AuditTrails'],
				security: [{ bearerAuth: [] }],
				parameters: [
					{
						in: 'path',
						name: 'auditTrailId',
						required: true,
						description: 'ID of the audit-trail to retrieve',
						schema: { type: 'string', format: 'uuid' }
					}
				],
				responses: {
					200: {
						description: 'AuditTrail details retrieved successfully',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/AuditTrailDetailResponse' }
							}
						}
					},
					404: {
						description: 'AuditTrail not found',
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
			AuditTrailListItem: {
				type: 'object',
				properties: {
					auditTrailId: { type: 'string', format: 'uuid', description: 'auditTrailId' },
					userId: { type: 'string', description: 'userId' },
					actionType: { type: 'string', description: 'actionType' },
					tableName: { type: 'string', description: 'tableName' },
					recordId: { type: 'string', description: 'recordId' },
					oldValue: { type: 'string', description: 'oldValue' },
					newValue: { type: 'string', description: 'newValue' },
					timestamp: { type: 'string', format: 'date-time', description: 'timestamp' },
					ipAddress: { type: 'string', description: 'ipAddress' }
				},
				required: ['auditTrailId', ' actionType', ' tableName', ' timestamp']
			},

			AuditTrailListResponse: {
				type: 'object',
				properties: {
					data: {
						type: 'array',
						items: { $ref: '#/components/schemas/AuditTrailListItem' }
					},
					meta: {
						type: 'object',
						properties: {
							total: { type: 'integer', description: 'Total number of audit-trails' },
							page: { type: 'integer', description: 'Current page number' },
							pageSize: { type: 'integer', description: 'Number of items per page' }
						}
					}
				},
				required: ['data', 'meta']
			},

			AuditTrailSelectItem: {
				type: 'object',
				properties: {
					value: { type: 'string', format: 'uuid', description: 'Unique auditTrail identifier'},
					label: { type: 'string', description: 'AuditTrail display label'}
				},
				required: ['value', ' label']
			},

			AuditTrailSelectResponse: {
				type: 'array',
				items: { $ref: '#/components/schemas/AuditTrailSelectItem' }
			},

			AuditTrailDetailResponse: {
				type: 'object',
				properties: {
					auditTrailId: { type: 'string', format: 'uuid', description: 'auditTrailId' },
					userId: { type: 'string', nullable: true, description: 'userId' },
					actionType: { type: 'string', description: 'actionType' },
					tableName: { type: 'string', description: 'tableName' },
					recordId: { type: 'string', nullable: true, description: 'recordId' },
					oldValue: { type: 'string', nullable: true, description: 'oldValue' },
					newValue: { type: 'string', nullable: true, description: 'newValue' },
					timestamp: { type: 'string', format: 'date-time', description: 'timestamp' },
					ipAddress: { type: 'string', nullable: true, description: 'ipAddress' }
				}
			},

			CreateAuditTrailInput: {
				type: 'object',
				properties: {
					userId: { type: 'string', description: 'userId' },
					actionType: { type: 'string', description: 'actionType', example: 'Example actionType' },
					tableName: { type: 'string', description: 'tableName', example: 'Example tableName' },
					recordId: { type: 'string', description: 'recordId', example: 'Example recordId' },
					oldValue: { type: 'string', description: 'oldValue' },
					newValue: { type: 'string', description: 'newValue' }
				},
				required: ['actionType', 'tableName']
			},

			AuditTrailCreateResponse: {
				type: 'object',
				properties: {
					auditTrailId: { type: 'string', format: 'uuid' }
				}
			},

			AuditTrailEditResponse: {
				type: 'object',
				properties: {
					userId: { type: 'string', nullable: true, description: 'userId' },
					actionType: { type: 'string', description: 'actionType' },
					tableName: { type: 'string', description: 'tableName' },
					recordId: { type: 'string', nullable: true, description: 'recordId' },
					oldValue: { type: 'string', nullable: true, description: 'oldValue' },
					newValue: { type: 'string', nullable: true, description: 'newValue' }
				}
			},

			UpdateAuditTrailInput: {
				type: 'object',
				properties: {
					userId: { type: 'string', description: 'userId' },
					actionType: { type: 'string', description: 'actionType' },
					tableName: { type: 'string', description: 'tableName' },
					recordId: { type: 'string', description: 'recordId' },
					oldValue: { type: 'string', description: 'oldValue' },
					newValue: { type: 'string', description: 'newValue' }
				},
				required: ['actionType', 'tableName']
			},

			AuditTrailUpdateResponse: {
				type: 'object',
				properties: {
					message: { type: 'string', example: 'AuditTrail updated successfully' },
					data: {
						type: 'object',
						properties: {
							userId: { type: 'string', nullable: true, description: 'userId' },
							actionType: { type: 'string', description: 'actionType' },
							tableName: { type: 'string', description: 'tableName' },
							recordId: { type: 'string', nullable: true, description: 'recordId' },
							oldValue: { type: 'string', nullable: true, description: 'oldValue' },
							newValue: { type: 'string', nullable: true, description: 'newValue' }
						}
					}
				}
			},

			AuditTrailDeleteResponse: {
				type: 'object',
				properties: {
					messageCode: { type: 'string' },
					message: { type: 'string', example: 'AuditTrail deleted successfully' }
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

export default defaultAreaAuditTrailSwagger;
