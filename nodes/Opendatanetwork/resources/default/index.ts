import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Find All Available Data For Some Entities",
					"value": "Find All Available Data For Some Entities",
					"action": "Find all available data for some entities",
					"description": "Find all available data for some entities",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/data/v1/availability/"
						}
					}
				},
				{
					"name": "Get Constraint Permutations For Entities",
					"value": "Get Constraint Permutations For Entities",
					"action": "Get constraint permutations for entities",
					"description": "Get constraint permutations for entities",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/data/v1/constraint/{{$parameter[\"variable\"]}}"
						}
					}
				},
				{
					"name": "Create A Map",
					"value": "Create A Map",
					"action": "Create a map",
					"description": "Create a map",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/data/v1/map/new"
						}
					}
				},
				{
					"name": "Get Values For Variables",
					"value": "Get Values For Variables",
					"action": "Get values for variables",
					"description": "Get values for variables",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/data/v1/values"
						}
					}
				},
				{
					"name": "Get Entities",
					"value": "Get Entities",
					"action": "Get Entities",
					"description": "Get Entities",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/entity/v1"
						}
					}
				},
				{
					"name": "Find The Relatives Of An Entity",
					"value": "Find The Relatives Of An Entity",
					"action": "Find the relatives of an entity",
					"description": "Find the relatives of an entity",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/entity/v1/{{$parameter[\"relation\"]}}"
						}
					}
				},
				{
					"name": "Get Datasets",
					"value": "Get Datasets",
					"action": "Get datasets",
					"description": "Get datasets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/search/v1/dataset"
						}
					}
				},
				{
					"name": "Get Questions",
					"value": "Get Questions",
					"action": "Get questions",
					"description": "Get questions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/search/v1/question"
						}
					}
				},
				{
					"name": "Get Suggestions",
					"value": "Get Suggestions",
					"action": "Get suggestions",
					"description": "Get suggestions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/suggest/v1/{{$parameter[\"type\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /data/v1/availability/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find All Available Data For Some Entities"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"required": true,
			"description": "Comma separated list of entity IDs.",
			"default": "0100000US,0400000US53",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find All Available Data For Some Entities"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find All Available Data For Some Entities"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find All Available Data For Some Entities"
					]
				}
			}
		},
		{
			"displayName": "GET /data/v1/constraint/{variable}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Constraint Permutations For Entities"
					]
				}
			}
		},
		{
			"displayName": "Variable",
			"name": "variable",
			"required": true,
			"description": "Full ID of the variable to retrieve.",
			"default": "demographics.population.count",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Constraint Permutations For Entities"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"required": true,
			"description": "Comma separated list of entity IDs.",
			"default": "0100000US,0400000US53",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Constraint Permutations For Entities"
					]
				}
			}
		},
		{
			"displayName": "Constraint",
			"name": "constraint",
			"required": true,
			"description": "Constraint to use.",
			"default": "year",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "constraint",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Constraint Permutations For Entities"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Constraint Permutations For Entities"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Constraint Permutations For Entities"
					]
				}
			}
		},
		{
			"displayName": "GET /data/v1/map/new",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A Map"
					]
				}
			}
		},
		{
			"displayName": "Variable",
			"name": "variable",
			"required": true,
			"description": "A single variable ID.",
			"default": "demographics.population.count",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "variable",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A Map"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"required": true,
			"description": "A comma separated list of entity IDs.\nEntities must have the same type and represent geographical regions.",
			"default": "0400000US53,0400000US08",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A Map"
					]
				}
			}
		},
		{
			"displayName": "Constraint",
			"name": "constraint",
			"description": "Values must be specified for each constraint in the dataset.\nFor example, to generate map data for `demographics.population.count`,\nyou must specify a value for `year` by passing `year=2013`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "constraint",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A Map"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A Map"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A Map"
					]
				}
			}
		},
		{
			"displayName": "GET /data/v1/values",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "Variable",
			"name": "variable",
			"required": true,
			"description": "Comma separated list of variable IDs.\nDefaults to retrieving all variables.\nIt is also possible to pass in a topic such as\n`demographics`, or a dataset such as `demographics.population`,\nwhich would both be equivalent to specifying\n`demographics.population.count` and `demographics.population.change`.\nNote that only variables in the same dataset are allowed.",
			"default": "demographics.population.count",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "variable",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"description": "Comma separated list of entity IDs.\nDefaults to retrieving all entities.\nNote that since there is currently no results pagination,\nretrieving values for all entities may produce incomplete results.",
			"default": "0100000US,0400000US53",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "Forecast",
			"name": "forecast",
			"description": "Number of steps to forecast.\nMust be an integer between 0 and 20.\nForecasts are produced using linear extrapolation\non the data. They are only available when retrieving\ndata for a single variable across many numerical\nconstraint options.\n\n+ Default `0`",
			"default": "3",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "forecast",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "Describe",
			"name": "describe",
			"description": "Whether or not to produce a description of the data.\nSet to `true` to produce a description.\nDescriptions are not available if no entities are specified.\n\n+ Default `false`",
			"default": "false",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "describe",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "If format is set to `google`, the data frame will be formatted\nas a [Google Visualizations data table](https://developers.google.com/chart/interactive/docs/reference#datatable-class).\nIf the format is not provided or invalid, then the frame\nwill be formatted normally.",
			"default": "google",
			"type": "options",
			"options": [
				{
					"name": "Google",
					"value": "google"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Values For Variables"
					]
				}
			}
		},
		{
			"displayName": "GET /entity/v1",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entities"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"description": "ID of the entity.",
			"default": "0400000US53",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entities"
					]
				}
			}
		},
		{
			"displayName": "Entity Name",
			"name": "entity_name",
			"description": "Name of the entity.",
			"default": "washington",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entities"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entity_type",
			"description": "Type of the entity.",
			"default": "region.state",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entities"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entities"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Entities"
					]
				}
			}
		},
		{
			"displayName": "GET /entity/v1/{relation}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "Relation",
			"name": "relation",
			"required": true,
			"description": "The type of relation to find.",
			"default": "parent",
			"type": "options",
			"options": [
				{
					"name": "Parent",
					"value": "parent"
				},
				{
					"name": "Child",
					"value": "child"
				},
				{
					"name": "Sibling",
					"value": "sibling"
				},
				{
					"name": "Peer",
					"value": "peer"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"required": true,
			"description": "ID of the target entity.",
			"default": "0400000US53",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "Variable Id",
			"name": "variable_id",
			"description": "If this parameter is included, only entities with data for the given\nvariable will be returned. Note that this may cause the number of\nentities returned to be less than the specified `limit`.",
			"default": "demographics.population.seattle",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "variable_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Maximum number of entities in each group.\nMust be an integer from 1 to 1000.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Find The Relatives Of An Entity"
					]
				}
			}
		},
		{
			"displayName": "GET /search/v1/dataset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "Entity Id",
			"name": "entity_id",
			"description": "Entities to use in formulating the query.",
			"default": "0100000US",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "entity_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "Dataset Id",
			"name": "dataset_id",
			"description": "If included, the search terms of the dataset\nwill be used in the query.",
			"default": "demographics.population",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dataset_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Maximum number of results to return.\nMust be an integer from 0 to 50000.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Number of results to skip.\nUsed for pagination.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Datasets"
					]
				}
			}
		},
		{
			"displayName": "GET /search/v1/question",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "String to search against.",
			"default": "seattle",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Maximum number of results to return.\nMust be an integer from 0 to 50000.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Number of results to skip.\nUsed for pagination.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Questions"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Questions"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /suggest/v1/{type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "Type of the object to find.",
			"default": "entity",
			"type": "options",
			"options": [
				{
					"name": "Entity",
					"value": "entity"
				},
				{
					"name": "Category",
					"value": "category"
				},
				{
					"name": "Publisher",
					"value": "publisher"
				},
				{
					"name": "Dataset",
					"value": "dataset"
				},
				{
					"name": "Question",
					"value": "question"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "Query to match.",
			"default": "seattl",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Maximum number of results to return.\nMust be an integer from 0 to 100.",
			"default": 5,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
		{
			"displayName": "Variable Id",
			"name": "variable_id",
			"description": "This parameter is only available when suggesting entities with `type=entity`.\nIf it is provided, suggestions will be filtered to include\nonly entities that have data for the given variable.\n\nIf the variable provided is invalid, no entities will be returned.\n\nNote that this filtering will increase response time significantly,\nso it should only be used when necessary.",
			"default": "demographics.population.count",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "variable_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
		{
			"displayName": "App Token",
			"name": "app_token",
			"description": "The [Socrata App Token](https://dev.socrata.com/docs/app-tokens.html) to be\nused with your request. The `app_token` parameter is required if an app token is not passed via the `X-App-Token` HTTP header. Clients must [register for their own app tokens](https://dev.socrata.com/docs/app-tokens.html).",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
		{
			"displayName": "X App Token",
			"name": "X-App-Token",
			"description": "e.g. cQovpGcdUT1CSzgYk0KPYdAI0",
			"default": "cQovpGcdUT1CSzgYk0KPYdAI0",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-App-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Suggestions"
					]
				}
			}
		},
];
