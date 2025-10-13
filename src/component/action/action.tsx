import { ActionSelector } from './ActionSelector';

interface ActionProps {
	value?: string;
	onValueChange?: (value: string) => void;
	className?: string;
	disabled?: boolean;
}

export function Action({
	value,
	onValueChange,
	className,
	disabled = false,
}: ActionProps) {
	return (
		<ActionSelector
			value={value}
			onValueChange={onValueChange}
			placeholder="Select action..."
			className={className}
			disabled={disabled}
		/>
	);
}
