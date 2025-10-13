'use client';

import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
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

export interface ActionOption {
	value: string;
	label: string;
	description?: string;
}

interface ActionSelectorProps {
	value?: string;
	onValueChange?: (value: string) => void;
	placeholder?: string;
	className?: string;
	disabled?: boolean;
}

const ACTION_OPTIONS: ActionOption[] = [
	{
		value: 'setText',
		label: 'Set Text',
		description: 'Set text value on an element',
	},
	{
		value: 'clickElement',
		label: 'Click on Element',
		description: 'Click on a specific element',
	},
	{
		value: 'wait',
		label: 'Wait',
		description: 'Wait for a specified time',
	},
	{
		value: 'navigate',
		label: 'Navigate',
		description: 'Navigate to a URL',
	},
	{
		value: 'scroll',
		label: 'Scroll',
		description: 'Scroll to an element',
	},
	{
		value: 'hover',
		label: 'Hover',
		description: 'Hover over an element',
	},
];

export function ActionSelector({
	value,
	onValueChange,
	placeholder = 'Select action...',
	className,
	disabled = false,
}: ActionSelectorProps) {
	const [open, setOpen] = useState(false);

	const selectedOption = ACTION_OPTIONS.find(
		(option) => option.value === value
	);

	return (
		<Popover
			open={open}
			onOpenChange={setOpen}
		>
			<PopoverTrigger asChild>
				<button
					type="button"
					disabled={disabled}
					className={cn(
						'flex h-8 w-full items-center justify-between rounded-md border border-input px-3 py-1 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',
						'bg-[#EDF0F4]',
						className
					)}
				>
					<span className="truncate">
						{selectedOption ? selectedOption.label : placeholder}
					</span>
					<ChevronDown className="h-4 w-4 opacity-50 size-4" />
				</button>
			</PopoverTrigger>
			<PopoverContent
				className="w-[300px] p-0 cursor-pointer"
				align="start"
			>
				<Command>
					<CommandInput placeholder="Search actions..." />
					<CommandList>
						<CommandEmpty>No action found.</CommandEmpty>
						<CommandGroup>
							{ACTION_OPTIONS.map((option) => (
								<CommandItem
									key={option.value}
									value={option.value}
									onSelect={(currentValue) => {
										onValueChange?.(currentValue);
										setOpen(false);
									}}
									className="flex items-center gap-2 cursor-pointer"
								>
									<div className="flex items-center gap-2 flex-1">
										<div className="flex flex-col">
											<span className="font-medium">{option.label}</span>
											{option.description && (
												<span className="text-xs text-muted-foreground">
													{option.description}
												</span>
											)}
										</div>
									</div>
									{value === option.value && (
										<Check className="h-4 w-4 text-primary size-4" />
									)}
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}
