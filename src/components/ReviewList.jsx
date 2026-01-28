const ReviewList = ({reviews}) => {
  return (
    <div>
      <h2>Reviews:</h2>
      {
        // product?.reviews?.map((review, idx) => {
        //   return <p>{review.comment}</p>
        // })
        
        reviews?.map((review, idx) => (
          <div key={idx}>
            <p>{review?.comment}</p>
            <p>{review?.rating}</p>
            <p>{review?.reviewerName}</p>
            <p>{new Date(review?.date).toLocaleDateString()}</p>
          </div>
        ))
      }

    </div>
  )
}

export default ReviewList