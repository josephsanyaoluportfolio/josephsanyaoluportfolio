import { toast } from "sonner";

export const EMAIL = "josephsanyaolu22@gmail.com";
export const MAILTO = `mailto:${EMAIL}`;

/** The link opens the visitor's mail app; the address is also copied in case none is set up. */
export const onEmailClick = () => {
  navigator.clipboard?.writeText(EMAIL).then(
    () => toast(`Opening your email app. ${EMAIL} is also copied.`),
    () => undefined,
  );
};
