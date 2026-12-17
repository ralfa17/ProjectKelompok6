import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, LogOut, User } from 'lucide-react';
import { Badge, Button, Card, EmptyState } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  if (!user) {
    return (
      <div className="py-6">
        <EmptyState
          icon={User}
          title="Kamu belum masuk"
          description="Masuk dengan Email kampus atau NIM agar nama dan riwayat pesananmu tersimpan rapi."
          actionLabel="Masuk / Daftar"
          onAction={() => navigate('/login')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <h1 className="text-2xl font-extrabold text-ink">Profil Civitas</h1>

      <Card className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary-soft text-primary-hover flex items-center justify-center shrink-0">
          <User className="w-7 h-7" strokeWidth={1.75} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-extrabold text-ink truncate">
            {user.name}
          </h2>
          <p className="text-sm text-ink-muted truncate">{user.identifier}</p>
          <div className="mt-1.5">
            <Badge tone="primary" className="capitalize">
              {user.role}
            </Badge>
          </div>
        </div>
      </Card>

      <Card className="space-y-2.5">
        <Button
          variant="outline"
          fullWidth
          onClick={() => navigate('/pesanan')}
        >
          <ClipboardList className="w-4 h-4" strokeWidth={1.75} />
          Lihat Status & Riwayat Pesanan
        </Button>

        <Button
          variant="secondary"
          fullWidth
          className="text-primary-hover"
          onClick={() => {
            logout();
            showToast('Kamu sudah keluar dari akun', 'info');
          }}
        >
          <LogOut className="w-4 h-4" strokeWidth={1.75} />
          Keluar Akun
        </Button>
      </Card>
    </div>
  );
}
