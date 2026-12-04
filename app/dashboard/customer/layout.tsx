import { requireRole } from "@/lib/actions/core/server";


const CustomerDashboardLayout = async({children}:{children:React.ReactNode}) => {
    await requireRole('customer')
    return children
};

export default CustomerDashboardLayout;