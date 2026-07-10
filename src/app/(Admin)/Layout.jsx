import Sidebar from "../Components/admin/Sidebar"
import '@/asset/css/admin/index.scss';

const AdminLayout = ({ children }) => {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar/>
        <main className="w-full  h-full overflow-y-auto" >
          {children}
        </main>

      </div>
    </>
  )
}

export default AdminLayout
