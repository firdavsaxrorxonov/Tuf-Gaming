import { create } from "zustand";

function createCartStore(set) {
    return {
        cart: [],
        add: function (value) {
            set(function (state) {
                let copied = [...state.cart];
                copied.push(value)
                return { cart: copied }
            })
        },
        remove: function (value) {
            set(function (state) {
                let copied = [...state.cart];
                copied = copied.filter(c => {
                    return c.id != id
                })
                return { cart: copied }
            })
        },
        edit: function (value) {
            set(function (state) {
                let copied = [...state.cart];
                copied = copied.map(c => {
                    if (c.id == value.id) {

                        c = value
                    }
                })
                return { cart: copied }

            })
        },
        clear: function (value) {
            set(function () {
                return { cart: [] }
            })


        },
    }
}

const useCartStore = create(createCartStore)
export default useCartStore