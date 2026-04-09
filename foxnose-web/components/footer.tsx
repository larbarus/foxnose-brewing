import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer id="footer" className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/FOXcoast.jpg"
          alt="Foxnose coast"
          className="w-full rounded-xl object-cover mb-8"
          style={{ maxHeight: '320px' }}
        />
        <Separator className="mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>Foxnose Brewing Co. · Cream Island, Sweden</span>
          <span>© 2025 Foxnose Brewing. All rights reserved.</span>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-4 tracking-widest uppercase">
          foxnosebrewing.com
        </p>
      </div>
    </footer>
  )
}
