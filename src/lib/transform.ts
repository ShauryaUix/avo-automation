/**
 * Transforms complex test case JSON with flat steps into a nested tree structure
 * that's easy for frontend to render and traverse.
 */

export interface TreeNode {
	id: string;
	order: number; // NEW: for drag-drop positioning
	type: 'action' | 'if' | 'elseIf' | 'else' | 'loop';
	label: string;
	action?: string;
	elementId?: string;
	elementName?: string;
	args?: string[];
	output?: string;
	condition?: string; // for if/elseIf
	children?: TreeNode[];
	// Enhanced action metadata for dynamic UI rendering
	actionMeta?: {
		fields?: Array<{
			name: string; // field identifier
			type: string; // "element" | "text" | "int" | "dropdown" | "table" | "column" | "variable"
			placeholder?: string; // for text inputs
			required: boolean;
			options?: string[]; // for dropdowns
		}>;
		outputFields?: Array<{
			name: string;
			type: string;
			optional: boolean;
		}>;
		tooltip?: string;
		description?: string;
		ranking?: number;
	};
	metadata?: {
		key?: string;
		appType?: string;
		tooltip?: string;
		description?: string;
		isCustom?: boolean;
		reused?: boolean;
	};
}

export interface TransformedTestCase {
	id: string;
	name: string;
	appType: string;
	tree: TreeNode[];
	elements: Record<string, ElementInfo>;
	actionsCatalog?: Record<string, ActionMetadata>; // Optional: full catalog for reference
}

export interface ActionMetadata {
	inputval?: string[];
	inputtype?: string[];
	outputval?: string[];
	tooltip?: string;
	description?: string;
	ranking?: number;
}

export interface ElementInfo {
	id: string;
	name: string;
	tag?: string;
	url?: string;
	repoId?: string;
	identifiers?: Record<string, string>;
}

interface SourceStep {
	id: string;
	key: string;
	name: string;
	action: string;
	elementId?: string;
	elementRepoId?: string;
	appType: string;
	input?: string[];
	output?: string;
	keywordTooltip?: string;
	keywordDescription?: string;
	isCustom?: boolean;
	reused?: boolean;
}

interface SourceElement {
	_id: string;
	name: string;
	tag?: string;
	url?: string;
	elementrepoid?: string;
	identifiers?: Record<string, string>;
}

interface SourceTestCase {
	id: string;
	name: string;
	appType: string;
	steps: SourceStep[];
	element?: SourceElement[];
}

/**
 * Main transformer function
 */
export function transformTestCase(
	source: SourceTestCase[],
	actionsCatalog?: Record<string, ActionMetadata>
): TransformedTestCase[] {
	return source.map((testCase) => {
		const elements = buildElementsMap(testCase.element || []);
		const tree = buildTree(testCase.steps, elements, actionsCatalog);

		return {
			id: testCase.id,
			name: testCase.name,
			appType: testCase.appType,
			tree,
			elements,
			actionsCatalog, // Include catalog in output for reference
		};
	});
}

/**
 * Builds a flat map of elements by ID
 */
function buildElementsMap(
	sourceElements: SourceElement[]
): Record<string, ElementInfo> {
	const map: Record<string, ElementInfo> = {};

	for (const el of sourceElements) {
		// Filter out "None" values from identifiers
		const cleanIdentifiers: Record<string, string> = {};
		if (el.identifiers) {
			for (const [key, value] of Object.entries(el.identifiers)) {
				if (value && value !== 'None') {
					cleanIdentifiers[key] = value;
				}
			}
		}

		map[el._id] = {
			id: el._id,
			name: el.name,
			tag: el.tag,
			url: el.url,
			repoId: el.elementrepoid,
			identifiers:
				Object.keys(cleanIdentifiers).length > 0 ? cleanIdentifiers : undefined,
		};
	}

	return map;
}

/**
 * Builds a nested tree structure from flat steps using a stack-based parser
 */
