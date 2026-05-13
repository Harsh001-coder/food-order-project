import React from "react";

const carContext = React.createContext({
    items : [],
    totalAmount : 0,
    addItem :(items) => {},
    removeItem :(id) => {}
})

export default carContext