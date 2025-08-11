import { useEffect, useId } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  label?: string;
  value?: string;
  onChange: (dataUrl?: string) => void;
}

export default function HeaderImageUploader({ label = "Header image", value, onChange }: Props) {
  const inputId = useId();

  useEffect(() => {
    // nothing
  }, []);

  const handleFile = async (file: File) => {
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <label htmlFor={inputId} className="text-sm text-muted-foreground">
          {label}
        </label>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <Button variant="secondary" onClick={() => document.getElementById(inputId)?.click()}>
          Upload
        </Button>
        {value && (
          <Button variant="ghost" onClick={() => onChange(undefined)}>
            Remove
          </Button>
        )}
      </div>
      {value && (
        <img
          src={value}
          alt="Form header"
          loading="lazy"
          className="w-full h-48 object-cover rounded-md border"
        />
      )}
    </div>
  );
}
