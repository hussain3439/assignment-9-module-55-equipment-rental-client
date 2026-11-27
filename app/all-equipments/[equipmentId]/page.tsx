import { getSingleEquipment } from "@/lib/api/equipment";


const EquipmentDetailPage = async({params}:{params:Promise<{equipmentId: string}>}) => {
    const {equipmentId} = await params;
    console.log(equipmentId, 'the id is')

    const equipment = await getSingleEquipment(equipmentId)
    console.log(equipment)

    return (
        <div>
            Equipment detail page
        </div>
    );
};

export default EquipmentDetailPage;