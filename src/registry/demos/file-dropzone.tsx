import { FileDropzone } from "@/registry/ui/file-dropzone";

export default function FileDropzoneDemo() {
  return (
    <div className="w-full max-w-sm">
      <FileDropzone maxFiles={3} />
    </div>
  );
}
