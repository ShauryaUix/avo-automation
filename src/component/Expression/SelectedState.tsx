import { Diamond } from 'lucide-react';
import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import type { Property } from '../utils';

interface SelectedStateProps {
	selectedProperty: Property;
	onEdit: () => void;
	className?: string;
}

export const SelectedState: FC<SelectedStateProps> = ({
	selectedProperty,
	onEdit,
	className = '',
}) => (
	<div className={`flex items-center h-8 ${className}`}>
		<Button
			onClick={onEdit}
			variant="ghost"
			className="flex items-center gap-2 bg-yellow-100 hover:bg-yellow-200 border border-yellow-300 rounded-full px-4 h-8 cursor-pointer"
		>
			<Diamond className="w-2 h-2 text-orange-800 fill-orange-800 size-3" />
			<span className="text-orange-800 font-medium text-sm">
				{selectedProperty.name}
			</span>
		</Button>
	</div>
);
