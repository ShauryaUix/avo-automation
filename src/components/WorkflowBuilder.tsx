'use client';

import { Plus } from 'lucide-react';
import { type FC, useState } from 'react';
import { Action } from '@/component/action/action';
import { Control } from '@/component/Control/Control';
import Expression from '@/component/Expression/Expression';
import { TextStep } from '@/component/text-step/text-step';

// Types for the workflow structure
interface WorkflowStep {
	id: string;
	type: 'action' | 'if' | 'else' | 'loop' | 'endIf' | 'endLoop';
	label: string;
	action?: string;
	elementId?: string;
	elementName?: string;
	args?: string[];
	isConditional?: boolean;
	isDraggable?: boolean;
	children?: WorkflowStep[];
	condition?: string;
	actionMeta?: {
		fields?: Array<{
			name: string;
			type: string;
			required: boolean;
			placeholder?: string;
		}>;
		outputFields?: Array<{
			name: string;
			type: string;
			optional: boolean;
		}>;
		tooltip?: string;
		description?: string;
	};
	metadata?: {
		key?: string;
		appType?: string;
	};
}

interface WorkflowData {
	id: string;
	name: string;
	appType: string;
	steps: WorkflowStep[];
	actionsCatalog?: Record<
		string,
		{
			fields?: Array<{
				name: string;
				type: string;
				required: boolean;
				placeholder?: string;
			}>;
			outputFields?: Array<{
				name: string;
				type: string;
				optional: boolean;
			}>;
			tooltip?: string;
			description?: string;
		}
	>;
}

interface WorkflowBuilderProps {
	data: WorkflowData;
	onChange?: (data: WorkflowData) => void;
}

// Control Flow Components
const IfBlock: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, depth, onUpdate }) => {
	return (
		<div className="mb-2">
			<div className="flex items-center gap-2 py-2 px-3 w-full">
				<span className="bg-[#DFDEFF] font-medium p-2 text-[#7F7BFF] border rounded-sm">
					If
				</span>
				<Expression />
			</div>

			<div className="ml-6 mt-2 border-l-2 border-dashed border-[#7F7BFF] pl-4">
				{step.children?.map((child, index) => (
					<div key={child.id}>
						<WorkflowStepRenderer
							step={child}
							depth={depth + 1}
							onUpdate={(updatedChild) => {
								const updatedChildren = [...(step.children || [])];
								updatedChildren[index] = updatedChild;
								onUpdate({ ...step, children: updatedChildren });
							}}
						/>

						{/* Add Child Button - Show after each non-control-flow block */}
						{child.type !== 'endIf' &&
							child.type !== 'endLoop' &&
							child.type !== 'if' &&
							child.type !== 'else' &&
							child.type !== 'loop' && (
								<div className="flex justify-center p-2">
									<button
										type="button"
										onClick={() => {
											const newChild: WorkflowStep = {
												id: `new-child-${Date.now()}`,
												type: 'action',
												label: 'New Action',
												action: 'setText',
												args: [''],
												metadata: {
													key: `new-${Date.now()}`,
													appType: 'Web',
												},
											};
											const updatedChildren = [...(step.children || [])];
											updatedChildren.splice(index + 1, 0, newChild);
											onUpdate({ ...step, children: updatedChildren });
										}}
										className="flex items-center justify-center w-3 h-3 text-[#7F7BFF] hover:bg-[#F0F0FF] rounded-full border border-[#7F7BFF] transition-all cursor-pointer"
										aria-label="Add child"
									>
										<Plus size={16} />
									</button>
								</div>
							)}
					</div>
				))}
			</div>
		</div>
	);
};

const ElseBlock: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, depth, onUpdate }) => {
	return (
		<div className="mb-2">
			<div className="flex items-center gap-2 py-2 px-3 w-full">
				<span className="bg-[#DFDEFF] font-medium p-2 text-[#7F7BFF] border rounded-sm">
					Else
				</span>
			</div>

			<div className="ml-6 mt-2 border-l-2 border-dashed border-[#7F7BFF] pl-4">
				{step.children?.map((child, index) => (
					<WorkflowStepRenderer
						key={child.id}
						step={child}
						depth={depth + 1}
						onUpdate={(updatedChild) => {
							const updatedChildren = [...(step.children || [])];
							updatedChildren[index] = updatedChild;
							onUpdate({ ...step, children: updatedChildren });
						}}
					/>
				))}
			</div>
		</div>
	);
};

