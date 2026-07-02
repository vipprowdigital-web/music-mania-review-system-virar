'use server'

export type ReviewState = {
  success: boolean
  message: string
}

export async function submitReview(
  _prevState: ReviewState,
  formData: FormData
): Promise<ReviewState> {
  const rating = Number(formData.get('rating'))
  const review = formData.get('review')?.toString().trim() ?? ''

  if (!rating || rating < 1 || rating > 5) {
    return { success: false, message: 'Please select a star rating.' }
  }

  if (!review) {
    return { success: false, message: 'Please write a review.' }
  }

  console.log('New review submitted:', { rating, review })

  return { success: true, message: 'Thank you for your review!' }
}
