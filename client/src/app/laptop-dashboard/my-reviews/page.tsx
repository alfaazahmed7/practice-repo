import { getMe } from '@/services/auth.server.services';
import { getUserReviews } from '@/services/laptop.services';
import MyReviews from '@/components/laptop-dashboard/my-reviews/MyReviews';
import { Review } from '@/types/laptop';

export default async function MyReviewsPage() {
    let reviews: Review[] = [];
    let error: string | null = null;

    try {
        const user = await getMe();
        const response = await getUserReviews(user.user.email);
        reviews = response?.reviews ?? [];
    } catch (err) {
        error = (err as Error)?.message || 'Failed to load your reviews. Please try again.';
    }

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <MyReviews reviews={reviews} error={error} />
        </div>
    );
}
