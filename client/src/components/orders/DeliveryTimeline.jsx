import { cn } from '@/utils/cn'

const STATUS_LABELS = {
  pending: 'Order placed',
  processing: 'Preparing',
  shipped: 'In transit',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export function DeliveryTimeline({ timeline = [], currentStatus }) {
  const events =
    timeline.length > 0
      ? timeline
      : [{ status: currentStatus, message: STATUS_LABELS[currentStatus] }]

  return (
    <ol className="relative space-y-0">
      {events.map((event, i) => {
        const isLast = i === events.length - 1
        const isActive = event.status === currentStatus

        return (
          <li key={i} className="relative flex gap-6 pb-10 last:pb-0">
            {!isLast && (
              <span
                className="absolute left-[5px] top-3 h-full w-px bg-border"
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                'relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-background',
                isActive ? 'bg-accent' : 'bg-muted-soft'
              )}
            />
            <div>
              <p
                className={cn(
                  'text-[10px] uppercase tracking-[0.3em]',
                  isActive ? 'text-accent' : 'text-muted-foreground'
                )}
              >
                {STATUS_LABELS[event.status] || event.status}
              </p>
              <p className="mt-1 text-sm text-muted">{event.message}</p>
              {event.timestamp && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(event.timestamp).toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
