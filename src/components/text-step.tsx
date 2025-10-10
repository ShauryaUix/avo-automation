'use client';

import { WandSparkles } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// Types
enum TextStepMode {
	DEFAULT = 'default',
	EDITING = 'editing',
	COMMITTED = 'committed',
}

interface TextStepStyles {
	base: string;
	set: string;
	hover: string;
	default: string;
}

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

// Constants
const DEFAULT_STYLES: TextStepStyles = {
	base: 'w-full h-9 px-3 py-1 pr-10 rounded-md border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 text-base',
	set: 'border-transparent bg-transparent text-[#605BFF] cursor-pointer hover:border-gray-300',
	hover: 'border-gray-400 bg-white text-gray-900',
	default: 'border-gray-200 bg-white text-gray-500',
};

// Utility functions
const getStateStyles = (
	mode: TextStepMode,
	isHovered: boolean,
	styles: TextStepStyles = DEFAULT_STYLES
): string => {
	const { base, set, hover, default: defaultStyle } = styles;

	if (mode === TextStepMode.COMMITTED) {
		return `${base} ${set}`;
	}

	if (isHovered || mode === TextStepMode.EDITING) {
		return `${base} ${hover}`;
	}

	return `${base} ${defaultStyle}`;
};

// Components
const TextStepIcon = ({
	icon = <WandSparkles className="text-gray-400" />,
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
	const [isHovered, setIsHovered] = useState(false);
	const [mode, setMode] = useState<TextStepMode>(
		value && value.trim() !== '' ? TextStepMode.COMMITTED : TextStepMode.DEFAULT
	);

	const inputStyles = getStateStyles(mode, isHovered);

	const handleChange = (newValue: string) => {
		setInputValue(newValue);
		onChange?.(newValue);
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			setMode(TextStepMode.COMMITTED);
		}
		if (e.key === 'Escape') {
			e.preventDefault();
			setMode(TextStepMode.DEFAULT);
		}
	};

	const handleMouseEnter = () => {
		if (!disabled) {
			setIsHovered(true);
		}
	};

	const handleMouseLeave = () => {
		setIsHovered(false);
	};

	const handleDoubleClick = (e: React.MouseEvent) => {
		e.preventDefault();
		if (mode === TextStepMode.COMMITTED) {
			setMode(TextStepMode.EDITING);
		}
	};

	const handleBlur = () => {
		setMode(TextStepMode.DEFAULT);
	};

	const handleKeyDownCommitted = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			setMode(TextStepMode.EDITING);
		}
	};

	return (
		<div className={cn('relative', className)}>
			{mode === TextStepMode.COMMITTED ? (
				<button
					type="button"
					onDoubleClick={handleDoubleClick}
					onKeyDown={handleKeyDownCommitted}
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					className={cn(inputStyles, 'text-left')}
					style={{ minHeight: '36px' }}
				>
					{inputValue}
				</button>
			) : (
				<>
					<Input
						type={type}
						value={inputValue}
						placeholder={placeholder}
						disabled={disabled}
						onChange={(e) => handleChange(e.target.value)}
						onKeyDown={handleKeyDown}
						onBlur={handleBlur}
						onMouseEnter={handleMouseEnter}
						onMouseLeave={handleMouseLeave}
						className={cn(inputStyles)}
						autoFocus={mode === TextStepMode.EDITING}
						onDoubleClick={handleDoubleClick}
					/>
					<TextStepIcon
						icon={icon}
						show={showIcon && mode !== TextStepMode.COMMITTED}
					/>
				</>
			)}
		</div>
	);
}
