import { createContext} from 'react';

export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {
    const value = {

    }
   return (
        <DoctorContext.Provideer value={value}>
                {props.children}
        </DoctorContext.Provideer>
   )         

}

export default DoctorContextProvider;
