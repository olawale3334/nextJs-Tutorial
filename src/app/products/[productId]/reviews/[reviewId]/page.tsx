export default async function ReviewDetails({params,}:{
    params: Promise <{ productId: string, reviewId: string}>
}) {
    const {productId, reviewId} =(await params)
  return (
    <div> product {productId} review details {reviewId}</div>
  )
}