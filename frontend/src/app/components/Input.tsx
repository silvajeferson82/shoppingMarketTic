import { ComponentProps } from "react"
import { tv, VariantProps } from "tailwind-variants"

const inputVariants = tv({
	base: "rounded bg-gray-200 w-4/5 w-full p-2 outline-none",
	variants: {
		variant: {
			primary: "bg-gray-200",
			secondary: "bg-white",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});

type InputProps = ComponentProps<'input'> & VariantProps<typeof inputVariants>;

const Input = ({onChange, ...props}: InputProps) => {
    return (
			<div>
        <input 
					onChange={onChange}
					className={inputVariants.base} 
					placeholder="Search..." 
					{...props}
				></input>
			</div>
    )
}

export default Input