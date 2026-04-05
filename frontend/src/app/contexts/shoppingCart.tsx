import { createContext, useContext, useState } from "react";

interface ShoppingListProviderProps {
	children: React.ReactNode;
}	

export interface ListItem {
	id: number;
	name: string;
	quantity: number;
	unitPrice: number;
	amount: number;

}

export interface ShoppingCartListContextData {
	items: ListItem[];
	totalSumAmount: number;
	totalQtd: number;
	addProduct: (id: number, name: string, price: number) => void;
	onRemove: (id: number) => void;
	onDecrease: (id: number, price: number) => void;
}

const ShoppingListContextDefaultValues = {
	items: [],
	totalSumAmount: 0,
	totalQtd: 0,
	addProduct: () => { },
	onRemove: () => null,
	onDecrease: () => null,
};



const ShoppingCartListContext = createContext<ShoppingCartListContextData>(
	ShoppingListContextDefaultValues,
)

export const ShoppingListProvider = ({
	children,
}: ShoppingListProviderProps) => {
	const [items, setItems] = useState<ListItem[]>([]);

	const addProduct = (id: number, name: string, price: number) => {
		const productAlreadyInCart = items.find((item) => item.id === id);

		if (!productAlreadyInCart) {
			const item: ListItem = {
				id: id,
				name: name,
				amount: price,
				unitPrice: price,
				quantity: 1,
			}
			return setItems([...items, item]);
		}

		if(productAlreadyInCart) {
			const updateCart = items.map((cartItem) => 
				cartItem.id === id ? {
					...cartItem,
					quantity: Number(cartItem.quantity) + 1,
					amount: cartItem.amount + price,
					
				}
				: cartItem
			);		
			return setItems(updateCart);
		}
	}

	const onRemove = (id: number) => {
		const updateCart = items.filter((item) => item.id !== id);
		setItems(updateCart);
	}

	const onDecrease = (id: number, price: number) => {
		const productAlreadyExists = items.find((product) => product.id === id);

		if (productAlreadyExists && productAlreadyExists.quantity <= 1) {
			return onRemove(id);
		}

		if (productAlreadyExists) {
			const updateCart = items.map((cartItem) => {
				return cartItem.id === id ? {
					...cartItem,
					quantity: Number(cartItem.quantity) - 1,
					amount: cartItem.amount - price,
				} : cartItem;
			});

			return setItems(updateCart);
		}
	}


	const totalSumAmount = items.reduce((acc, item) => {
		const amountItem = item.amount;
		return acc + amountItem;
	}, 0);
	
	const totalQtd = items.reduce((acc, item) => {
		const quantityItem = item.quantity;
		return acc + quantityItem;
	}, 0);

	return (
		<ShoppingCartListContext.Provider value={{
			items,
			addProduct,
			onDecrease,
			onRemove,
			totalSumAmount,
			totalQtd,
		}}>
			{children}
		</ShoppingCartListContext.Provider>
	)
};

export const useShoppingCartList = () => useContext(ShoppingCartListContext);