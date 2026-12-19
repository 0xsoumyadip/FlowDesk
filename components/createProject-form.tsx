"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import CreateProjectAction from "@/action/createProject.action";
import { toast } from "sonner";
import SearchUserAction from "@/action/searchUser.action";
import { ImageUp, Search, UserMinus, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export default function CreateProjectForm() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<User | null>(null);
  const [selectedMembers, setSelectedMembers] = useState<User[]>([]);
  const [leaderId, setLeaderId] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isPending, setIsPending] = useState(false);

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

  function addMember(user: User) {
    setIsPending(true);
    if (selectedMembers.some((member) => member.id === user.id)) return;

    const updatedMembers = [...selectedMembers, user];
    setSelectedMembers(updatedMembers);
    toast.success("Member added successfully.");
    setIsPending(false);
    setSearch("");
    setSearchResults(null);
  }

  function removeMember(id: string) {
    const updatedMembers = selectedMembers.filter((member) => member.id !== id);
    setSelectedMembers(updatedMembers);

    if (leaderId === id) {
      setLeaderId(updatedMembers[0]?.id ?? "");
    }
  }

  async function handleSearch() {
    const { error, result } = await SearchUserAction(search);
    if (error) {
      toast.error(error);
    } else {
      setSearchResults(result ?? null);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);

    const projectName = String(formData.get("projectName"));
    const description = String(formData.get("description"));

    let image: string | undefined;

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
        setIsPending(false);
        return;
      }

      image = uploadResponse.url;
    }

    const data = {
      projectName,
      description,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      leaderId,
      memberIds: selectedMembers.map((user) => user.id),
      image,
    };

    const { error } = await CreateProjectAction(data);

    if (error) {
      toast.error(error);
      setIsPending(false);
    } else {
      setIsPending(false);
      toast.success("New project created successfully.");
    }
  }

  return (
    <Card className="mx-auto w-full max-w-4xl">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1.5">
            <Label htmlFor="profileImage">Project image</Label>

            <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                {previewUrl ? (
                  <Avatar className="size-11 rounded-lg">
                    <AvatarImage
                      src={previewUrl}
                      alt="Selected project image preview"
                    />
                  </Avatar>
                ) : (
                  <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                    <ImageUp className="size-4" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {selectedFile ? selectedFile.name : "Upload an image"}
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
                  "inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-3 text-[0.8125rem] font-medium text-foreground transition-colors hover:bg-muted",
                )}
              >
                {selectedFile ? "Change image" : "Choose image"}
              </label>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Project name</Label>
              <Input
                id="name"
                name="projectName"
                placeholder="Enter project name"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Write a short project description..."
                className="min-h-10 resize-none"
                rows={1}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Start date</Label>
              <Input
                type="date"
                name="startDate"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>End date</Label>
              <Input
                type="date"
                name="endDate"
                value={endDate}
                min={startDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="member-search">Team members</Label>

            <div className="flex gap-2">
              <Input
                id="member-search"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <Button type="button" variant="outline" onClick={handleSearch}>
                <Search className="size-4" />
                Search
              </Button>
            </div>

            {searchResults && (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/20 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarImage src={searchResults.image ?? ""} />
                    <AvatarFallback>
                      {searchResults.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {searchResults.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {searchResults.email}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  onClick={() => addMember(searchResults)}
                  disabled={selectedMembers.some(
                    (member) => member.id === searchResults.id,
                  )}
                >
                  <UserPlus className="size-3.5" />
                  {selectedMembers.some(
                    (member) => member.id === searchResults.id,
                  )
                    ? "Added"
                    : "Add"}
                </Button>
              </div>
            )}

            <div className="rounded-lg border border-border">
              <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Selected members ({selectedMembers.length})
                </p>
              </div>

              <div className="max-h-60 space-y-1 overflow-y-auto p-2">
                {selectedMembers.length === 0 ? (
                  <p className="px-1.5 py-4 text-center text-sm text-muted-foreground">
                    No members selected yet.
                  </p>
                ) : (
                  selectedMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-3 rounded-md px-1.5 py-2 hover:bg-muted/50"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar className="size-8">
                          <AvatarImage src={member.image ?? ""} />
                          <AvatarFallback className="text-xs">
                            {member.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {member.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {member.email}
                          </p>
                        </div>
                      </div>

                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        aria-label={`Remove ${member.name}`}
                        onClick={() => removeMember(member.id)}
                      >
                        <UserMinus className="size-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Team leader</Label>

            <Select
              value={leaderId}
              onValueChange={(value) => setLeaderId(value ?? "")}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select team leader" />
              </SelectTrigger>

              <SelectContent>
                {selectedMembers.map((member) => (
                  <SelectItem key={member.id} value={member.id}>
                    {member.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isPending}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving..." : "Create project"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
