import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class InterzoidConvertcurrencyApi implements ICredentialType {
        name = 'N8nDevInterzoidConvertcurrencyApi';

        displayName = 'Interzoid Convertcurrency API';

        icon: Icon = { light: 'file:../nodes/InterzoidConvertcurrency/interzoid-convertcurrency.png', dark: 'file:../nodes/InterzoidConvertcurrency/interzoid-convertcurrency.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.interzoid.com',
                        required: true,
                        placeholder: 'https://api.interzoid.com',
                        description: 'The base URL of your Interzoid Convertcurrency API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
