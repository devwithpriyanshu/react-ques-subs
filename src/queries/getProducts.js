const BASE_URL = 'https://fakestoreapi.com/products';

export const getProducts = () => fetch(BASE_URL).then((res) => res.json());
