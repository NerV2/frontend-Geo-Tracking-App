'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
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
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import {
  Plus,
  Minus,
  Settings,
  MapPin,
  Home,
  Package,
  Truck,
  Search,
} from 'lucide-react';

// Dummy data
const distributionData = [
  {
    id: 'DP-001',
    location: 'Posko Lap. Benu-Benua',
    aidType: 'Sembako',
    demand: '1.20',
    priority: 'Tinggi',
    status: 'Dalam Proses',
    route: 'Route 1',
    eta: '10:30 WIB',
  },
  {
    id: 'DP-002',
    location: 'Posko GOR Bahteramas',
    aidType: 'Air Bersih',
    demand: '0.80',
    priority: 'Sedang',
    status: 'Terkirim',
    route: 'Route 2',
    eta: '09:45 WIB',
  },
  {
    id: 'DP-003',
    location: 'Posko Kel. Anduonuhu',
    aidType: 'Sembako',
    demand: '1.00',
    priority: 'Tinggi',
    status: 'Terkirim',
    route: 'Route 2',
    eta: '09:20 WIB',
  },
  {
    id: 'DP-004',
    location: 'Posko Kel. Puuwatu',
    aidType: 'Obat-obatan',
    demand: '0.60',
    priority: 'Tinggi',
    status: 'Dalam Proses',
    route: 'Route 4',
    eta: '11:15 WIB',
  },
  {
    id: 'DP-005',
    location: 'Posko Kel. Wua-Wua',
    aidType: 'Selimut',
    demand: '0.50',
    priority: 'Sedang',
    status: 'Belum Dikirim',
    route: '-',
    eta: '-',
  },
];

const statusDistributionData = [
  { name: 'Terkirim', value: 56.2, fill: '#10b981' },
  { name: 'Dalam Proses', value: 27.6, fill: '#3b82f6' },
  { name: 'Belum Dikirim', value: 16.2, fill: '#f97316' },
];

const routeResults = [
  { route: 'Route 1', kendaraan: 'Kendaraan A', points: 12, distance: 25.0 },
  { route: 'Route 2', kendaraan: 'Kendaraan B', points: 9, distance: 19.2 },
  { route: 'Route 3', kendaraan: 'Kendaraan C', points: 8, distance: 17.0 },
  { route: 'Route 4', kendaraan: 'Kendaraan D', points: 7, distance: 12.3 },
];

