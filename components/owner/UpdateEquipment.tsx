"use client"

import { Equipment, UpdateEquipmentData } from "@/app/types/type"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Pencil, Package, Save, X } from "lucide-react"
import { updateEquipment } from "@/lib/actions/equipment"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
]

const conditions = ["New", "Like New", "Good", "Fair"]

type UpdateEquipmentProps = {
  equipment: Equipment
}

export default function UpdateEquipment({ equipment }: UpdateEquipmentProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [open, setOpen] = useState(false) // for close dialogue and better user experience
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true) // loading statr now

    const equipmentUpdatedData = new FormData(e.currentTarget)
    const data = Object.fromEntries(equipmentUpdatedData.entries())

    // console.log(data, "the equipment form data is")

    const updatedData = {
      ...data,
      price: Number(data.price),
      quantity: Number(data.quantity),
    } as unknown as UpdateEquipmentData

    try {
      const result = await updateEquipment(equipment._id, updatedData)

      if (result) {
        toast.success("Equipment updated successfully!")
        setOpen(false)
        router.refresh()
      }
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false) // responce ok or not oky loading close
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Edit Button */}
      <DialogTrigger
        render={
          <Button
            size="icon"
            variant="ghost"
            title="Edit Equipment"
            className="text-secondary hover:bg-secondary/10 hover:text-secondary-foreground dark:hover:bg-secondary/20"
          >
            <Pencil className="h-4 w-4" />
            <span className="sr-only">Edit Equipment</span>
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        {/* Modal Header */}
        <DialogHeader className="border-b pb-5">
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>

          <DialogTitle className="text-xl font-bold">
            Update Equipment
          </DialogTitle>

          <DialogDescription>
            Make changes to your equipment information below. Review your
            details before saving.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-2">
          {/* Basic Information */}
          <section className="space-y-4">
            <div>
              <h3 className="font-semibold">Basic Information</h3>
              <p className="text-xs text-muted-foreground">
                Update equipment name and description.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="name">Equipment Name</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={equipment.name}
                  placeholder="Equipment name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" defaultValue={equipment.category}>
                  <SelectTrigger id="category" className="w-full">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  defaultValue={equipment.location}
                  placeholder="Enter location"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={equipment.description}
                  rows={3}
                  placeholder="Describe your equipment..."
                />
              </div>
            </div>
          </section>

          <div className="border-t" />

          {/* Pricing & Availability */}
          <section className="space-y-4">
            <div>
              <h3 className="font-semibold">Pricing & Availability</h3>
              <p className="text-xs text-muted-foreground">
                Manage your rental price and available quantity.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">Rental Price ($)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min={0}
                  defaultValue={equipment.price}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Available Quantity</Label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={0}
                  defaultValue={equipment.quantity}
                />
              </div>

              <div className="space-y-3 sm:col-span-2">
                <Label>Rental Type</Label>

                <RadioGroup
                  name="rentalType"
                  defaultValue={equipment.rentalType}
                  className="grid grid-cols-3 gap-3"
                >
                  {["daily", "weekly", "monthly"].map((type) => (
                    <div
                      key={type}
                      className="flex items-center gap-2 rounded-lg border p-3"
                    >
                      <RadioGroupItem value={type} id={type} />
                      <Label htmlFor={type} className="capitalize">
                        {type}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </section>

          <div className="border-t" />

          {/* Equipment Details */}
          <section className="space-y-4">
            <div>
              <h3 className="font-semibold">Equipment Details</h3>
              <p className="text-xs text-muted-foreground">
                Update brand, model and condition.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <Select name="condition" defaultValue={equipment.condition}>
                  <SelectTrigger id="condition" className="w-full">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {conditions.map((condition) => (
                      <SelectItem key={condition} value={condition}>
                        {condition}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  name="brand"
                  defaultValue={equipment.brand}
                  placeholder="Brand"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  name="model"
                  defaultValue={equipment.model}
                  placeholder="Model"
                />
              </div>
            </div>
          </section>

          <div className="border-t" />

          {/* Image & Terms */}
          <section className="space-y-4">
            <div>
              <h3 className="font-semibold">Image & Rental Terms</h3>
              <p className="text-xs text-muted-foreground">
                Update equipment image and rental conditions.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Equipment Image URL</Label>
              <Input
                id="image"
                name="image"
                type="url"
                defaultValue={equipment.image}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea
                id="terms"
                name="terms"
                rows={3}
                defaultValue={equipment.terms}
                placeholder="Enter rental terms..."
              />
            </div>
          </section>

          {/* Footer */}

          <DialogFooter className="gap-2 border-t pt-5 sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              }
            />

            <Button type="submit" disabled={isLoading}>
              <Save className="mr-2 h-4 w-4" />
              {isLoading ? "Updating..." : "Update Equipment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
