'use client';

import { ChevronDown } from 'lucide-react';
import { type FC, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface DropdownOption {
	value: string;
	label: string;
	icon?: string;
}

interface DropdownProps {
	options: DropdownOption[];
	value?: string;
	placeholder?: string;
	onSelect: (value: string) => void;
	className?: string;
	buttonClassName?: string;
}

export const Dropdown: FC<DropdownProps> = ({
	options,
	value,
	placeholder = 'Select...',
	onSelect,
	className = '',
	buttonClassName = '',
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const selectedOption = options.find((option) => option.value === value);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	const handleSelect = (optionValue: string) => {
		onSelect(optionValue);
		setIsOpen(false);
	};

	return (
		<div
			className={cn('relative', className)}
			ref={dropdownRef}
		>
			<button
				type="button"
				className={cn(
					'flex items-center justify-between w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
					buttonClassName
				)}
				onClick={() => setIsOpen(!isOpen)}
			>
				<span className="flex items-center gap-2">
					{selectedOption?.icon && <span>{selectedOption.icon}</span>}
					{selectedOption ? selectedOption.label : placeholder}
				</span>
				<ChevronDown
					className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')}
				/>
			</button>

			{isOpen && (
				<div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
					{options.map((option) => (
						<button
							key={option.value}
							type="button"
							className="flex items-center gap-2 w-full px-3 py-2 text-sm text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
							onClick={() => handleSelect(option.value)}
						>
							{option.icon && <span>{option.icon}</span>}
							{option.label}
						</button>
					))}
				</div>
			)}
		</div>
	);
};
