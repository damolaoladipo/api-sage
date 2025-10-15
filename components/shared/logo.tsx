"use client";

import { clsx } from "clsx";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

export interface ILogo extends React.HTMLAttributes<HTMLDivElement> {
  large?: boolean;
}

const LogoContainer = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) => {
  return <div className={clsx(className, "h-48 w-48 pr-10")} {...props} />;
};

const Logo = ({ large, className, ...rest }: ILogo) => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const imageSrc =
    resolvedTheme === "dark"
      ? "/blocks/pa-logo-dark.svg"
      : "/blocks/pa-logo.svg";

  return (
    <div className={clsx(className, "pointer-events-auto")} {...rest}>
      <Image
        src={imageSrc}
        alt="paulafolabi"
        className={clsx("w-36", large && "w-36")}
        width={144}
        height={144}
        priority
      />
    </div>
  );
};

export { Logo, LogoContainer };
