import { createContext } from "react";
import logo from '../assets/title-logo.svg';

export const AppContext = createContext()

const AppContextProvider = (props) => {


    // function to calculate age  
    const calculateAge = (date) => {
        const today = new Date()
        const birthDate = new Date()

        let age = today.getFullYear() - birthDate.getFullYear()
        return age
    }
    const value = {
        logo,
        calculateAge,

    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;