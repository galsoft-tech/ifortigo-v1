import { ClipboardListIcon, PercentIcon, PrinterIcon, ReceiptTextIcon, RouteIcon, StoreIcon, Undo2Icon, UsersIcon } from "lucide-react"

const icons = {
  "route-planning": RouteIcon,
  "order-taking": ClipboardListIcon,
  "invoicing-and-delivery": PrinterIcon,
  "vat-and-tax": ReceiptTextIcon,
  "discount-control": PercentIcon,
  returns: Undo2Icon,
  "sales-channels": StoreIcon,
  "team-and-reports": UsersIcon,
}

export function ModuleIcon({ slug }: { slug: string }) {
  const Icon = icons[slug as keyof typeof icons]
  return <Icon aria-hidden="true" />
}