const LoopBlock: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, depth, onUpdate }) => {
	// Filter out endLoop from children as it will be rendered at the same level
	const childrenWithoutEndLoop =
		step.children?.filter((child) => child.type !== 'endLoop') || [];

	// Find the endLoop step from children
	const endLoopStep = step.children?.find((child) => child.type === 'endLoop');

	return (
		<div className="mb-2">
			<div className="flex items-center gap-2 py-2 px-3 w-full">
				<span className="bg-[#DFDEFF] font-medium p-2 text-[#7F7BFF] border rounded-sm">
					Loop
				</span>
				<Expression />
			</div>

			<div className="ml-6 mt-2 border-l-2 border-dashed border-[#7F7BFF] pl-4">
				{childrenWithoutEndLoop.map((child, index) => (
					<div key={child.id}>
						<WorkflowStepRenderer
							step={child}
							depth={depth + 1}
							onUpdate={(updatedChild) => {
								const updatedChildren = [...(step.children || [])];
								updatedChildren[index] = updatedChild;
								onUpdate({ ...step, children: updatedChildren });
							}}
						/>

						{/* Add Child Button - Show after each non-control-flow block */}
						{child.type !== 'endIf' &&
							child.type !== 'endLoop' &&
							child.type !== 'if' &&
							child.type !== 'else' &&
							child.type !== 'loop' && (
								<div className="flex justify-center p-2">
									<button
										type="button"
										onClick={() => {
											const newChild: WorkflowStep = {
												id: `new-child-${Date.now()}`,
												type: 'action',
												label: 'New Action',
												action: 'setText',
												args: [''],
												metadata: {
													key: `new-${Date.now()}`,
													appType: 'Web',
												},
											};
											const updatedChildren = [...(step.children || [])];
											updatedChildren.splice(index + 1, 0, newChild);
											onUpdate({ ...step, children: updatedChildren });
										}}
										className="flex items-center justify-center w-3 h-3 text-[#7F7BFF] hover:bg-[#F0F0FF] rounded-full border border-[#7F7BFF] transition-all cursor-pointer"
										aria-label="Add child"
									>
										<Plus size={16} />
									</button>
								</div>
							)}
					</div>
				))}
			</div>

			{/* Render End Loop from JSON data at same level as Loop block */}
			{endLoopStep && <EndLoopBlock step={endLoopStep} />}
		</div>
	);
};

// Action Components
const ActionBlock: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, onUpdate }) => {
	const handleArgChange = (index: number, value: string) => {
		const updatedArgs = [...(step.args || [])];
		updatedArgs[index] = value;
		onUpdate({ ...step, args: updatedArgs });
	};

	const renderFieldInput = (
		field: {
			name: string;
			type: string;
			placeholder?: string;
			required?: boolean;
		},
		index: number
	) => {
		const fieldValue = step.args?.[index] || '';
		return (
			<div className="flex items-center gap-1">
				<span className="text-sm font-medium text-gray-700 w-fit">
					{field.name}
				</span>
				<TextStep
					key={field.name}
					value={fieldValue}
					placeholder={field.placeholder || `Enter ${field.name}...`}
					onChange={(value) => handleArgChange(index, value)}
					className="min-w-[120px]"
				/>
			</div>
		);
	};

	const renderElementName = (elementName: string) => {
		switch (step.action) {
			case 'setText':
				return (
					<Control
						variant="input"
						label={step.elementName || 'Element'}
						value={elementName}
						onChange={(value) => {
							onUpdate({ ...step, elementName: value });
						}}
						className="min-w-[100px] text-sm"
					/>
				);
			case 'clickElement':
				return (
					<Control
						variant="button"
						label={step.elementName || 'Element'}
						onClick={() => {
							onUpdate({ ...step, elementName: elementName });
						}}
						className="min-w-[100px] text-sm"
					/>
				);
		}
	};

	return (
		<div className="mb-2 p-1 px-1.5 bg-white border rounded-sm">
			<div className="flex items-center gap-3 w-full">
				{/* Action Selector - Full Width */}
				<Action
					value={step.action || ''}
					onValueChange={(value) => {
						onUpdate({ ...step, action: value });
					}}
					className="w-fit"
				/>

				{/* Element Name Control */}
				{renderElementName(step.elementName || '')}

				{/* Dynamic Fields based on actionMeta */}
				{step.actionMeta?.fields?.map((field, index) => (
					<div
						key={field.name}
						className="flex-shrink-0"
					>
						{renderFieldInput(field, index)}
					</div>
				))}
			</div>
		</div>
	);
};

