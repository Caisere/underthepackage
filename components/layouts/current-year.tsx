'use cache'

export async function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}