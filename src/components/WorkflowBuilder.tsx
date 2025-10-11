'use client';

import { ChevronDown } from 'lucide-react';
import { type FC, type KeyboardEvent, useState } from 'react';
import { TextStep } from '@/component/text-step/text-step';
import { Dropdown } from '@/components/ui/dropdown';
import { cn } from '@/lib/utils';

// Types for the workflow structure
interface WorkflowStep {
	id: string;
	type: 'action' | 'if' | 'elseIf' | 'else' | 'loop' | 'endIf' | 'endLoop';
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
	const [isExpanded, setIsExpanded] = useState(true);

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			setIsExpanded(!isExpanded);
		}
	};

	return (
		<div className="mb-2">
			<button
				type="button"
				className="flex items-center gap-2 py-2 px-3 bg-blue-50 border border-blue-200 rounded-md cursor-pointer hover:bg-blue-100 w-full text-left"
				onClick={() => setIsExpanded(!isExpanded)}
				onKeyDown={handleKeyDown}
			>
				<ChevronDown
					className={cn(
						'w-4 h-4 transition-transform',
						!isExpanded && '-rotate-90'
					)}
				/>
				<span className="text-blue-700 font-medium">If</span>
				<button
					type="button"
					className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded border border-blue-300 hover:bg-blue-200"
					onClick={(e) => {
						e.stopPropagation();
						// Handle add condition logic here
					}}
				>
					Add condition...
				</button>
			</button>

			{isExpanded && (
				<div className="ml-6 mt-2 border-l-2 border-blue-200 pl-4">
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
			)}
		</div>
	);
};

const ElseIfBlock: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, depth, onUpdate }) => {
	const [isExpanded, setIsExpanded] = useState(true);

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			setIsExpanded(!isExpanded);
		}
	};

	return (
		<div className="mb-2">
			<button
				type="button"
				className="flex items-center gap-2 py-2 px-3 bg-purple-50 border border-purple-200 rounded-md cursor-pointer hover:bg-purple-100 w-full text-left"
				onClick={() => setIsExpanded(!isExpanded)}
				onKeyDown={handleKeyDown}
			>
				<span className="text-purple-700 font-medium">Else If</span>
			</button>

			{isExpanded && (
				<div className="ml-6 mt-2 border-l-2 border-purple-200 pl-4">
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
			)}
		</div>
	);
};

const LoopBlock: FC<{
	step: WorkflowStep;
	depth: number;
	onUpdate: (step: WorkflowStep) => void;
}> = ({ step, depth, onUpdate }) => {
	const [isExpanded, setIsExpanded] = useState(true);

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			setIsExpanded(!isExpanded);
		}
	};

	return (
		<div className="mb-2">
			<button
				type="button"
				className="flex items-center gap-2 py-2 px-3 bg-green-50 border border-green-200 rounded-md cursor-pointer hover:bg-green-100 w-full text-left"
				onClick={() => setIsExpanded(!isExpanded)}
				onKeyDown={handleKeyDown}
			>
				<span className="text-green-700 font-medium">Loop</span>
				<button
					type="button"
					className="ml-2 px-2 py-1 text-xs bg-green-100 text-green-700 rounded border border-green-300 hover:bg-green-200"
					onClick={(e) => {
						e.stopPropagation();
						// Handle add condition logic here
					}}
				>
					Add condition...
				</button>
			</button>

			{isExpanded && (
				<div className="ml-6 mt-2 border-l-2 border-green-200 pl-4">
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
			)}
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

	return (
		<div className="mb-2 p-3 bg-gray-50 border border-gray-200 rounded-md">
			<div className="flex items-center gap-3">
				<div className="flex items-center gap-2">
					{step.action === 'clickElement' ? (
						<>
							<span className="text-sm font-medium">Click on Element</span>
							<Dropdown
								options={[{ value: 'calendar', label: 'Calendar', icon: '📅' }]}
								value="calendar"
								onSelect={() => {}}
								buttonClassName="min-w-[100px] text-sm"
							/>
						</>
					) : (
						<>
							<span className="text-sm font-medium">
								{step.action === 'setText' ? 'Set Text' : step.label}
							</span>
							<span className="text-xs text-gray-500">on</span>

							{/* Element selector */}
							<Dropdown
								options={[{ value: 'search', label: 'Search', icon: '🔍' }]}
								value="search"
								onSelect={() => {}}
								buttonClassName="min-w-[100px] text-sm"
							/>

							<span className="text-xs text-gray-500">to</span>

							{/* Value input */}
							<div className="min-w-[120px]">
								{step.action === 'setText' ? (
									<Dropdown
										options={[
											{
												value: 'productname',
												label: 'ProductName',
												icon: '🏷️',
											},
										]}
										value="productname"
										onSelect={() => {}}
										buttonClassName="bg-orange-100 border-orange-300 text-orange-700 text-sm"
									/>
								) : (
									<TextStep
										value={step.args?.[0] || ''}
										placeholder="Enter value..."
										onChange={(value) => handleArgChange(0, value)}
										className="text-sm"
									/>
								)}
							</div>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

// End marker components
const EndIfBlock: FC<{
	step: WorkflowStep;
}> = ({ step }) => {
	return (
		<div className="mt-2 text-sm text-blue-600 font-medium">{step.label}</div>
	);
};

const EndLoopBlock: FC<{
	step: WorkflowStep;
}> = ({ step }) => {
	return (
		<div className="mt-2 text-sm text-green-600 font-medium">{step.label}</div>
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
		case 'elseIf':
			return (
				<ElseIfBlock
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
				{workflowData.steps.map((step, index) => (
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
