"use client"

import { motion } from "framer-motion"


import { EquipmentCard } from "../all-equipments/EquipmentCard"
import { Equipment } from "@/app/types/type"

// Container staggers its children one by one when they scroll into view
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

// Each item fades in and slides up slightly
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}
const FeaturedClient = ({equipments}:{equipments:Equipment[]}) => {
  return (
    <div>
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold sm:text-3xl"
            >
              Featured Equipment
            </motion.h2>
            <p className="mt-2 text-muted-foreground">
              Explore our popular equipment available for rental.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {equipments.map((equipment) => (
              <motion.div
                key={equipment._id}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <EquipmentCard equipment={equipment} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default FeaturedClient
