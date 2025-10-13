'use client';

import React, { useState } from 'react';
import { SelectingState } from '../SelectingState';
import {
	EXPRESSION_STATES,
	type ExpressionState,
	MOCK_PROPERTIES,
	type Property,
} from '../utils';
import { InitialState } from './InitialState';
import { SelectedState } from './SelectedState';

export default function Expression() {
	const [state, setState] = useState<ExpressionState>(
		EXPRESSION_STATES.INITIAL
	);
	const [selectedProperty, setSelectedProperty] = useState<Property | null>(
		null
	);
	const [open, setOpen] = useState(false);

	const handleAddCondition = () => {
		setState(EXPRESSION_STATES.SELECTING);
	};

	const handlePropertySelect = (property: Property) => {
		setSelectedProperty(property);
		setState(EXPRESSION_STATES.SELECTED);
		setOpen(false);
	};

	const renderStateComponent = () => {
		switch (state) {
			case EXPRESSION_STATES.INITIAL:
				return <InitialState onAddCondition={handleAddCondition} />;

			case EXPRESSION_STATES.SELECTING:
				return (
					<SelectingState
						properties={MOCK_PROPERTIES}
						selectedProperty={selectedProperty}
						isOpen={open}
						onOpenChange={setOpen}
						onPropertySelect={handlePropertySelect}
					/>
				);

			case EXPRESSION_STATES.SELECTED:
				return selectedProperty ? (
					<SelectedState
						selectedProperty={selectedProperty}
						onEdit={() => setState(EXPRESSION_STATES.SELECTING)}
					/>
				) : null;

			default:
				return null;
		}
	};

	return (
		<div className="transition-all duration-500 ease-in-out">
			{renderStateComponent()}
		</div>
	);
}
