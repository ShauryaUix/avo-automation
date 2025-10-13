'use client';

import { WandSparkles } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// Types
interface TextStepProps {
	value?: string;
	placeholder?: string;
	onChange?: (value: string) => void;
	className?: string;
	icon?: ReactNode;
	showIcon?: boolean;
	disabled?: boolean;
	type?: string;
}

// Components
const TextStepIcon = ({
	icon = <WandSparkles className="text-gray-400 w-4 h-4" />,
	show = true,
}: {
	icon?: ReactNode;
	show?: boolean;
}) => {
	if (!show) return null;

	return (
		<div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none z-10 flex items-center justify-center">
			{icon}
		</div>
	);
};

// Main component
export function TextStep({
	value = '',
	placeholder = 'Enter value...',
	onChange,
	className = '',
	icon,
	showIcon = true,
	disabled = false,
	type = 'text',
}: TextStepProps) {
	const [inputValue, setInputValue] = useState(value);
	const [isActive, setIsActive] = useState(false);

	const handleChange = (newValue: string) => {
		setInputValue(newValue);
		onChange?.(newValue);
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			setIsActive(false);
		}
		if (e.key === 'Escape') {
			e.preventDefault();
			setIsActive(false);
		}
	};

	const handleDoubleClick = (e: React.MouseEvent) => {
		e.preventDefault();
		if (!disabled) {
			setIsActive(true);
		}
	};

	const handleBlur = () => {
		setIsActive(false);
	};

	const handleFocus = () => {
		if (!disabled) {
			setIsActive(true);
		}
	};

	// Base styles that remain consistent to prevent UI shift
	const baseStyles =
		'w-full h-9 px-3 py-1 pr-10 rounded-md text-base transition-all duration-200';

	// Conditional styles based on active state
	const conditionalStyles = isActive
		? 'border-gray-400 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50'
		: 'border-transparent bg-transparent text-[#605BFF] cursor-pointer hover:border-gray-300 shadow-none';

	return (
		<div className={cn('relative', className)}>
			<Input
				type={type}
				value={inputValue}
				placeholder={placeholder}
				disabled={disabled}
				onChange={(e) => handleChange(e.target.value)}
				onKeyDown={handleKeyDown}
				onBlur={handleBlur}
				onFocus={handleFocus}
				onDoubleClick={handleDoubleClick}
				className={cn(baseStyles, conditionalStyles)}
				readOnly={!isActive}
			/>
			<TextStepIcon
				icon={icon}
				show={showIcon && isActive}
			/>
		</div>
	);
}
