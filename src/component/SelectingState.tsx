import { Check, Diamond } from 'lucide-react';
import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { POPOVER_CONFIG, type Property } from './utils';

interface SelectingStateProps {
	properties: Property[];
	selectedProperty: Property | null;
	isOpen: boolean;
	onOpenChange: (open: boolean) => void;
	onPropertySelect: (property: Property) => void;
	className?: string;
}

export const SelectingState: FC<SelectingStateProps> = ({
	properties,
	selectedProperty,
	isOpen,
	onOpenChange,
	onPropertySelect,
	className = '',
}) => (
	<div
		className={`flex items-center bg-[#F6F6FF] h-8 transition-all duration-500 ease-in-out ${className}`}
	>
		<div className="flex items-center border border-[#605BFF] rounded-full bg-white p-1 cursor-pointer h-8 border-dashed">
			<div className="flex items-center gap-1 px-3 h-6">
				<Diamond className="w-3 h-3 text-[#605BFF] fill-[#605BFF]" />
				<span className="text-[#605BFF] font-medium text-sm">
					{selectedProperty?.name}
				</span>
			</div>

			<Popover
				open={isOpen}
				onOpenChange={onOpenChange}
			>
				<PopoverTrigger asChild>
					<Button
						variant="ghost"
						role="combobox"
						aria-expanded={isOpen}
						className="bg-[#605BFF] hover:bg-[#605BFF] cursor-pointer text-white rounded-full text-sm font-medium h-6 hover:text-white transition-all duration-300 ease-in-out"
					>
						Select property
					</Button>
				</PopoverTrigger>
				<PopoverContent
					className={`w-[${POPOVER_CONFIG.WIDTH}px] p-0 transition-all duration-300 ease-in-out`}
					side={POPOVER_CONFIG.SIDE}
					align={POPOVER_CONFIG.ALIGN}
				>
					<Command>
						<CommandInput placeholder="Search property..." />
						<CommandList>
							<CommandEmpty>No property found.</CommandEmpty>
							<CommandGroup>
								{properties.map((property) => (
									<CommandItem
										key={property.id}
										value={property.name}
										onSelect={() => onPropertySelect(property)}
									>
										<Check
											className={cn(
												'mr-2 h-4 w-4 size-4',
												selectedProperty?.id === property.id
													? 'opacity-100'
													: 'opacity-0'
											)}
										/>
										{property.name}
									</CommandItem>
								))}
							</CommandGroup>
						</CommandList>
					</Command>
				</PopoverContent>
			</Popover>
		</div>
	</div>
);
