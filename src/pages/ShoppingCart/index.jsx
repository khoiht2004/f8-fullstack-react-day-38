// Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
library.add(fas, far, fab)

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

// Another
import { useEffect, useState } from "react";
import useCart from "../../hooks/useCart";
import { Link, useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator'

const ShoppingCart = () => {
    const { state, dispatch } = useCart();
    const [params] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [lastPage, setLastPage] = useState(1);
    const currentPage = +params.get("page") || 1


    // Fetch products từ API
    useEffect(() => {
        fetch(`https://api01.f8team.dev/api/products?page=${currentPage}`)
            .then(res => res.json())
            .then(response => {
                setProducts(response.data.items);
                setLastPage(response.data.pagination.last_page);
            });
    }, [currentPage]);

    const renderPagination = () => {
        const pages = []
        for (let i = 0; i < lastPage; i++) {
            const numPage = i + 1;
            const active = numPage === currentPage;
            pages.push(
                <li key={i}
                    style={{
                        color: active ? "#fff" : "#000",
                        background: active ? "#000" : "transparent"
                    }}
                    className="border-black border-solid border-2 p-1 rounded-lg size-8 flex items-center justify-center cursor-pointer hover:scale-[1.1] font-bold"
                >
                    <Link
                        to={`?page=${numPage}`}
                    >
                        {numPage}
                    </Link>
                </li>
            )
        }
        return pages;
    }

    // Thêm sản phẩm vào cart
    const addToCart = (product) => {
        dispatch({
            type: "ADD_TO_CART",
            payload: product
        });
    };

    // Xóa sản phẩm khỏi cart
    const removeFromCart = (productId) => {
        dispatch({
            type: "REMOVE_FROM_CART",
            payload: productId
        });
    };

    // Cập nhật số lượng
    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            dispatch({
                type: "UPDATE_QUANTITY",
                payload: { productId, quantity }
            });
        }
    };

    // Xóa toàn bộ cart
    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

    // Format price với 2 số thập phân
    const formatPrice = (price) => {
        return `$${price.toFixed(2)}`;
    };

    const btnItem = " cursor-pointer rounded-xl size-6 hover:scale-[1.1]";

    return (
        <div>
            {/* Header với badge hiển thị totalQuantity */}
            <header className='bg-[#d7d7d7] flex h-16 items-center justify-between p-3 relative' >
                {/* Logo */}
                <section className='text-2xl font-bold p-2'>
                    <h1>F8 Shop</h1>
                </section>

                <section className='p-3 relative'>
                    <Popover>
                        <PopoverTrigger>
                            <FontAwesomeIcon icon="fa-solid fa-cart-shopping" className='text-3xl cursor-pointer' />
                            {
                                state.totalQuantity > 0 &&
                                <span className='absolute bg-red-400 size-4.5 flex items-center justify-center top-[5%] right-[12%] font-bold rounded-full'>
                                    {state.totalQuantity}
                                </span>
                            }
                        </PopoverTrigger>
                        <PopoverContent>
                            {state.items.length === 0 ? (
                                <div className='flex flex-col items-center justify-center gap-2.5'>
                                    <FontAwesomeIcon icon="fa-solid fa-cart-shopping" className='text-gray-400' size='xl' />
                                    <p className='font-semibold'>Your cart is empty.</p>
                                </div>
                            ) : (
                                <>
                                    <h2 className='text-2xl font-bold mb-2'>Shopping Cart</h2>
                                    <Separator className="absolute left-0" />
                                    <ul>
                                        {state.items.map(item => (
                                            <li key={item.id} className='flex justify-between items-center py-2'>
                                                <p className="block max-w-[65%] overflow-hidden text-ellipsis whitespace-nowrap">
                                                    {item.title}
                                                </p>
                                                <div className='flex gap-1 ' >
                                                    <Button variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className={`${btnItem}`}>
                                                        <FontAwesomeIcon icon="fa-solid fa-plus" />
                                                    </Button>
                                                    <Button variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className={`${btnItem}`}>
                                                        <FontAwesomeIcon icon="fa-solid fa-minus" />
                                                    </Button>
                                                    <Button variant="ghost" onClick={() => removeFromCart(item.id)}
                                                        className={`${btnItem}`}>
                                                        <FontAwesomeIcon icon="fa-regular fa-trash-can" className="text-red-500 p-1 " />
                                                    </Button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className='font-medium flex justify-between my-1.5'>Total: <span>{formatPrice(state.totalPrice)}</span></div>
                                    <Button onClick={clearCart}
                                        className="w-full bg-red-500 hover:bg-red-600 cursor-pointer"
                                    >Clear Cart</Button>
                                </>
                            )}</PopoverContent>
                    </Popover>
                </section>
            </header>

            {/* Danh sách sản phẩm */}
            <div className="product-grid">
                <ul className="p-3 flex flex-col gap-2">
                    {products.map((product) => {
                        return (
                            <li key={product.id} className="flex justify-between ">
                                <p className="font-medium">{product.id}. {product.title}</p>
                                <Button
                                    className="cursor-pointer"
                                    onClick={() => addToCart(product)}
                                >Add to cart</Button>
                            </li>
                        )
                    })}
                </ul>
                <ul
                    className="flex gap-2.5 justify-center"
                >{renderPagination()}</ul>
            </div>
        </div >
    );
};

export default ShoppingCart;