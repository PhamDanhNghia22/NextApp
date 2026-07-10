import Image from "next/image";
import ClientLayout from "./Layout";
import ProductImage from '@/asset/images/product.jpg'
import PostImage from '@/asset/images/post.jpg'

export default function Home() {
  return (
    <ClientLayout>
      <section className="new-arrivals !py-5">
        <h1 className="new-arrival-title fw-normal my-3 text-center ">Sản phẩm mới</h1>
        <div className="products flex justify-center flex-wrap gap-12 !py-5 ">
          <div className="product-item">
            <div className="image-cover">
              <Image src={ProductImage} alt="product" className="product-image" />
            </div>
            <div className="product-info my-4">
              <p className="product-title text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>
              <p className="product-price fw-bold">Giá: 100.000đ</p>
            </div>

          </div>
          <div className="product-item"> 
            <div className="image-cover">
              <Image src={ProductImage} alt="product" className="product-image" />
            </div>
            <div className="product-info my-4">
              <p className="product-title text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>
              <p className="product-price fw-bold">Giá: 100.000đ</p>
            </div>

          </div>
          <div className="product-item">
            <div className="image-cover">
              <Image src={ProductImage} alt="product" className="product-image" />
            </div>
            <div className="product-info my-4">
              <p className="product-title text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>
              <p className="product-price fw-bold">Giá: 100.000đ</p>
            </div>

          </div>
          <div className="product-item">
            <div className="image-cover">
              <Image src={ProductImage} alt="product" className="product-image" />
            </div>
            <div className="product-info my-4">
              <p className="product-title text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>
              <p className="product-price fw-bold">Giá: 100.000đ</p>
            </div>

          </div>
          <div className="product-item">
            <div className="image-cover">
              <Image src={ProductImage} alt="product" className="product-image" />
            </div>
            <div className="product-info my-4">
              <p className="product-title text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>
              <p className="product-price fw-bold">Giá: 100.000đ</p>
            </div>

          </div>
          <div className="product-item">
            <div className="image-cover">
              <Image src={ProductImage} alt="product" className="product-image" />
            </div>
            <div className="product-info my-4">
              <p className="product-title text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>
              <p className="product-price fw-bold">Giá: 100.000đ</p>
            </div>

          </div>
          
        </div>
      </section>
      {/* New Posts */}
      <section className="new-posts ">
        <h1 className="new-posts-title fw-normal my-3 text-center ">Bài viết mới</h1>
        <div className="posts flex justify-center flex-wrap gap-12 py-4">
          <div className="post-item">
            <div className="image-cover w-100">
              <Image src={PostImage} alt="post" className="post-image " />
            </div>
            <div className="post-info my-4">
              <p className="post-name text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>

            </div>

          </div>
          <div className="post-item">
            <div className="image-cover w-100">
              <Image src={PostImage} alt="post" className="post-image " />
            </div>
            <div className="post-info my-4">
              <p className="post-name text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>

            </div>

          </div>
          <div className="post-item">
            <div className="image-cover w-100">
              <Image src={PostImage} alt="post" className="post-image " />
            </div>
            <div className="post-info my-4">
              <p className="post-name text-center fw-normal">Channel Coco Top Handle bag Quilted Canviar Mini</p>

            </div>

          </div>
          
          
        </div>
      </section>
    </ClientLayout>
  );
}