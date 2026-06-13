import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { liveCurrencyRateConversionDescription } from './resources/live-currency-rate-conversion';

export class InterzoidConvertcurrency implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Interzoid Convertcurrency',
                name: 'N8nDevInterzoidConvertcurrency',
                icon: { light: 'file:./interzoid-convertcurrency.png', dark: 'file:./interzoid-convertcurrency.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Converts currency amounts using current foreign exchange rates.',
                defaults: { name: 'Interzoid Convertcurrency' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInterzoidConvertcurrencyApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Live Currency Rate Conversion",
					"value": "Live Currency Rate Conversion",
					"description": ""
				}
			],
			"default": ""
		},
		...liveCurrencyRateConversionDescription
                ],
        };
}
