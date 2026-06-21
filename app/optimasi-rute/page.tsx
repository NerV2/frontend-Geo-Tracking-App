'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertCircle,
  CheckCircle,
  Package,
  Truck,
  Clock,
  MapPin,
  Plus,
  Minus,
  Download,
  Filter,
  Search,
  TrendingUp,
} from 'lucide-react';

// Dummy data for scenarios
const scenarioResults = [
  {
    id: 1,
    name: 'Savings Algorithm (Clarke-Wright)',
    badge: 'Terbaik',
    totalDistance: 61.2,
    processTime: 38.6,
    efficiency: 81.4,
  },
  {
    id: 2,
    name: 'Nearest Neighbor',
    badge: null,
    totalDistance: 67.8,
    processTime: 22.1,
    efficiency: 73.9,
  },
  {
    id: 3,
    name: 'Clarke-Wright (Basic)',
    badge: null,
    totalDistance: 64.9,
    processTime: 31.7,
    efficiency: 77.6,
  },
];

const routeResults = [
  {
    id: 'Route 1',
    vehicle: 'Kendaraan A',
    points: 7,
    load: 5.6,
    distance: 14.2,
    utilization: 84,
  },
  {
    id: 'Route 2',
    vehicle: 'Kendaraan B',
    points: 7,
    load: 5.1,
    distance: 16.7,
    utilization: 77,
  },
  {
    id: 'Route 3',
    vehicle: 'Kendaraan C',
    points: 4,
    load: 4.8,
    distance: 15.3,
    utilization: 73,
  },
  {
    id: 'Route 4',
    vehicle: 'Kendaraan D',
    points: 7,
    load: 5.3,
    distance: 15.0,
    utilization: 81,
  },
];

const detailRouteData = [
  {
    route: 'Route 1',
    vehicle: 'Kendaraan A',
    sequence: 'Gudang → 1 → 2 → 3 → 4 → 5 → 6 → 7 → Gudang',
    load: 5.6,
    time: '1 jam 12 menit',
    distance: 14.2,
    status: 'Selesai',
  },
  {
    route: 'Route 2',
    vehicle: 'Kendaraan B',
    sequence: 'Gudang → 1 → 2 → 3 → 4 → 5 → 6 → 7 → Gudang',
    load: 5.1,
    time: '1 jam 18 menit',
    distance: 16.7,
    status: 'Selesai',
  },
  {
    route: 'Route 3',
    vehicle: 'Kendaraan C',
    sequence: 'Gudang → 1 → 2 → 3 → 4 → Gudang',
    load: 4.8,
    time: '1 jam 04 menit',
    distance: 15.3,
    status: 'Selesai',
  },
  {
    route: 'Route 4',
    vehicle: 'Kendaraan D',
    sequence: 'Gudang → 1 → 2 → 3 → 4 → 5 → 6 → 7 → Gudang',
    load: 5.3,
    time: '1 jam 04 menit',
    distance: 15.0,
    status: 'Selesai',
  },
];

