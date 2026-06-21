'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  MapPin,
  Package,
  Truck,
  Home,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Plus,
  Minus,
  Maximize,
  Cloud,
  Droplets,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react';

// Dummy data for distributions
const aidDistributionData = [
  { name: 'Sembako', ton: 11.2 },
  { name: 'Air Bersih', ton: 6.4 },
  { name: 'Obat-obatan', ton: 3.1 },
  { name: 'Selimut', ton: 2.3 },
  { name: 'Hygiene Kit', ton: 1.6 },
];

const shippingStatusData = [
  { name: 'Terkirim', value: 56.2, fill: '#10b981' },
  { name: 'Dalam Proses', value: 27.6, fill: '#3b82f6' },
  { name: 'Belum Dikirim', value: 16.2, fill: '#f97316' },
];

const recentActivityData = [
  {
    id: 'DP-001',
    time: '23 Mei 2025, 10:30',
    location: 'Kel. Benu-Benua, Kec. Kendari Barat',
    aidType: 'Sembako',
    vehicle: 'Kendaraan A / Rute 1',
    amount: '1.20 ton',
    status: 'Terkirim',
  },
  {
    id: 'DP-002',
    time: '23 Mei 2025, 09:45',
    location: 'Kel. GOR Bahteramas, Kec. Mandonga',
    aidType: 'Air Bersih',
    vehicle: 'Kendaraan B / Rute 2',
    amount: '0.80 ton',
    status: 'Terkirim',
  },
  {
    id: 'DP-003',
    time: '23 Mei 2025, 09:20',
    location: 'Kel. Anduonuhu, Kec. Poasia',
    aidType: 'Sembako',
    vehicle: 'Kendaraan A / Rute 1',
    amount: '1.00 ton',
    status: 'Dalam Proses',
  },
  {
    id: 'DP-004',
    time: '23 Mei 2025, 08:55',
    location: 'Kel. Puuwatu, Kec. Kec. Puuwatu',
    aidType: 'Obat-obatan',
    vehicle: 'Kendaraan D / Rute 4',
    amount: '0.60 ton',
    status: 'Belum Dikirim',
  },
  {
    id: 'DP-005',
    time: '23 Mei 2025, 08:15',
    location: 'Kel. Wua-Wua, Kec. Kendari Barat',
    aidType: 'Selimut',
    vehicle: 'Rute 3',
    amount: '0.50 ton',
    status: 'Belum Dikirim',
  },
];

