import Image from 'next/image';
import type { FC } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonControlProps {
	label: string;
	onClick?: () => void;
	className?: string;
	disabled?: boolean;
}

export const ButtonControl: FC<ButtonControlProps> = ({
	label,
	onClick,
	className,
	disabled = false,
}) => {
	const baseClasses = cn(
		'inline-flex items-center h-8 px-1.5 py-1 bg-gray-100 rounded-sm border border-gray-200 transition-colors cursor-pointer',
		'hover:bg-gray-50 focus-within:ring-1 focus-within:ring-gray-500',
		disabled && 'opacity-50 cursor-not-allowed',
		className
	);

	return (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			className={baseClasses}
		>
			<div className="flex items-center gap-1">
				<div className="flex items-center justify-center">
					<Image
						src="/control_button.svg"
						alt="Button icon"
						width={16}
						height={16}
						className="text-white size-4"
					/>
				</div>
				<span className="text-gray-700 text-sm font-semibold">{label}</span>
			</div>
		</button>
	);
};
