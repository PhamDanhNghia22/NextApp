import Header from "../Components/client/Header"



const ClientLayout = ({ children }) => {
  return (
      <div className="container-fluid">
         <Header />
        <main>
          {children}
        </main>
        


        <footer>

        </footer>
      </div>




  )
}

export default ClientLayout