// Metrics card component
function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  trend?: 'up' | 'down';
  color: string;
}) {
  return (
    <Card className="bg-white border-gray-200 hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="p-2 rounded-lg"
                style={{ backgroundColor: `${color}20` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <p className="text-sm text-gray-600">{title}</p>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </div>
          {trend && (
            <div className="flex items-center gap-1">
              {trend === 'up' ? (
                <>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-500">↑</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-4 h-4 text-red-500" />
                  <span className="text-xs text-red-500">↓</span>
                </>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const statusStyles = {
    'Terkirim': 'bg-green-100 text-green-700',
    'Dalam Proses': 'bg-blue-100 text-blue-700',
    'Belum Dikirim': 'bg-orange-100 text-orange-700',
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status as keyof typeof statusStyles] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <MetricCard
            title="Total Posko"
            value="18"
            subtitle="2 posko baru hari ini"
            icon={Home}
            trend="up"
            color="#8b5cf6"
          />
          <MetricCard
            title="Total Titik Permintaan"
            value="276"
            subtitle="18 titik baru hari ini"
            icon={MapPin}
            trend="up"
            color="#f97316"
          />
          <MetricCard
            title="Total Kendaraan Tersedia"
            value="24"
            subtitle="3.2 ton tersalurkan (13.0%)"
            icon={Truck}
            trend="up"
            color="#10b981"
          />
          <MetricCard
            title="Total Kebutuhan Logistik"
            value="24.6"
            subtitle="Ton"
            icon={Package}
            trend="down"
            color="#3b82f6"
          />
          <MetricCard
            title="Rute Aktif"
            value="4"
            subtitle="1 rute dijalankan"
            icon={AlertTriangle}
            trend="up"
            color="#f59e0b"
          />
          <MetricCard
            title="Area Terdampak"
            value="7"
            subtitle="1 kecamatan memburuk"
            icon={AlertCircle}
            trend="down"
            color="#ef4444"
          />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Distribution Map */}
          <div className="lg:col-span-1">
            <Card className="bg-white border-gray-200 h-full">
              <CardHeader>
                <CardTitle className="text-sm">Ringkasan Distribusi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-gradient-to-b from-gray-100 to-gray-50 rounded-lg border border-gray-200 h-64 flex items-center justify-center mb-4 overflow-hidden">
                  {/* Map placeholder with markers */}
                  <div className="relative w-full h-full">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-gray-50" />
                    <div className="absolute top-4 left-4 right-4 bg-white rounded-lg p-3 shadow-sm border border-gray-200 z-10 text-xs">
                      <p className="font-semibold text-gray-700 mb-2">Legenda</p>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                          <span className="text-gray-600">Gudang / Depot</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full" />
                          <span className="text-gray-600">Posko Pengungsian</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <span className="text-gray-600">Titik Permintaan</span>
                        </div>
                      </div>
                    </div>
                    {/* Map markers */}
                    <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-green-500 rounded-full shadow-md" />
                    <div className="absolute top-2/5 left-1/3 w-3 h-3 bg-purple-500 rounded-full shadow-md" />
                    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-red-500 rounded-full shadow-md" />
                    <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-red-500 rounded-full shadow-md" />
                    {/* Controls */}
                    <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
                      <button className="bg-white p-2 rounded-lg shadow-md border border-gray-200 hover:bg-gray-50">
                        <Plus className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="bg-white p-2 rounded-lg shadow-md border border-gray-200 hover:bg-gray-50">
                        <Minus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-blue-50 text-blue-600 hover:bg-blue-100 py-2 rounded-lg text-sm font-medium transition-colors">
                  Lihat Peta Lengkap
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Operational Status */}
          <div className="lg:col-span-1">
            <Card className="bg-white border-gray-200 h-full">
              <CardHeader>
                <CardTitle className="text-sm">Status Operasional</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-medium text-gray-700">
                      Terkirim
                    </p>
                    <span className="text-xs text-gray-500">56.2% • 13.8 ton</span>
                  </div>
                  <Progress value={56.2} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-medium text-gray-700">
                      Dalam Proses
                    </p>
                    <span className="text-xs text-gray-500">27.6% • 6.8 ton</span>
                  </div>
                  <Progress value={27.6} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-medium text-gray-700">
                      Belum Dikirim
                    </p>
                    <span className="text-xs text-gray-500">16.2% • 4.0 ton</span>
                  </div>
                  <Progress value={16.2} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-medium text-gray-700">
                      Prioritas Tinggi
                    </p>
                    <span className="text-xs text-gray-500">16.2% • 4.0 ton</span>
                  </div>
                  <Progress value={16.2} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notifications */}
          <div className="lg:col-span-1">
            <Card className="bg-white border-gray-200 h-full">
              <CardHeader>
                <CardTitle className="text-sm">Notifikasi & Prioritas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-red-900">
                      Daerah Prioritas Tinggi
                    </p>
                    <p className="text-xs text-red-700">
                      Kel. Wua-Wua memerlukan penanganan kebutan.
                    </p>
                    <p className="text-xs text-red-600 mt-1">10:24 WIB</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-orange-900">
                      Posko Hampir Penuh
                    </p>
                    <p className="text-xs text-orange-700">
                      Posko Kec. Mandonga kapasitas 90%.
                    </p>
                    <p className="text-xs text-orange-600 mt-1">09:45 WIB</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <Truck className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-blue-900">
                      Kendaraan Siap
                    </p>
                    <p className="text-xs text-blue-700">
                      2 kendaraan siap dijalankan.
                    </p>
                    <p className="text-xs text-blue-600 mt-1">09:15 WIB</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Charts and summary row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Aid Distribution Chart */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-sm">Distribusi Bantuan per Jenis</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={aidDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} label={{ value: 'Ton', angle: -90, position: 'insideLeft' }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                  <Bar dataKey="ton" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Shipping Status */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-sm">Status Pengiriman</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={shippingStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {shippingStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="w-full mt-4 space-y-1">
                {shippingStatusData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="text-gray-700">{item.name}</span>
                    </div>
                    <span className="font-medium text-gray-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weather & Summary */}
          <Card className="bg-white border-gray-200">
            <CardHeader>
              <CardTitle className="text-sm">Cuaca & Ringkasan Harian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-blue-600">Kendari</span>
                  <Cloud className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-blue-900">28°C</p>
                <p className="text-xs text-blue-600">Hujan Ringan</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-gray-700">Total Tersalurkan</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-900">3.2 ton</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-700">Perjalanan Selesai</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-900">4 rute</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-purple-600" />
                    <span className="text-xs text-gray-700">Penerima Manfaat</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-900">2,150 jiwa</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity Table */}
        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-sm">Aktivitas Distribusi Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow className="border-gray-200">
                    <TableHead className="text-xs font-semibold text-gray-700">
                      Waktu
                    </TableHead>
                    <TableHead className="text-xs font-semibold text-gray-700">
                      Lokasi
                    </TableHead>
                    <TableHead className="text-xs font-semibold text-gray-700">
                      Jenis Bantuan
                    </TableHead>
                    <TableHead className="text-xs font-semibold text-gray-700">
                      Kendaraan/Rute
                    </TableHead>
                    <TableHead className="text-xs font-semibold text-gray-700">
                      Jumlah
                    </TableHead>
                    <TableHead className="text-xs font-semibold text-gray-700">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentActivityData.map((activity) => (
                    <TableRow key={activity.id} className="border-gray-200 hover:bg-gray-50">
                      <TableCell className="text-xs text-gray-600">
                        {activity.time}
                      </TableCell>
                      <TableCell className="text-xs text-gray-700">
                        {activity.location}
                      </TableCell>
                      <TableCell className="text-xs font-medium text-gray-900">
                        {activity.aidType}
                      </TableCell>
                      <TableCell className="text-xs text-gray-600">
                        {activity.vehicle}
                      </TableCell>
                      <TableCell className="text-xs font-medium text-gray-900">
                        {activity.amount}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={activity.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex items-center justify-between mt-4 text-xs text-gray-600">
              <span>Menampilkan 1–5 dari 26 data</span>
              <div className="flex gap-2">
                <button className="px-2 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                  ←
                </button>
                <button className="px-3 py-1 rounded bg-blue-600 text-white text-xs">
                  1
                </button>
                <button className="px-2 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                  →
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
