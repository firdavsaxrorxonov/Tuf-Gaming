import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: ['olma', 'anor']
}

const fruitSlice = createSlice({
    name: "fruits",
    initialState,
    reducers: {
        add: (state, action) => {
            state.value.push(action.payload)
        },
        remove: (state, action) => {
            state.value = state.value.filter(item => {
                return item != action.payload
            })
        },
        edit: (state, action) => {
            state.value = state.value.map(item => {
                if (item == action.payload[0]) {
                    item = action.payload[1]
                }
                return item;
            })
        },
    }
})


export default fruitSlice.reducer;
export const { add, remove, edit } = fruitSlice.actions