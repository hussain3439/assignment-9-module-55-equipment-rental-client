import { requireRole } from "@/lib/actions/core/server";


const OwnerDashboardLayout = async({children}:{children:React.ReactNode}) => {
    await requireRole('owner')
    return children
};

export default OwnerDashboardLayout;