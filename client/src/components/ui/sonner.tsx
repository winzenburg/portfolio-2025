import { useTheme } from "@/contexts/ThemeContext";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme();

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--ds-color-bg-elevated)",
          "--normal-text": "var(--ds-color-fg)",
          "--normal-border": "var(--ds-color-border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
