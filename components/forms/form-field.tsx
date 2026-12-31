import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface IFormFieldProps {
    id: string;
    label: string;
    name: string;
    placeholder?: string;
    required: boolean;
    onChange: (
        e:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLTextAreaElement>
    ) => void;
    error?: string[];
    helperText?: string;
    textarea?: boolean;
}

export const FormField = ({
    id,
    label,
    name,
    placeholder,
    required,
    onChange,
    error,
    helperText,
    textarea,
}: IFormFieldProps) => {
  return (
    <div className="space-y-2">
        <Label htmlFor={id}>{label}</Label>
        {textarea ? (
            <Textarea
                id={id}
                name={name}
                placeholder={placeholder}
                required={required}
                onChange={
                    onChange as (e: React.ChangeEvent<HTMLTextAreaElement>) => void
                }
            />
        ) : (
            <Input
                id={id}
                name={name}
                placeholder={placeholder}
                required={required}
                onChange={
                    onChange as (e: React.ChangeEvent<HTMLInputElement>) => void
                }
            />
        )}
        {helperText && (
            <p className="text-xs text-muted-foreground">
                {helperText}
            </p>
        )}
        {Array.isArray(error) && error.length > 0 && (
            <p className="text-sm text-destructive">
                {error.join(", ")}
            </p>
        )}
    </div>
  )
}