function buildTree(
	steps: SourceStep[],
	elements: Record<string, ElementInfo>,
	actionsCatalog?: Record<string, ActionMetadata>
): TreeNode[] {
	const root: TreeNode[] = [];
	const stack: { node: TreeNode; type: 'if' | 'elseIf' | 'else' | 'loop' }[] =
		[];

	for (let i = 0; i < steps.length; i++) {
		const step = steps[i];
		const action = step.action.toLowerCase();

		// Handle control flow keywords
		if (action === 'if') {
			// Calculate order based on current children count
			const currentOrder =
				stack.length === 0
					? root.length
					: stack[stack.length - 1].node.children?.length || 0;

			const node: TreeNode = {
				id: step.id,
				order: currentOrder,
				type: 'if',
				label: step.keywordDescription || 'If',
				condition: step.input?.[0] || '',
				children: [],
				metadata: {
					key: step.key,
					appType: step.appType,
					tooltip: step.keywordTooltip,
					description: step.keywordDescription,
				},
			};

			if (stack.length === 0) {
				root.push(node);
			} else {
				const parent = stack[stack.length - 1].node;
				parent.children = parent.children || [];
				parent.children.push(node);
			}

			stack.push({ node, type: 'if' });
		} else if (action === 'elseif') {
			// Pop the current 'if' or 'elseIf' context
			if (
				stack.length > 0 &&
				(stack[stack.length - 1].type === 'if' ||
					stack[stack.length - 1].type === 'elseIf')
			) {
				stack.pop();
			}

			// Calculate order based on current children count
			const currentOrder =
				stack.length === 0
					? root.length
					: stack[stack.length - 1].node.children?.length || 0;

			const node: TreeNode = {
				id: step.id,
				order: currentOrder,
				type: 'elseIf',
				label: step.keywordDescription || 'Else If',
				condition: step.input?.[0] || '',
				children: [],
				metadata: {
					key: step.key,
					appType: step.appType,
					tooltip: step.keywordTooltip,
					description: step.keywordDescription,
				},
			};

			// Find the parent 'if' block (should be in stack or sibling)
			if (stack.length > 0) {
				const parent = stack[stack.length - 1].node;
				parent.children = parent.children || [];
				parent.children.push(node);
			} else {
				// ElseIf at root level - shouldn't happen, but handle gracefully
				root.push(node);
			}

			stack.push({ node, type: 'elseIf' });
		} else if (action === 'else') {
			// Pop the current 'if' or 'elseIf' context
			if (
				stack.length > 0 &&
				(stack[stack.length - 1].type === 'if' ||
					stack[stack.length - 1].type === 'elseIf')
			) {
				stack.pop();
			}

			// Calculate order based on current children count
			const currentOrder =
				stack.length === 0
					? root.length
					: stack[stack.length - 1].node.children?.length || 0;

			const node: TreeNode = {
				id: step.id,
				order: currentOrder,
				type: 'else',
				label: step.keywordDescription || 'Else',
				children: [],
				metadata: {
					key: step.key,
					appType: step.appType,
					tooltip: step.keywordTooltip,
					description: step.keywordDescription,
				},
			};

			if (stack.length > 0) {
				const parent = stack[stack.length - 1].node;
				parent.children = parent.children || [];
				parent.children.push(node);
			} else {
				root.push(node);
			}

			stack.push({ node, type: 'else' });
		} else if (action === 'endif') {
			// Pop all if/elseIf/else contexts until we find the matching 'if'
			while (stack.length > 0) {
				const last = stack.pop();
				if (last?.type === 'if') {
					break;
				}
			}
		} else if (action === 'startloop') {
			// Calculate order based on current children count
			const currentOrder =
				stack.length === 0
					? root.length
					: stack[stack.length - 1].node.children?.length || 0;

			const node: TreeNode = {
				id: step.id,
				order: currentOrder,
				type: 'loop',
				label: step.keywordDescription || 'Loop',
				condition: step.input?.[0] || '',
				children: [],
				metadata: {
					key: step.key,
					appType: step.appType,
					tooltip: step.keywordTooltip,
					description: step.keywordDescription,
				},
			};

			if (stack.length === 0) {
				root.push(node);
			} else {
				const parent = stack[stack.length - 1].node;
				parent.children = parent.children || [];
				parent.children.push(node);
			}

			stack.push({ node, type: 'loop' });
		} else if (action === 'endloop') {
			// Pop the loop context
			if (stack.length > 0 && stack[stack.length - 1].type === 'loop') {
				stack.pop();
			}
		} else {
			// Regular action step
			const elementInfo = step.elementId ? elements[step.elementId] : undefined;

			// Get action metadata from catalog if available
			const actionMeta = actionsCatalog?.[step.action.toLowerCase()];

			// Calculate order based on current children count
			const currentOrder =
				stack.length === 0
					? root.length
					: stack[stack.length - 1].node.children?.length || 0;

			const node: TreeNode = {
				id: step.id,
				order: currentOrder,
				type: 'action',
				label: step.name,
				action: step.action,
				elementId: step.elementId,
				elementName: elementInfo?.name || step.name,
				args: step.input || [],
				output: step.output,
				actionMeta: actionMeta
					? {
							fields:
								actionMeta.inputval && actionMeta.inputtype
									? actionMeta.inputval.map((name, index) => ({
											name: name.replace(/[<>]/g, ''), // Remove < > brackets
											type: actionMeta.inputtype?.[index] || 'text',
											required: true,
											placeholder: name.includes('value')
												? 'Enter value...'
												: undefined,
									  }))
									: undefined,
							outputFields: actionMeta.outputval
								? actionMeta.outputval.map((output) => ({
										name: output.replace(/[<>]/g, ''), // Remove < > brackets
										type: 'variable',
										optional: output.includes('Optional'),
								  }))
								: undefined,
							tooltip: actionMeta.tooltip,
							description: actionMeta.description,
							ranking: actionMeta.ranking,
					  }
					: undefined,
				metadata: {
					key: step.key,
					appType: step.appType,
					tooltip: step.keywordTooltip,
					description: step.keywordDescription,
					isCustom: step.isCustom,
					reused: step.reused,
				},
			};

			if (stack.length === 0) {
				root.push(node);
			} else {
				const parent = stack[stack.length - 1].node;
				parent.children = parent.children || [];
				parent.children.push(node);
			}
		}
	}

	return root;
}