function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  description,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  unit?: string;
  description?: string;
  color: string;
}) {
  return (
    <Card className="bg-white border-gray-200">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-600 mb-1">{label}</p>
            <div className="flex items-baseline gap-1">
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              {unit && <p className="text-sm text-gray-600">{unit}</p>}
            </div>
            {description && (
              <p className="text-xs text-gray-500 mt-1">{description}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function OptasiRutePage() {
  const [depot, setDepot] = useState('gudang-utama');
  const [algorithm, setAlgorithm] = useState('savings');
  const [capacity, setCapacity] = useState([1, 10]);
  const [vehicles, setVehicles] = useState(4);
  const [computeTime, setComputeTime] = useState(120);
  const [priority, setPriority] = useState('priority-first');
  const [selectedAid, setSelectedAid] = useState({
    sembako: true,
    airBersih: true,
    obatObatan: true,
    selimut: false,
    hygieneKit: true,
  });
  const [roadAccess, setRoadAccess] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoutes = detailRouteData.filter(
    (item) =>
      item.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.vehicle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
          <MetricCard
            icon={MapPin}
            label="Total Titik Permintaan"
            value="27"
            unit="Titik"
            description="18 prioritas tinggi"
            color="#8b5cf6"
          />
          <MetricCard
            icon={Truck}
            label="Kendaraan Tersedia"
            value="4"
            unit="Unit"
            description="Siap operasional"
            color="#10b981"
          />
          <MetricCard
            icon={Package}
            label="Total Kapasitas"
            value="24.6"
            unit="ton"
            description="6.1 ton rata-rata per kendaraan"
            color="#3b82f6"
          />
          <MetricCard
            icon={MapPin}
            label="Estimasi Total Jarak"
            value="61.2"
            unit="km"
            description="Rata-rata 15.3 km per rute"
            color="#f59e0b"
          />
          <MetricCard
            icon={Clock}
            label="Estimasi Waktu Distribusi"
            value="4"
            unit="jam 18 menit"
            description="Total waktu operasional"
            color="#ef4444"
          />
          <MetricCard
            icon={TrendingUp}
            label="Optimasi Terakhir"
            value="23 Mei"
            unit="2025"
            description="10:30 WIB"
            color="#06b6d4"
          />
        </div>

        <div className="flex gap-6">
          {/* Left Sidebar - Parameter Optimization */}
          <div className="w-72 flex-shrink-0">
            <Card className="bg-white border-gray-200 sticky top-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Parameter Optimasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Gudang / Depot */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Gudang / Depot Awal
                  </label>
                  <Select value={depot} onValueChange={setDepot}>
                    <SelectTrigger className="w-full text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gudang-utama">
                        Gudang Utama Anduonuhu
                      </SelectItem>
                      <SelectItem value="gudang-cadangan">
                        Gudang Cadangan
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Algoritma CVRP */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Algoritma CVRP
                  </label>
                  <Select value={algorithm} onValueChange={setAlgorithm}>
                    <SelectTrigger className="w-full text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="savings">
                        Savings Algorithm (Clarke-Wright)
                      </SelectItem>
                      <SelectItem value="nearest">Nearest Neighbor</SelectItem>
                      <SelectItem value="clarke">Clarke-Wright (Basic)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Kapasitas Kendaraan */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Kapasitas Kendaraan (ton)
                  </label>
                  <div className="space-y-2">
                    <Slider
                      value={capacity}
                      onValueChange={setCapacity}
                      min={1}
                      max={10}
                      step={0.5}
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>{capacity[0]} ton</span>
                      <span>{capacity[1]} ton</span>
                    </div>
                  </div>
                </div>

                {/* Jumlah Kendaraan */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Jumlah Kendaraan
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setVehicles(Math.max(1, vehicles - 1))}
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      −
                    </button>
                    <Slider
                      value={[vehicles]}
                      onValueChange={(val) => setVehicles(val[0])}
                      min={1}
                      max={10}
                      step={1}
                      className="flex-1"
                    />
                    <button
                      onClick={() => setVehicles(vehicles + 1)}
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                    <span className="text-sm font-medium text-gray-900 w-8 text-center">
                      {vehicles}
                    </span>
                  </div>
                </div>

                {/* Batas Waktu Komputasi */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Batas Waktu Komputasi
                  </label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={computeTime}
                      onChange={(e) => setComputeTime(Number(e.target.value))}
                      className="flex-1 text-sm h-8"
                    />
                    <Select value="detik" onValueChange={() => {}}>
                      <SelectTrigger className="w-20 text-sm h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="detik">Detik</SelectItem>
                        <SelectItem value="menit">Menit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Prioritas Distribusi */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Prioritas Distribusi
                  </label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger className="w-full text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="priority-first">
                        Prioritas Tinggi Dahulu
                      </SelectItem>
                      <SelectItem value="distance">Jarak Terdekat</SelectItem>
                      <SelectItem value="balanced">Seimbang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Jenis Bantuan */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Jenis Bantuan
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedAid.sembako}
                        onCheckedChange={(checked) =>
                          setSelectedAid({
                            ...selectedAid,
                            sembako: checked as boolean,
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Sembako</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedAid.airBersih}
                        onCheckedChange={(checked) =>
                          setSelectedAid({
                            ...selectedAid,
                            airBersih: checked as boolean,
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Air Bersih</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedAid.obatObatan}
                        onCheckedChange={(checked) =>
                          setSelectedAid({
                            ...selectedAid,
                            obatObatan: checked as boolean,
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Obat-obatan</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedAid.selimut}
                        onCheckedChange={(checked) =>
                          setSelectedAid({
                            ...selectedAid,
                            selimut: checked as boolean,
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Selimut</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedAid.hygieneKit}
                        onCheckedChange={(checked) =>
                          setSelectedAid({
                            ...selectedAid,
                            hygieneKit: checked as boolean,
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Hygiene Kit</span>
                    </label>
                  </div>
                </div>

                {/* Road Access */}
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={roadAccess}
                      onCheckedChange={(checked) =>
                        setRoadAccess(checked as boolean)
                      }
                    />
                    <span className="text-sm text-gray-700">
                      Pertinggian Pembatas Jalan A (Akses Terbatas)
                    </span>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    ▶ Simulasikan Rute
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    ↻ Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Map and Results */}
            <div className="flex gap-6">
              {/* Map Area */}
              <div className="flex-1">
                <Card className="bg-white border-gray-200 h-96 relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-gray-50 rounded-lg overflow-hidden">
                    {/* Map legend */}
                    <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-md border border-gray-200 z-20 w-48 text-xs">
                      <p className="font-semibold text-gray-700 mb-2">Legenda</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                          <span className="text-gray-600">Gudang / Depot</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full" />
                          <span className="text-gray-600">Posko / Shelter</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <span className="text-gray-600">Titik Permintaan</span>
                        </div>
                        <div className="border-t border-gray-200 pt-2 mt-2">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-1 bg-green-600" />
                            <span className="text-gray-600">Route 1</span>
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-1 bg-blue-600" />
                            <span className="text-gray-600">Route 2</span>
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-1 bg-orange-500" />
                            <span className="text-gray-600">Route 3</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-1 bg-purple-600" />
                            <span className="text-gray-600">Route 4</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Map controls */}
                    <div className="absolute bottom-4 left-4 flex flex-col gap-2 z-20">
                      <button className="bg-white p-2 rounded-lg shadow-md border border-gray-200 hover:bg-gray-50">
                        <Plus className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="bg-white p-2 rounded-lg shadow-md border border-gray-200 hover:bg-gray-50">
                        <Minus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>

                    {/* Map markers */}
                    <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-green-500 rounded-full shadow-md" />
                    <div className="absolute top-2/5 left-1/3 w-3 h-3 bg-purple-500 rounded-full shadow-md" />
                    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-red-500 rounded-full shadow-md" />
                  </div>
                </Card>
              </div>

              {/* Right Summary */}
              <div className="w-72 flex-shrink-0 space-y-3">
                <Card className="bg-white border-gray-200">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">Hasil Optimasi</CardTitle>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Total Jarak</p>
                      <p className="text-2xl font-bold text-gray-900">61.2 km</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Total Biaya Distribusi</p>
                      <p className="text-2xl font-bold text-gray-900">
                        Rp 1.245.600
                      </p>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <p className="text-xs text-gray-600">Utilisasi Kendaraan</p>
                        <span className="text-xs font-medium text-green-600">
                          81.4%
                        </span>
                      </div>
                      <Progress value={81.4} className="h-2" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Waktu Tempuh</p>
                      <p className="text-sm font-medium text-gray-900">
                        4 jam 18 menit
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Status Optimasi</p>
                      <p className="text-sm font-medium text-green-600">
                        Berhasil
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Waktu Komputasi</p>
                      <p className="text-sm font-medium text-gray-900">
                        38.6 detik
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-sm">Route Hasil Optimasi</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {routeResults.map((route) => (
                      <div
                        key={route.id}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs flex items-center justify-center font-semibold">
                              {route.id.split(' ')[1]}
                            </div>
                            <div>
                              <p className="text-xs font-medium text-gray-900">
                                {route.id} - {route.vehicle}
                              </p>
                              <p className="text-xs text-gray-500">
                                {route.points} titik • {route.load} ton •{' '}
                                {route.distance} km
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-gray-900">
                            {route.utilization}%
                          </span>
                        </div>
                        <Progress
                          value={route.utilization}
                          className="h-1.5"
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Scenario Comparison */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <CardTitle className="text-sm">Perbandingan Skenario</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {scenarioResults.map((scenario) => (
                    <div
                      key={scenario.id}
                      className={`p-4 rounded-lg border-2 ${
                        scenario.badge === 'Terbaik'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {scenario.id}. {scenario.name}
                          </p>
                        </div>
                        {scenario.badge && (
                          <span className="px-2 py-1 bg-green-600 text-white text-xs rounded-full font-medium">
                            {scenario.badge}
                          </span>
                        )}
                      </div>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs text-gray-600">Total Jarak</p>
                          <p className="text-lg font-bold text-gray-900">
                            {scenario.totalDistance} km
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Waktu Proses</p>
                          <p className="text-sm font-medium text-gray-900">
                            {scenario.processTime} detik
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Efisiensi</p>
                          <p className="text-sm font-medium text-gray-900">
                            {scenario.efficiency}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detail Route Table */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">
                    Detail Rute Hasil Optimasi
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="relative w-48">
                      <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Cari rute / kendaraan..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8 h-8 text-sm"
                      />
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs gap-1"
                    >
                      <Filter className="w-3 h-3" />
                      Filter
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs gap-1"
                    >
                      <Download className="w-3 h-3" />
                      Ekspor
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-gray-50">
                      <TableRow className="border-gray-200">
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Route
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Kendaraan
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Urutan Titik (Rute)
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Total Beban (ton)
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Estimasi Waktu
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Jarak (km)
                        </TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">
                          Status
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRoutes.map((route) => (
                        <TableRow key={route.route} className="border-gray-200 hover:bg-gray-50">
                          <TableCell className="text-xs font-medium text-gray-900">
                            {route.route}
                          </TableCell>
                          <TableCell className="text-xs text-gray-700">
                            {route.vehicle}
                          </TableCell>
                          <TableCell className="text-xs text-gray-700 max-w-md">
                            {route.sequence}
                          </TableCell>
                          <TableCell className="text-xs font-medium text-gray-900">
                            {route.load}
                          </TableCell>
                          <TableCell className="text-xs text-gray-700">
                            {route.time}
                          </TableCell>
                          <TableCell className="text-xs text-gray-700">
                            {route.distance}
                          </TableCell>
                          <TableCell>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              {route.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="flex items-center justify-between mt-4 text-xs text-gray-600">
                  <span>
                    Menampilkan 1–{filteredRoutes.length} dari {detailRouteData.length}{' '}
                    data
                  </span>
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
      </div>
    </div>
  );
}
