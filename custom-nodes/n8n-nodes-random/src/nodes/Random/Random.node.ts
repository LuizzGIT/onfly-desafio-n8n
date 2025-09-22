import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

export class Random implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Random',
		name: 'random',
		icon: 'file:Random.svg',
		group: ['transform'],
		version: 1,
		subtitle: '= {{ $parameter["operation"] }}',
		description: 'Generates a true random number using the Random.org API',
		defaults: {
			name: 'Random',
		},
		inputs: ['main'], 
		outputs: ['main'],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'True Random Number Generator',
						value: 'generate',
						action: 'Generate a true random number',
					},
				],
				default: 'generate',
			},
			{
				displayName: 'Min',
				name: 'min',
				type: 'number',
				default: 1,
				required: true,
				displayOptions: {
					show: {
						operation: ['generate'],
					},
				},
				description: 'The minimum integer value (inclusive)',
			},
			{
				displayName: 'Max',
				name: 'max',
				type: 'number',
				default: 100,
				required: true,
				displayOptions: {
					show: {
						operation: ['generate'],
					},
				},
				description: 'The maximum integer value (inclusive)',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
			try {
				const min = this.getNodeParameter('min', itemIndex, 1) as number;
				const max = this.getNodeParameter('max', itemIndex, 100) as number;

				if (min > max) {
					throw new Error('Min value cannot be greater than Max value.');
				}

				const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

				const response = await this.helpers.httpRequest({
					url,
					method: 'GET',
					json: false,
				});

                const randomNumber = parseInt(response.toString().trim(), 10);
				const newItem: INodeExecutionData = {
					json: {
						...items[itemIndex].json,
						randomNumber: randomNumber,
					},
					pairedItem: { item: itemIndex },
				};

				returnData.push(newItem);

			} catch (error) {
				if (this.continueOnFail()) {
					items[itemIndex].json.error = (error as Error).message;
					returnData.push(items[itemIndex]);
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}