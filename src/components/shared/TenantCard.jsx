import React from 'react';
import { Clock, Star } from 'lucide-react';
import { Badge, Card } from '../ui';
import { MenuImageSlot } from './MenuImageSlot';

/**
 * Kartu tenant kantin: slot logo/foto, nama, badge Buka/Tutup (#2E9E5B / #B8ADA3),
 * estimasi waktu penyajian, dan rating.
 */
export function TenantCard({ tenant, onClick }) {
  return (
    <Card
      interactive
      onClick={onClick}
      className="flex flex-col justify-between gap-3"
    >
      <div className="flex items-start gap-3">
        <MenuImageSlot
          imageUrl={tenant.imageUrl}
          alt={tenant.name}
          tenantId={tenant.id}
          ratio="square"
          className="w-16 h-16"
          iconSize="w-7 h-7"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold text-base text-ink leading-snug">
              {tenant.name}
            </h3>
            <Badge tone={tenant.isOpen ? 'open' : 'closed'}>
              {tenant.isOpen ? 'Buka' : 'Tutup'}
            </Badge>
          </div>
          <p className="text-xs text-ink-muted line-clamp-2 mt-1 leading-relaxed">
            {tenant.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2.5 border-t border-subtle text-xs font-semibold text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} />
          Sekitar {tenant.estimatedMinutes} menit
        </span>
        <span className="inline-flex items-center gap-1 text-ink font-bold">
          <Star
            className="w-3.5 h-3.5 text-primary fill-primary"
            strokeWidth={1.75}
          />
          {tenant.rating}
        </span>
      </div>
    </Card>
  );
}
