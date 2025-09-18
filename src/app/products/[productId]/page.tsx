
 async function  ProductDetails({params,}:{
    params: Promise <{ productId: string}>
}) {
    const productId =(await params).productId
  return (
    <div> product details {productId}</div>
  )
}

export default ProductDetails 