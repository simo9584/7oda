"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink } from "lucide-react"

interface PdfPreviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  fileUrl: string
  fileName: string
}

export function PdfPreviewDialog({ open, onOpenChange, fileUrl, fileName }: PdfPreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{fileName}</DialogTitle>
        </DialogHeader>

        <div className="relative h-[70vh] w-full rounded-lg bg-muted/30">
          <iframe src={`${fileUrl}#toolbar=0`} className="h-full w-full rounded-lg" title={fileName} />
        </div>

        <div className="flex gap-2">
          <Button onClick={() => window.open(fileUrl, "_blank")} className="flex-1 gap-2">
            <ExternalLink className="h-4 w-4" />
            فتح في نافذة جديدة
          </Button>
          <Button onClick={() => window.open(fileUrl, "_blank")} variant="outline" className="flex-1 gap-2">
            <Download className="h-4 w-4" />
            تحميل الملف
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
