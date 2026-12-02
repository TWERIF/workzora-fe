import ProtectedRoute from "@/features/auth/model/protectedRoute";
import ReserveFunds from "@/features/payment/ui/ReserveFunds";
import Loader from "@/shared/components/ui/Loader";
import { useRouter } from "next/router";

export default function Payment() {
    const router = useRouter();
    const projectId = typeof router.query.projectId === "string" ? router.query.projectId : "";

    return (
        <ProtectedRoute>
            {router.isReady ? <ReserveFunds projectId={projectId} /> : <Loader />}
        </ProtectedRoute>
    );
}