function PriorityBadge({ priority }: { priority: string }) {
  const styles = {
    Tinggi: 'bg-red-100 text-red-700',
    Sedang: 'bg-yellow-100 text-yellow-700',
    Rendah: 'bg-green-100 text-green-700',
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[priority as keyof typeof styles] || 'bg-gray-100 text-gray-700'}`}>
      {priority}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    'Terkirim': 'bg-green-100 text-green-700',
    'Dalam Proses': 'bg-blue-100 text-blue-700',
    'Belum Dikirim': 'bg-orange-100 text-orange-700',
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
}

export default function PetaPage() {
  const [capacity, setCapacity] = useState([5, 10]);
  const [vehicles, setVehicles] = useState(3);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAid, setSelectedAid] = useState({
    sembako: true,
    airBersih: true,
    obatObatan: true,
    selimut: false,
    hygieneKit: false,
  });
  const [optimizationMethod, setOptimizationMethod] = useState('savings');
  const [maxTime, setMaxTime] = useState(60);
  const [maxFactor, setMaxFactor] = useState(100);

  const filteredData = distributionData.filter(item =>
    item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.aidType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-6">
          {/* Left Sidebar */}
          <div className="w-64 flex-shrink-0">
            <Card className="bg-white border-gray-200 sticky top-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center justify-between">
                  Input Data
                  <Settings className="w-4 h-4 text-gray-500" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full space-y-2">
                  {/* Lokasi Gudang */}
                  <AccordionItem value="gudang" className="border-none">
                    <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                      Lokasi Gudang
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4">
                      <select className="w-full px-2 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Gudang Utama Anduonuhu</option>
                        <option>Gudang Cadangan</option>
                      </select>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Posko Pengungsian */}
                  <AccordionItem value="posko" className="border-none">
                    <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                      Posko Pengungsian
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4 space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox checked={true} />
                        <span className="text-sm text-gray-700">Semua Posko</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox checked={true} />
                        <span className="text-sm text-gray-700">Tampilkan Gudang</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox checked={true} />
                        <span className="text-sm text-gray-700">Tampilkan Posko</span>
                      </label>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Titik Permintaan */}
                  <AccordionItem value="titik" className="border-none">
                    <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                      Titik Permintaan Bantuan
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox checked={true} />
                        <span className="text-sm text-gray-700">Semua Titik</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer mt-2">
                        <Checkbox checked={true} />
                        <span className="text-sm text-gray-700">Tampilkan Titik Permintaan</span>
                      </label>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Kapasitas Kendaraan */}
                  <AccordionItem value="kapasitas" className="border-none">
                    <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                      Kapasitas Kendaraan
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 pb-4 space-y-3">
                      <p className="text-xs text-gray-600">Kapasitas per Kendaraan (ton)</p>
                      <div className="space-y-2">
                        <Slider
                          value={capacity}
                          onValueChange={setCapacity}
                          min={1}
                          max={10}
                          step={1}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>{capacity[0]} ton</span>
                          <span>{capacity[1]} ton</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Jumlah Kendaraan Tersedia</p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setVehicles(Math.max(1, vehicles - 1))}
                            className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                          >
                            −
                          </button>
                          <span className="flex-1 text-center text-sm font-medium">{vehicles}</span>
                          <button
                            onClick={() => setVehicles(vehicles + 1)}
                            className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Jenis Bantuan */}
                  <AccordionItem value="jenis" className="border-none">
                    <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                      Jenis Bantuan
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4 space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={selectedAid.sembako}
                          onCheckedChange={(checked) =>
                            setSelectedAid({ ...selectedAid, sembako: checked as boolean })
                          }
                        />
                        <span className="text-sm text-gray-700">Sembako</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={selectedAid.airBersih}
                          onCheckedChange={(checked) =>
                            setSelectedAid({ ...selectedAid, airBersih: checked as boolean })
                          }
                        />
                        <span className="text-sm text-gray-700">Air Bersih</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={selectedAid.obatObatan}
                          onCheckedChange={(checked) =>
                            setSelectedAid({ ...selectedAid, obatObatan: checked as boolean })
                          }
                        />
                        <span className="text-sm text-gray-700">Obat-obatan</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={selectedAid.selimut}
                          onCheckedChange={(checked) =>
                            setSelectedAid({ ...selectedAid, selimut: checked as boolean })
                          }
                        />
                        <span className="text-sm text-gray-700">Selimut</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={selectedAid.hygieneKit}
                          onCheckedChange={(checked) =>
                            setSelectedAid({ ...selectedAid, hygieneKit: checked as boolean })
                          }
                        />
                        <span className="text-sm text-gray-700">Hygiene Kit</span>
                      </label>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Parameter CVRP */}
                  <AccordionItem value="cvrp" className="border-none">
                    <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                      Parameter CVRP
                    </AccordionTrigger>
                    <AccordionContent className="pt-3 pb-4 space-y-3">
                      <div>
                        <p className="text-xs text-gray-600 mb-2">Metode Optimasi</p>
                        <Select value={optimizationMethod} onValueChange={setOptimizationMethod}>
                          <SelectTrigger className="w-full text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="savings">Savings Algorithm</SelectItem>
                            <SelectItem value="nearest">Nearest Neighbor</SelectItem>
                            <SelectItem value="clarke">Clarke-Wright</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs text-gray-600">Maks. Waktu (detik)</p>
                          <span className="text-xs font-medium text-gray-900">{maxTime}</span>
                        </div>
                        <Slider
                          value={[maxTime]}
                          onValueChange={(value) => setMaxTime(value[0])}
                          min={10}
                          max={300}
                          step={10}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs text-gray-600">Faktor Beban Maks. (%)</p>
                          <span className="text-xs font-medium text-gray-900">{maxFactor}%</span>
                        </div>
                        <Slider
                          value={[maxFactor]}
                          onValueChange={(value) => setMaxFactor(value[0])}
                          min={50}
                          max={150}
                          step={10}
                          className="w-full"
                        />
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="space-y-2 mt-6">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    ▶ Jalankan Optimasi
                  </Button>
                  <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
                    ↻ Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Map and Right Sidebar */}
            <div className="flex gap-6">
              {/* Map Area */}
              <div className="flex-1">
                <Card className="bg-white border-gray-200 h-96 relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-gray-50 rounded-lg overflow-hidden">
                    {/* Map background */}
                    <div className="absolute inset-0" />

                    {/* Legend */}
                    <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-md border border-gray-200 z-20 w-48 text-xs">
                      <p className="font-semibold text-gray-700 mb-2">Legenda</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                          <span className="text-gray-600">Gudang Logistik</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full" />
                          <span className="text-gray-600">Posko Pengungsian</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-orange-500 rounded-full" />
                          <span className="text-gray-600">Titik Permintaan</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-pink-300 rounded" />
                          <span className="text-gray-600">Area Terdampak</span>
                        </div>
                        <div className="border-t border-gray-200 pt-2 mt-2">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-1 bg-green-600" />
                            <span className="text-gray-600">Route 1 (A)</span>
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-1 bg-blue-600" />
                            <span className="text-gray-600">Route 2 (B)</span>
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-1 bg-orange-500" />
                            <span className="text-gray-600">Route 3 (C)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-1 bg-purple-600" />
                            <span className="text-gray-600">Route 4 (D)</span>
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

                    {/* Map markers visualization */}
                    <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-green-500 rounded-full shadow-md" />
                    <div className="absolute top-2/5 left-1/3 w-3 h-3 bg-purple-500 rounded-full shadow-md" />
                    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-orange-500 rounded-full shadow-md" />
                    <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-orange-500 rounded-full shadow-md" />
                  </div>
                </Card>
              </div>

              {/* Right Summary Cards */}
              <div className="w-80 flex-shrink-0 space-y-3">
                <Card className="bg-white border-gray-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Home className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Jumlah Posko</p>
                        <p className="text-2xl font-bold text-gray-900">18</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Truck className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Jumlah Kendaraan</p>
                        <p className="text-2xl font-bold text-gray-900">4</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Package className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Total Permintaan</p>
                        <p className="text-2xl font-bold text-gray-900">24.6</p>
                        <p className="text-xs text-gray-500">Ton</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <MapPin className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Total Jarak</p>
                        <p className="text-2xl font-bold text-gray-900">61.2</p>
                        <p className="text-xs text-gray-500">Km</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-sm">Hasil Optimasi</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {routeResults.map((result) => (
                      <div key={result.route} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs flex items-center justify-center font-semibold">
                            {result.route.split(' ')[1]}
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-900">{result.route}</p>
                            <p className="text-xs text-gray-600">{result.kendaraan}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-medium text-gray-900">{result.points} titik</p>
                          <p className="text-xs text-gray-600">{result.distance} km</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-sm">Status Pengiriman</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={150}>
                      <PieChart>
                        <Pie
                          data={statusDistributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={35}
                          outerRadius={50}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {statusDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-3 space-y-1">
                      {statusDistributionData.map((item) => (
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
              </div>
            </div>

            {/* Data Distribusi Table */}
            <Card className="bg-white border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Data Distribusi</CardTitle>
                  <div className="relative w-48">
                    <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Cari lokasi / jenis..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 h-8 text-sm"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-gray-50">
                      <TableRow className="border-gray-200">
                        <TableHead className="text-xs font-semibold text-gray-700">ID</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Lokasi</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Jenis Bantuan</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Permintaan (ton)</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Prioritas</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Status</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Route</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-700">Estimasi Tiba</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredData.map((item) => (
                        <TableRow key={item.id} className="border-gray-200 hover:bg-gray-50">
                          <TableCell className="text-xs font-medium text-gray-900">{item.id}</TableCell>
                          <TableCell className="text-xs text-gray-700">{item.location}</TableCell>
                          <TableCell className="text-xs text-gray-700">{item.aidType}</TableCell>
                          <TableCell className="text-xs font-medium text-gray-900">{item.demand}</TableCell>
                          <TableCell>
                            <PriorityBadge priority={item.priority} />
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={item.status} />
                          </TableCell>
                          <TableCell className="text-xs text-gray-700">{item.route}</TableCell>
                          <TableCell className="text-xs text-gray-700">{item.eta}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="flex items-center justify-between mt-4 text-xs text-gray-600">
                  <span>Menampilkan 1–{filteredData.length} dari {distributionData.length} data</span>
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
