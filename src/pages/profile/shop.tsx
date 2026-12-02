import ProtectedRoute from "@/features/auth/model/protectedRoute";
import ShopPage from "@/features/shop/ui/ShopPage";

export default function ProfileShop() {
    return (
        <ProtectedRoute>
            <ShopPage />
        </ProtectedRoute>
    );
}
