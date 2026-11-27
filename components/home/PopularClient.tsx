"use client"

import { motion } from "framer-motion"
import {
  Building,
  Camera,
  Truck,
  Leaf,
  Laptop,
  Users,
  Package,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"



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
function getCategoryIcon(category: string) {
  switch (category.toLowerCase()) {
    case "construction equipment":
      return <Building className="h-8 w-8" />

    case "photography equipment":
      return <Camera className="h-8 w-8" />

    case "vehicles & transportation":
      return <Truck className="h-8 w-8" />

    case "agriculture equipment":
      return <Leaf className="h-8 w-8" />

    case "electronics":
      return <Laptop className="h-8 w-8" />

    case "event equipment":
      return <Users className="h-8 w-8" />

    default:
      return <Package className="h-8 w-8" />
  }
}
const PopularClient = ({categories}:{categories:string[]}) => {
  return (
    <div>
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Popular Categories
            </h2>

            <p className="mt-2 text-muted-foreground">
              Find the right equipment for your next project.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {categories.map((category) => (
              <motion.div
                key={category}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="group overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="flex flex-col items-center justify-center gap-4 p-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 transition-transform duration-300 group-hover:scale-110 dark:bg-emerald-950 dark:text-emerald-400">
                      {getCategoryIcon(category)}
                    </div>

                    <h3 className="text-center font-bold">{category}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default PopularClient
