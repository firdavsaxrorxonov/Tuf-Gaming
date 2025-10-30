import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    value: 0
}

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        },
        inc5: (state) => {
            state.value += 5
        },
        nChange: (state, action) => {
            state.value -= action.payload
        },
    }
})

export default counterSlice.reducer;
export const { increment, decrement, inc5, nChange } = counterSlice.actions;