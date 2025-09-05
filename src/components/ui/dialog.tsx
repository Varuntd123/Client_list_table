import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface DialogContextType {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogContext = React.createContext<DialogContextType | null>(null)

interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function Dialog({ open: controlledOpen, onOpenChange: controlledOnOpenChange, children }: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen
  const onOpenChange = controlledOnOpenChange || setInternalOpen

  const contextValue = React.useMemo(() => ({
    open,
    onOpenChange
  }), [open, onOpenChange])

  const dialogContent = React.Children.toArray(children).find(
    child => React.isValidElement(child) && child.type === DialogContent
  )

  return (
    <DialogContext.Provider value={contextValue}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child) && child.type !== DialogContent) {
          return child
        }
        return null
      })}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="fixed inset-0 bg-black/50" 
            onClick={() => onOpenChange(false)}
          />
          <div className="relative z-50 w-full max-w-2xl mx-4">
            {dialogContent}
          </div>
        </div>
      )}
    </DialogContext.Provider>
  )
}

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogContent({ className, children, ...props }: DialogContentProps) {
  return (
    <div
      className={cn(
        "bg-background p-6 shadow-lg rounded-lg border max-h-[85vh] overflow-y-auto",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)}
      {...props}
    />
  )
}

interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <h2
      className={cn("text-lg font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  )
}

interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
}

export function DialogTrigger({ children, asChild, ...props }: DialogTriggerProps) {
  const context = React.useContext(DialogContext)
  
  if (!context) {
    throw new Error('DialogTrigger must be used within a Dialog')
  }

  const handleClick = (e: React.MouseEvent) => {
    context.onOpenChange(true)
    if (props.onClick) {
      props.onClick(e)
    }
  }

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      onClick: handleClick
    })
  }

  return (
    <button {...props} onClick={handleClick}>
      {children}
    </button>
  )
}