// End marker components
const EndIfBlock: FC<{
	step: WorkflowStep;
}> = ({ step }) => {
	return (
		<div className="mb-2">
			<div className="flex items-center gap-2 py-2 px-3 w-full">
				<span className="bg-[#DFDEFF] font-medium p-2 text-[#7F7BFF] border rounded-sm">
					{step.label}
				</span>
			</div>
		</div>
	);
};

const EndLoopBlock: FC<{
	step: WorkflowStep;
}> = ({ step }) => {
	return (
		<div className="mb-2">
			<div className="flex items-center gap-2 py-2 px-3 w-full">
				<span className="bg-[#DFDEFF] font-medium p-2 text-[#7F7BFF] border rounded-sm">
					{step.label}
				</span>
			</div>
		</div>
	);
};

// Main Step Renderer
const WorkflowStepRenderer: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, depth, onUpdate }) => {
	switch (step.type) {
		case 'if':
			return (
				<IfBlock
					step={step}
					depth={depth}
					onUpdate={onUpdate}
				/>
			);
		case 'else':
			return (
				<ElseBlock
					step={step}
					depth={depth}
					onUpdate={onUpdate}
				/>
			);
		case 'loop':
			return (
				<LoopBlock
					step={step}
					depth={depth}
					onUpdate={onUpdate}
				/>
			);
		case 'action':
			return (
				<ActionBlock
					step={step}
					depth={depth}
					onUpdate={onUpdate}
				/>
			);
		case 'endIf':
			return <EndIfBlock step={step} />;
		case 'endLoop':
			return <EndLoopBlock step={step} />;
		default:
			return null;
	}
};

// Main WorkflowBuilder Component
export const WorkflowBuilder: FC<WorkflowBuilderProps> = ({
	data,
	onChange,
}) => {
	const [workflowData, setWorkflowData] = useState<WorkflowData>(data);

	const handleStepUpdate = (index: number, updatedStep: WorkflowStep) => {
		const updatedSteps = [...workflowData.steps];
		updatedSteps[index] = updatedStep;
		const updatedData = { ...workflowData, steps: updatedSteps };
		setWorkflowData(updatedData);
		onChange?.(updatedData);
	};

	return (
		<div className="p-6 bg-white min-h-screen">
			{/* Header */}
			<div className="mb-6">
				<div className="flex items-center gap-2 mb-4">
					<input
						type="checkbox"
						className="w-4 h-4"
						defaultChecked={false}
					/>
					<h2 className="text-lg font-semibold text-gray-800">
						Add new products
					</h2>
				</div>
				<p className="text-sm text-gray-600 mb-4">
					Here we add products based on our test data
				</p>
				<div className="w-full h-px bg-gray-200"></div>
			</div>

			{/* Workflow Steps */}
			<div className="space-y-2">
				{workflowData.steps.map((step: WorkflowStep, index: number) => (
					<WorkflowStepRenderer
						key={step.id}
						step={step}
						depth={0}
						onUpdate={(updatedStep) => handleStepUpdate(index, updatedStep)}
					/>
				))}
			</div>
		</div>
	);
};
