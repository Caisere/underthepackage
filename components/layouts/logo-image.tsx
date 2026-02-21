import Image from "next/image";

export function LogoImage ({width = 40, height = 40}:{width?: number, height?: number}) {
  return (
    <div className="relative">
      <Image src='/logo.svg' alt='logo-image' width={width} height={height} className="" />
    </div>
  )
}