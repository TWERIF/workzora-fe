import AchievementsPage from "@/features/achievements/ui/AchievementsPage";
import ProtectedRoute from "@/features/auth/model/protectedRoute";

export default function ProfileAchievements() {
    return (
        <ProtectedRoute>
            <AchievementsPage />
        </ProtectedRoute>
    );
}
