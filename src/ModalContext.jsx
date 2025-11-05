import { useState, createContext} from 'react';
import { useContext } from 'react';

const ModalContext = createContext()

export function ModalProvider({children}){
  const [modalIsOpen, setModalIsOpen] = useState(false)
  const open = () => {setModalIsOpen(true)}
  const close = () => {setModalIsOpen(false)}
  return (
    <ModalContext.Provider value={{modalIsOpen, open, close}}>
      {children}
    </ModalContext.Provider>
  )
}
  
export function useModal(){
return useContext(ModalContext)
}