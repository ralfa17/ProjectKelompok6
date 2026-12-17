import React, { Suspense } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Store } from 'lucide-react';
import { TENANT_REGISTRY } from '../features/tenants/registry';
import { CardSkeleton, EmptyState } from '../components/ui';

export default function TenantSlotPage() {
  const { tenantId } = useParams();
  const navigate = useNavigate();
  const entry = TENANT_REGISTRY[tenantId];

  if (!entry) {
    return (
      <EmptyState
        icon={Store}
        title="Halaman tenant belum terdaftar"
        description={`Tenant "${tenantId}" tidak ditemukan di registry.`}
        actionLabel="Kembali ke Beranda"
        onAction={() => navigate('/')}
      />
    );
  }

  const TenantComponent = entry.component;

  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      }
    >
      <TenantComponent />
    </Suspense>
  );
}
