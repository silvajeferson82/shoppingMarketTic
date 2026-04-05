import { RefObject, useEffect } from "react"

export const useOnClickOutside = (
	ref: RefObject<HTMLUListElement | null>,
	handler: (event: unknown) => void
) => {
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent | TouchEvent) => {
			if(!ref.current || ref.current.contains(event.target as Node)) {
				return;
			}

			handler(event);
		};

		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('touchstart', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('touchstart', handleClickOutside);
		};
	}, [ref, handler]);
}