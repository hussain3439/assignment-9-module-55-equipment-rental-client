import { requireRole } from "@/lib/actions/core/server";


const AdminDashboardLayout = async({children}:{children:React.ReactNode}) => {
    await requireRole('admin')
    return children
};

export default AdminDashboardLayout;