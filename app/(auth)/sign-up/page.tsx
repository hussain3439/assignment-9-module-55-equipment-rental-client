"use client"

import { DragEvent, FormEvent, useRef, useState } from "react"
import {
  ArrowLeft,
  EyeIcon,
  EyeOffIcon,
  ImagePlusIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { signUp } from "@/lib/auth-client"
import Image from "next/image"
import { uploadImageToImgbb } from "@/lib/actions/core/upload-image"

type SignUpFormData = {
  name: string
  email: string
  image: string
  password: string
}

// Password regex: min 6 characters + 1 uppercase + 1 lowercase + 1 number + 1 special character
const passwordPattern = "(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{6,}"

export default function SignUpForm() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  // function for image validation + preview (used by click and drag & drop):
  function processImageFile(file: File) {
    // Validate image type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image!")
      return
    }

    // Validate image size (2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB!")
      return
    }

    setSelectedImage(file)

    // Create image preview
    const imageUrl = URL.createObjectURL(file)
    setPreviewImage(imageUrl)
  }

  // function for image upload (click to choose):
  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    processImageFile(file)
  }

  // function for drag & drop:
  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)

    const file = event.dataTransfer.files?.[0]

    if (!file) return

    processImageFile(file)
  }

  // function for removing the selected image:
  function handleRemoveImage() {
    if (previewImage) URL.revokeObjectURL(previewImage)

    setSelectedImage(null)
    setPreviewImage(null)

    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!selectedImage) {
      //for image
      toast.error("Please select a profile image!")
      return
    }

    const formData = new FormData(event.currentTarget)

    // Convert FormData to Object
    const userData = Object.fromEntries(formData.entries()) as SignUpFormData

    try {
      // Step 1: Upload image to ImgBB
      const imageUrl = await uploadImageToImgbb(selectedImage) // for image

      const { data, error } = await signUp.email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        // image: userData.image || undefined,
        image: imageUrl, //for image

        callbackURL: "/",
      })

      if (error) {
        // console.log("Better Auth Signup Error:", error)
        // console.log("Error Message:", error.message)
        // console.log("Error Code:", error.code)

        toast.error(error.message || "Sign up failed!")
        return
      }

      // console.log("Signup successful:", data)
      if (data) {
        toast.success("Sign up successfully!")
        router.push("/")
      }
    } catch (error) {
      console.error("Signup Error:", error)
    }
  }

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Main Container */}
      <div className="mx-auto w-full max-w-5xl">
        {/* Home Button */}
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>

        {/* Sign Up Card */}
        <div className="grid w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl sm:rounded-3xl md:grid-cols-2">
          {/* Left Side */}
          <div className="hidden flex-col justify-center gap-5 bg-gradient-to-br from-secondary to-primary p-8 text-white md:flex md:p-8 lg:gap-6 lg:p-12">
            <h2 className="text-3xl leading-tight font-bold lg:text-4xl">
              Find your next
              <br />
              big opportunity
            </h2>

            <p className="text-sm leading-relaxed text-white/80 lg:text-base">
              Join HireLoop and connect job seekers with recruiters in one
              simple place.
            </p>

            <ul className="space-y-2 text-sm text-white/90">
              <li>✓ Create your profile in minutes</li>
              <li>✓ Apply or hire with one click</li>
              <li>✓ Free to get started</li>
            </ul>
          </div>

          {/* Right Side: Form */}
          <div className="p-5 sm:p-8 md:p-7 lg:p-12">
            <h1 className="text-xl font-semibold text-white sm:text-2xl">
              Create your account
            </h1>

            <p className="mt-2 text-xs text-neutral-400 sm:text-sm">
              Start your journey with Equipment Rental today
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm text-neutral-300">
                  Full name
                </Label>

                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="John Doe"
                  className="h-10 w-full text-sm text-white"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-neutral-300">
                  Email
                </Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="h-10 w-full text-sm text-white"
                />
              </div>

              {/* Profile Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="image" className="text-sm text-neutral-300">
                  Profile Image
                </Label>

                <input
                  ref={fileInputRef}
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="sr-only"
                />

                {previewImage && selectedImage ? (
                  <div className="flex min-h-28 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 sm:gap-4 sm:px-4">
                    <Image
                      src={previewImage}
                      alt="Profile Preview"
                      width={100}
                      height={100}
                      unoptimized
                      className="size-16 shrink-0 rounded-full border-2 border-secondary object-cover sm:size-20"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-white sm:text-sm">
                        {selectedImage.name}
                      </p>

                      <p className="text-xs text-neutral-500">
                        {(selectedImage.size / 1024).toFixed(1)} KB
                      </p>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-1 text-xs font-medium text-secondary hover:underline"
                      >
                        Change photo
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      aria-label="Remove image"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-neutral-300 transition hover:bg-destructive/20 hover:text-destructive"
                    >
                      <XIcon className="size-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        fileInputRef.current?.click()
                      }
                    }}
                    onDragOver={(event) => {
                      event.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-3 py-4 text-center transition ${
                      isDragging
                        ? "border-secondary bg-secondary/20"
                        : "border-white/15 bg-white/5 hover:border-secondary hover:bg-white/10"
                    }`}
                  >
                    <div className="flex size-11 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                      {isDragging ? (
                        <UploadCloudIcon className="size-6" />
                      ) : (
                        <ImagePlusIcon className="size-6" />
                      )}
                    </div>

                    <p className="text-xs text-neutral-300 sm:text-sm">
                      <span className="font-medium text-secondary">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </p>

                    <p className="text-xs text-neutral-500">
                      PNG, JPG or WEBP (Maximum 2MB)
                    </p>
                  </div>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm text-neutral-300">
                  Password
                </Label>

                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    pattern={passwordPattern}
                    title="Min 6 characters with 1 uppercase, 1 lowercase, 1 number and 1 special character."
                    placeholder="Create a password"
                    className="h-10 w-full pr-10 text-sm text-white"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-500 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="size-4" />
                    ) : (
                      <EyeIcon className="size-4" />
                    )}
                  </button>
                </div>

                <p className="text-xs leading-relaxed text-neutral-500">
                  Min 6 characters, 1 uppercase, 1 lowercase, 1 number, 1
                  special character.
                </p>
              </div>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="h-11 w-full text-sm">
                Create Account
              </Button>
            </form>

            {/* Sign In Link */}
            <p className="mt-6 text-center text-xs text-neutral-400 sm:text-sm">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-medium text-secondary hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
