import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import Card from "../components/Card"
import productService from "../services/product.service"
import { ProductProps } from "../interfaces/Products"
import List from "../components/List"
import Button from "../components/Button"
import { tv } from "tailwind-variants"
import { twMerge } from "tailwind-merge"


const menuListVariants = tv({
	variants: {
		variant: {
			menuList: "absolute z-10 mt-1 w-48 rounded-md bg-white py-5 shadow-lg"
		}
	}
})
const Home = () => {
	const [typeFilter, setTypeFilter] = useState<string>("")
	const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false)

	const listOptionsFilter = [
		{
			name: "Menor preço",
			value: "asc",
			class: "flex justify-center w-full"
		},
		{
			name: "Maior preço",
			value: "desc",
			class: "flex justify-center w-full"
		}
	]

	const { 
		data: products, 
		error,
		isLoading, 
	} = useQuery<ProductProps[], Error>({
		queryKey: ['query-products', typeFilter],
		queryFn: async () => {
			return await productService.findAll(typeFilter)
		}
	})

	const handleFilter = (value: string) => {
		setTypeFilter(value)
	}
	
	const handleFilterButton = () => {
		setIsOpenMenu(!isOpenMenu)
	}

	const menuListClasses = twMerge(
		menuListVariants(), 
		isOpenMenu 
		? "flex items-center flex-col absolute top-60 bg-white rounded-md p-4 shadow-lg shadow-black w-44" 
		: "hidden"
	)
	
	return (
		<div className="mt-32 h-4/5 w-full flex flex-col items-center justify-center gap-16">

			<div className="flex w-4/5 flex-col items-end">
				<Button
					className="w-24"
					onClick={() => handleFilterButton()}
				>
					Filtro
				</Button>
				<ul className={menuListClasses}>
					{listOptionsFilter.map((item) => {
						return (
							<List 
								key={item.name} 
								className={item.class} 
								onClick={(e) => {
									e.stopPropagation(); 
									handleFilter(item.value)
								}}
							>
								{item.name}
							</List>
						)
					})}
				</ul>
			</div>

			<div className="grid h-5/6 w-11/12 grid-cols-4 gap-4 overflow-x-auto">	
				{products?.map((product: ProductProps) => {
					return (
							<Card key={product.id} item={product}/>
						)
				})}
			</div>
		</div>
	);
}

export default Home	