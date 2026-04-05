import { ChangeEvent, useState, useEffect, useRef } from "react"
import { useQuery } from "@tanstack/react-query"
import productService from "../services/product.service"
import { CiShoppingCart } from "react-icons/ci"
import Input from "./Input"
import { ProductProps } from "../interfaces/Products"
import { debounce } from "lodash"
import List from "./List"
import { useOnClickOutside } from "../hooks/useClickOutside"
import { Link } from "react-router"
import { useShoppingCartList } from "../contexts/shoppingCart"

const Header = () => {
	const { totalQtd } = useShoppingCartList()
	const [productName, setProductName ] = useState("")
	const [isOpen, setIsOpen] = useState(false);
	const refDropDown = useRef<HTMLUListElement>(null);



	const {
		data: productsByName,
		isLoading,
		error
	} = useQuery<ProductProps[], Error>({
		queryKey: ['query-products-by-name', productName],
		queryFn: async () => {
			return await productService.searchName(productName)
		},
		enabled: productName.length > 0
	})

	useEffect(() => {
		setIsOpen(Boolean(productsByName && productsByName.length > 0))
	}, [productsByName])

	const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value
		setProductName(value)
	}

	useOnClickOutside(refDropDown, () => {
		setIsOpen(false)
	})

	const debounceHandleOnChange = debounce(handleInput, 500)

    return (
        <header className="flex fixed justify-center top-0 right-0 w-full bg-white py-3">
          <div className="mx-auto flex items-center justify-between w-11/12 gap-52">
						<div>
							<a href="/">
								<img
								 src="http://localhost:5173/public/assets/logo.png"
								 alt="Company Logo"
								 className="max-w-36"
								>
								</img>
							</a>
						</div>
						<div className="w-4/5 relative">
							<Input onChange={debounceHandleOnChange}/>
							{isOpen &&
							<ul 
							ref={refDropDown} 
							className="absolute z-50 mt-4 max-h-60 w-full overflow-auto rounded-md bg-white p-4 shadow-lg">
								{
									productsByName?.map((product: ProductProps) => {
									return (
										<List className="items-center justify-between">
											{product.name}
											<div>
												<img
													src={`http://localhost:5173/public/assets/produtos/${product.image}.jpg`}
													className="h-20 rounded-t-lg object-cover"
												/>
												<span>R$ {product.price}</span>
											</div>
										</List>
									)
									})
								}
							</ul>
							}
					</div>
					<div className="flex items-center justify-center">
						<Link className="flex" to="/shopping-cart" relative="path">
							<CiShoppingCart className="h-12 w-20" />
							{totalQtd > 0 && (
							<div className="relative right-8 flex size-6 justify-center rounded-3xl bg-blue-400">
								<span>{totalQtd}</span>
							</div>
						)}
						</Link>
					</div>
					</div>
        </header>
    )
}

export default Header