/**
 * Helper to pretty-print the tree (for debugging)
 */
export function printTree(nodes: TreeNode[], indent = 0): string {
	let result = '';
	const prefix = '  '.repeat(indent);

	for (const node of nodes) {
		if (node.type === 'action') {
			result += `${prefix}├─ ${node.label} [${node.action}]\n`;
			if (node.args && node.args.length > 0 && node.args[0]) {
				result += `${prefix}│  └─ args: ${node.args.join(', ')}\n`;
			}
		} else if (node.type === 'if') {
			result += `${prefix}├─ IF (${node.condition || 'condition'})\n`;
			if (node.children && node.children.length > 0) {
				result += printTree(node.children, indent + 1);
			}
		} else if (node.type === 'elseIf') {
			result += `${prefix}├─ ELSE IF (${node.condition || 'condition'})\n`;
			if (node.children && node.children.length > 0) {
				result += printTree(node.children, indent + 1);
			}
		} else if (node.type === 'else') {
			result += `${prefix}├─ ELSE\n`;
			if (node.children && node.children.length > 0) {
				result += printTree(node.children, indent + 1);
			}
		} else if (node.type === 'loop') {
			result += `${prefix}├─ LOOP (${node.condition || 'iterator'})\n`;
			if (node.children && node.children.length > 0) {
				result += printTree(node.children, indent + 1);
			}
		}
	}

	return result;
}
