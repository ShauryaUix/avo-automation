import type { FC } from 'react';
import { Button } from '@/components/ui/button';

interface InitialStateProps {
	onAddCondition: () => void;
	className?: string;
}

export const InitialState: FC<InitialStateProps> = ({
	onAddCondition,
	className = '',
}) => (
	<div className={`flex items-start justify-start h-full ${className}`}>
		<Button
			onClick={onAddCondition}
			variant="outline"
			className="border-dashed border-[#605BFF] bg-white hover:bg-[#605BFF]/10 text-[#605BFF] hover:text-[#605BFF] rounded-full px-6 h-8 text-sm font-medium"
		>
			Add condition...
		</Button>
	</div>
);
