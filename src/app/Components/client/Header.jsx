import '@/asset/css/index.scss';
import Logo from '@/asset/images/logo.jpg';
import Image from 'next/image';
const Header = () => {
    return (
        <header className="header w-full ">
            <div className="flex justify-center items-center  p-3 gap-4">
                <div className="flex justify-end">
                    <Image src={Logo} alt="logo" className="logo" />
                </div>
                <div className=" border-1 border-solid hidden sm:flex !items-center gap-4  rounded-md ring-1 ring-gray-300 focus-within:ring-2 px-2">
                    <input className="text-sm outline-none " placeholder="Tìm kiếm sản phẩm..." />
                    <button className="border-0 bg-transparent flex items-center" type="button">
                        <span className="material-icons text-sm">search</span>
                    </button>
                </div>
            </div>
            <div className="w-full header-bottom flex justify-center items-center border-t border-gray-300 !py-4">
                <div className="w-250  ">
                    <nav className="nav flex justify-start items-center ">
                        <ul className="flex  gap-4">
                            <li className="nav-item">
                                <a className="nav-link" href="#">Trang chủ</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Tất cả sản phẩm</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Giới thiệu</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Liên hệ</a>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className="col-lg-5 border">
                    <ul className="nav flex justify-end items-center ">
                        <li className="nav-item">
                            <a href="#" className="nav-link">Đăng nhập</a>
                        </li>
                        <li className="nav-item">
                            <a href="#" className="nav-link fs-">
                                <span className="material-icons">shopping_bag</span>0
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}
export default Header