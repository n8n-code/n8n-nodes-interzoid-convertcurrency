import type { INodeProperties } from 'n8n-workflow';

export const liveCurrencyRateConversionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Live Currency Rate Conversion"
					]
				}
			},
			"options": [
				{
					"name": "Convertcurrency",
					"value": "Convertcurrency",
					"action": "Converts amount in one currency to that of another",
					"description": "Provide an amount in one currency (EUR, GBP, CNY, JPY, AUD, etc.), and also a second currency to convert it to. The API will return the result using current foreign exchange rates. See the API home page for a list of all supported currencies.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/convertcurrency"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /convertcurrency",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Live Currency Rate Conversion"
					],
					"operation": [
						"Convertcurrency"
					]
				}
			}
		},
		{
			"displayName": "License",
			"name": "license",
			"required": true,
			"description": "Your Interzoid license API key. Register at www.interzoid.com/register",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "license",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Live Currency Rate Conversion"
					],
					"operation": [
						"Convertcurrency"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"description": "Currency symbol for the converted from amount",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Live Currency Rate Conversion"
					],
					"operation": [
						"Convertcurrency"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"description": "Currency symbol for the converted to amount",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Live Currency Rate Conversion"
					],
					"operation": [
						"Convertcurrency"
					]
				}
			}
		},
		{
			"displayName": "Amount",
			"name": "amount",
			"required": true,
			"description": "The amount of currency to be converted",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Live Currency Rate Conversion"
					],
					"operation": [
						"Convertcurrency"
					]
				}
			}
		},
];
