"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { ImageUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import UpdateProfileAction from "@/action/update-profile.action";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

export default function EditProfileForm() {
  const [isPending, setIsPending] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const router = useRouter();
  const { setSession } = useAuth();

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|png|webp)$/)) {
      toast.error("Choose a JPG, PNG, or WebP image");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be 5 MB or smaller");
      event.target.value = "";
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const nextPreviewUrl = URL.createObjectURL(file);
    previewUrlRef.current = nextPreviewUrl;
    setSelectedFile(file);
    setPreviewUrl(nextPreviewUrl);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    try {
      const formData = new FormData(e.currentTarget);

      let image = "";

      if (selectedFile) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", selectedFile);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: uploadFormData,
        });
        const uploadResponse = (await response.json()) as {
          error?: string;
          url?: string;
        };

        if (!response.ok || !uploadResponse.url) {
          toast.error(uploadResponse.error ?? "Image upload failed");
          return;
        }

        image = uploadResponse.url;
      }

      const name = String(formData.get("name"));
      const phone = String(formData.get("phone"));
      const designation = String(formData.get("designation"));
      const address = String(formData.get("address"));

      const result = await UpdateProfileAction({
        name,
        phone,
        designation,
        address,
        image,
      });

      if (result.error) {
        toast.error(result.error);
        setIsPending(false);
      } else {
        if (result.data) {
          setSession(result.data);
        }
        toast.success("Profile updated successfully.");
        router.refresh();
      }
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Profile information</CardTitle>
        <CardDescription>
          Update your details and refresh your public profile.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter your name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                name="phone"
                placeholder="Phone number"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="designation">Job role</Label>
              <Input
                id="designation"
                name="designation"
                placeholder="Enter your role"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="address">Location</Label>
              <Input
                id="address"
                name="address"
                placeholder="City, country"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="profileImage">Profile image</Label>

              <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  {previewUrl ? (
                    <Avatar className="size-10">
                      <AvatarImage
                        src={previewUrl}
                        alt="Selected profile image preview"
                      />
                    </Avatar>
                  ) : (
                    <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                      <ImageUp className="size-4" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {selectedFile ? selectedFile.name : "Upload a new photo"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      JPG, PNG, or WebP up to 5 MB
                    </p>
                  </div>
                </div>

                <input
                  id="profileImage"
                  name="file"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleImageChange}
                />

                <label
                  htmlFor="profileImage"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "cursor-pointer",
                  )}
                >
                  {selectedFile ? "Change image" : "Choose image"}
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-border pt-5">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
