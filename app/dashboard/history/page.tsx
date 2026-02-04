'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { Card, CardBody, Input, Button, Select, SelectItem, Tabs, Tab, Chip } from '@heroui/react';
import { Plus, Search, FileText, Calendar, Download, Trash2, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

export default function HistoryPage() {
  const { data: session, status } = useSession();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (!session) {
    redirect('/login');
  }

  // بيانات وهمية للعرض
  const researches = [
    { id: '1', title: 'تأثير الميتفورمين على مرضى السكري من النوع الثاني', specialty: 'الغدد الصماء', type: 'دراسة سريرية', date: '2026-01-22', words: 3500 },
    { id: '2', title: 'علاج ارتفاع ضغط الدم عند كبار السن', specialty: 'أمراض القلب', type: 'بحث مفصل', date: '2026-01-21', words: 2800 },
    { id: '3', title: 'التهاب المفاصل الروماتويدي - دراسة حالة', specialty: 'الروماتيزم', type: 'دراسة حالة', date: '2026-01-20', words: 4200 },
    { id: '4', title: 'الصداع النصفي وعلاجه الدوائي', specialty: 'طب الأعصاب', type: 'بحث سريع', date: '2026-01-19', words: 1200 },
    { id: '5', title: 'أمراض الجهاز الهضمي الشائعة', specialty: 'الجهاز الهضمي', type: 'مراجعة أدبية', date: '2026-01-18', words: 5000 },
  ];

  const specialties = [
    { key: 'all', label: 'جميع التخصصات' },
    { key: 'cardiology', label: 'أمراض القلب' },
    { key: 'neurology', label: 'طب الأعصاب' },
    { key: 'endocrinology', label: 'الغدد الصماء' },
    { key: 'gastroenterology', label: 'الجهاز الهضمي' },
    { key: 'rheumatology', label: 'الروماتيزم' },
  ];

  const filteredResearches = researches.filter(r => {
    const matchesSearch = r.title.includes(searchQuery);
    const matchesSpecialty = selectedSpecialty === 'all' || r.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#0a0a0f]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <h1 className="text-xl font-black">
                <span className="text-white">Med</span>
                <span className="text-teal-400">Research</span>
              </h1>
            </Link>
            <nav className="flex items-center gap-4">
              <Link href="/dashboard" className="text-slate-400 hover:text-teal-400 transition-colors">لوحة التحكم</Link>
              <Link href="/pro" className="text-slate-400 hover:text-teal-400 transition-colors">البحث</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">سجل الأبحاث</h1>
              <p className="text-slate-400">جميع أبحاثك السابقة في مكان واحد</p>
            </div>
            <Button 
              as={Link}
              href="/pro"
              className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold"
              startContent={<Plus className="w-4 h-4" />}
            >
              بحث جديد
            </Button>
          </div>

          {/* Filters */}
          <Card className="bg-white/5 border border-white/10 mb-6">
            <CardBody className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <Input
                  placeholder="ابحث في أبحاثك..."
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  startContent={<Search className="w-4 h-4 text-slate-400" />}
                  classNames={{
                    input: "text-white",
                    inputWrapper: "bg-white/5 border-white/10",
                  }}
                  className="flex-1"
                />
                <Select
                  placeholder="التخصص"
                  selectedKeys={[selectedSpecialty]}
                  onSelectionChange={(keys) => setSelectedSpecialty(Array.from(keys)[0] as string)}
                  classNames={{
                    trigger: "bg-white/5 border-white/10",
                    value: "text-white",
                  }}
                  className="w-full md:w-48"
                >
                  {specialties.map((s) => (
                    <SelectItem key={s.key}>{s.label}</SelectItem>
                  ))}
                </Select>
              </div>
            </CardBody>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-white/5 border border-white/10">
              <CardBody className="p-4 text-center">
                <p className="text-2xl font-bold text-white">{researches.length}</p>
                <p className="text-slate-400 text-sm">إجمالي الأبحاث</p>
              </CardBody>
            </Card>
            <Card className="bg-white/5 border border-white/10">
              <CardBody className="p-4 text-center">
                <p className="text-2xl font-bold text-white">{researches.reduce((sum, r) => sum + r.words, 0).toLocaleString()}</p>
                <p className="text-slate-400 text-sm">إجمالي الكلمات</p>
              </CardBody>
            </Card>
            <Card className="bg-white/5 border border-white/10">
              <CardBody className="p-4 text-center">
                <p className="text-2xl font-bold text-white">5</p>
                <p className="text-slate-400 text-sm">تخصصات مختلفة</p>
              </CardBody>
            </Card>
            <Card className="bg-white/5 border border-white/10">
              <CardBody className="p-4 text-center">
                <p className="text-2xl font-bold text-white">48</p>
                <p className="text-slate-400 text-sm">ساعة موفرة</p>
              </CardBody>
            </Card>
          </div>

          {/* Research List */}
          <div className="space-y-4">
            {filteredResearches.length === 0 ? (
              <Card className="bg-white/5 border border-white/10">
                <CardBody className="p-12 text-center">
                  <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">لا توجد أبحاث</h3>
                  <p className="text-slate-400 mb-6">لم يتم العثور على أي أبحاث تطابق معايير البحث</p>
                  <Button 
                    as={Link}
                    href="/pro"
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                  >
                    إنشاء بحث جديد
                  </Button>
                </CardBody>
              </Card>
            ) : (
              filteredResearches.map((research) => (
                <Card key={research.id} className="bg-white/5 border border-white/10 hover:border-teal-500/30 transition-all">
                  <CardBody className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2 hover:text-teal-400 cursor-pointer transition-colors">
                          {research.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <Chip size="sm" variant="flat" className="bg-teal-500/20 text-teal-400">
                            {research.specialty}
                          </Chip>
                          <Chip size="sm" variant="flat" className="bg-purple-500/20 text-purple-400">
                            {research.type}
                          </Chip>
                          <span className="text-slate-400 flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(research.date).toLocaleDateString('ar-SA')}
                          </span>
                          <span className="text-slate-400">
                            {research.words.toLocaleString()} كلمة
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          isIconOnly
                          size="sm"
                          variant="flat"
                          className="bg-white/5 hover:bg-white/10"
                        >
                          <Download className="w-4 h-4 text-slate-400" />
                        </Button>
                        <Button
                          isIconOnly
                          size="sm"
                          variant="flat"
                          className="bg-white/5 hover:bg-rose-500/20"
                        >
                          <Trash2 className="w-4 h-4 text-slate-400 hover:text-rose-400" />
                        </Button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))
            )}
          </div>

          {/* Pagination */}
          {filteredResearches.length > 0 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                className="bg-white/5"
                isDisabled={currentPage === 1}
                onPress={() => setCurrentPage(p => p - 1)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
              <span className="text-slate-400 px-4">صفحة {currentPage} من 1</span>
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                className="bg-white/5"
                isDisabled
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
