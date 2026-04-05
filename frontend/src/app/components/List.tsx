import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { VariantProps, tv } from "tailwind-variants";


const listVariants = tv({
	variants: {
		variant: {
			primary: "flex rounded_md px-1 py-4 text-sm capitalize text-gray-700 hover:bg-gray-200",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
})

type ListProps = ComponentProps<"li"> & VariantProps<typeof listVariants>

const List = ({children, className, onClick, variant, ...props}: ListProps) => {
	const listClass = twMerge(listVariants({variant}), className);
	return <li className={listClass} onClick={onClick} {...props}>{children}</li>;
};

export default List;