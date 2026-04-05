import Button from "./Button"
import { Product } from "../interfaces/Products"
import { useShoppingCartList } from "../contexts/shoppingCart"

const card = ({ item }: Product) => {
	const { addProduct } = useShoppingCartList()
	return (
		<div className="flex h-96 w-64 flex-col justify-center rounded-2xl bg-white p-2">
			<div className="flex justify-center">
				<img 
				className="h-40 rounded-t-lg object-cover"
					src={`http://localhost:5173/public/assets/produtos/${item.image}.jpg`}
					alt={item.name} 
				/>
			</div>
			<div className="flex flex-col gap-2 p-4">
				<div className="flex justify-center items-center mb-2">
					<span className="text-center font-bold capitalize">{item.name}</span>
				</div>
				<div className="flex justify-center items-center">
					R$: {item.price}
				</div>
			</div>
			<Button
				onClick={(e) => { e.stopPropagation(); addProduct(item.id, item.name, item.price); }}
			>Adicionar ao Carrinho</Button>
		</div>
	)
}

export default card
