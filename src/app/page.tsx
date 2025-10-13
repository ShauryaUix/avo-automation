'use client';

import { WorkflowBuilder } from '@/components/WorkflowBuilder';

// Sample data from the JSON - this would normally come from an API or props
const sampleWorkflowData = {
	id: '68e64d0c729fb1e8f27f220a',
	name: 'Loops And Ifs',
	appType: 'Web',
	steps: [
		{
			id: '68e64d0c729fb1e8f27f220f',
			type: 'if' as const,
			label: 'If',
			isConditional: true,
			isDraggable: false,
			children: [
				{
					id: '68e64d0c729fb1e8f27f2210',
					type: 'action' as const,
					label: 'Search',
					action: 'setText',
					elementId: '68761aad43a064a2ec179593',
					elementName: 'Search',
					args: ['name'],
					actionMeta: {
						fields: [
							{
								name: 'element',
								type: 'element',
								required: true,
							},
							{
								name: 'text_value',
								type: 'text',
								required: true,
								placeholder: 'Enter value...',
							},
						],
						outputFields: [],
						tooltip: 'Set the text/string on the object specified in the input',
						description: 'Set Text',
					},
					metadata: {
						key: '1-2',
						appType: 'Web',
					},
				},
				{
					id: '68e64d0c729fb1e8f27f2211',
					type: 'if' as const,
					label: 'If',
					isConditional: true,
					children: [
						{
							id: '68e64d0c729fb1e8f27f2212',
							type: 'action' as const,
							label: 'Calendar',
							action: 'clickElement',
							elementId: '68788591e0fde66f0d001de5',
							elementName: 'Calendar',
							args: [''],
							actionMeta: {
								fields: [
									{
										name: 'element',
										type: 'element',
										required: true,
									},
									{
										name: 'timeout',
										type: 'int',
										required: true,
									},
								],
								outputFields: [],
								tooltip: 'Click on the element',
								description: 'Click on Element',
							},
							metadata: {
								key: '1-4',
								appType: 'Web',
							},
						},
						{
							id: '68e64d0c729fb1e8f27f2212',
							type: 'action' as const,
							label: 'Calendar',
							action: 'clickElement',
							elementId: '68788591e0fde66f0d001de5',
							elementName: 'Calendar',
							args: [''],
							actionMeta: {
								fields: [
									{
										name: 'element',
										type: 'element',
										required: true,
									},
									{
										name: 'timeout',
										type: 'int',
										required: true,
									},
								],
								outputFields: [],
								tooltip: 'Click on the element',
								description: 'Click on Element',
							},
							metadata: {
								key: '1-4',
								appType: 'Web',
							},
						},
					],
					metadata: {
						key: '1-3',
						appType: 'Generic',
					},
				},
				{
					id: '68e64d0c729fb1e8f27f2213',
					type: 'endIf' as const,
					label: 'End If',
					metadata: {
						key: '1-5',
						appType: 'Generic',
					},
				},
			],
			metadata: {
				key: '1-1',
				appType: 'Generic',
			},
		},
		{
			id: '68e64d0c729fb1e8f27f2216',
			type: 'else' as const,
			label: 'Else',
			isConditional: true,
			isDraggable: false,
			children: [
				{
					id: '68e64d0c729fb1e8f27f2218',
					type: 'loop' as const,
					label: 'Start Loop',
					condition: '',
					children: [
						{
							id: '68e64d0c729fb1e8f27f2219',
							type: 'action' as const,
							label: 'Search',
							action: 'setText',
							elementId: '68761aad43a064a2ec179593',
							elementName: 'Search',
							args: [''],
							actionMeta: {
								fields: [
									{
										name: 'element',
										type: 'text',
										required: true,
									},
									{
										name: 'text_value',
										type: 'text',
										required: true,
										placeholder: 'Enter value...',
									},
								],
								outputFields: [],
								tooltip:
									'Set the text/string on the object specified in the input',
								description: 'Set Text',
							},
							metadata: {
								key: '1-8',
								appType: 'Web',
							},
						},
						{
							id: '68e64d0c729fb1e8f27f221a',
							type: 'endLoop' as const,
							label: 'End Loop',
							metadata: {
								key: '1-9',
								appType: 'Generic',
							},
						},
					],
					metadata: {
						key: '1-7',
						appType: 'Generic',
					},
				},
			],
			metadata: {
				key: '1-6',
				appType: 'Generic',
			},
		},
		{
			id: '68e64d0c729fb1e8f27f221b',
			type: 'endIf' as const,
			label: 'End If',
			metadata: {
				key: '1-10',
				appType: 'Generic',
			},
		},
	],
	actionsCatalog: {
		settext: {
			fields: [
				{
					name: 'element',
					type: 'text',
					required: true,
				},
				{
					name: 'text_value',
					type: 'text',
					required: true,
					placeholder: 'Enter value...',
				},
			],
			outputFields: [],
			tooltip: 'Set the text/string on the object specified in the input',
			description: 'Set Text',
		},
		clickelement: {
			fields: [
				{
					name: 'element',
					type: 'text',
					required: true,
				},
				{
					name: 'timeout',
					type: 'int',
					required: true,
				},
			],
			outputFields: [],
			tooltip: 'Click on the element',
			description: 'Click on Element',
		},
	},
};

export default function Home() {
	return (
		<div className="min-h-screen bg-[#D4DBE4]">
			<WorkflowBuilder
				data={sampleWorkflowData}
				onChange={(updatedData) => {
					console.log('Workflow updated:', updatedData);
				}}
			/>
		</div>
	);
}
