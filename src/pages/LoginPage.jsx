import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, UserCheck } from 'lucide-react';
import { Button, Card, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ROLES = [
  { id: 'mahasiswa', label: 'Mahasiswa' },
  { id: 'dosen', label: 'Dosen' },
  { id: 'staf', label: 'Staf Kampus' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [identifier, setIdentifier] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('mahasiswa');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || identifier.trim().length < 4) {
      setError('Masukkan Email kampus atau NIM minimal 4 karakter.');
      return;
    }
    setError('');
    const user = login({ identifier, name, role });
    showToast(`Selamat datang, ${user.name}!`);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto py-4">
      <Card className="p-6 space-y-5">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-primary-soft text-primary-hover flex items-center justify-center mx-auto">
            <GraduationCap className="w-7 h-7" strokeWidth={1.75} />
          </div>
          <h1 className="text-2xl font-extrabold text-ink">Masuk ke KantinKu</h1>
          <p className="text-sm text-ink-muted">
            Gunakan NIM atau Email kampus untuk memesan lebih cepat.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Kampus atau NIM"
            placeholder="Contoh: 2024101045 atau nama@umc.ac.id"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (error) setError('');
            }}
            error={error}
            leftIcon={<Mail className="w-4 h-4" strokeWidth={1.75} />}
          />

          <Input
            label="Nama Panggilan (opsional)"
            placeholder="Contoh: Ridho"
            value={name}
            onChange={(e) => setName(e.target.value)}
            leftIcon={<UserCheck className="w-4 h-4" strokeWidth={1.75} />}
          />

          <div>
            <p className="text-sm font-semibold text-ink mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-primary" strokeWidth={1.75} />
              Status Civitas
            </p>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`min-h-[44px] px-2 rounded-chip text-xs font-bold border transition-colors ${
                    role === r.id
                      ? 'bg-primary-soft text-primary-hover border-primary/40'
                      : 'bg-surface text-ink border-subtle hover:bg-canvas'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" fullWidth size="lg">
            Masuk / Daftar Sekarang
          </Button>
        </form>
      </Card>
    </div>
  );
}
