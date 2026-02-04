'use client';

import { Card, CardBody, Button, Progress } from '@heroui/react';
import { FileText, Calendar, Trash2, Download, Eye } from 'lucide-react';
import Link from 'next/link';

interface ResearchCardProps {
  id: string;
  title: string;
  specialty: string;
  researchType: string;
  createdAt: Date;
  wordCount?: number;
  onDelete?: (id: string) => void;
  onExport?: (id: string) => void;
}

const researchTypeLabels: Record<string, string> = {
  QUICK: 'بحث سريع',
  DETAILED: 'بحث مفصل',
  CLINICAL_STUDY: 'دراسة سريرية',
  CASE_STUDY: 'دراسة حالة',
  LITERATURE_REVIEW: 'مراجعة أدبية',
};

const specialtyLabels: Record<string, string> = {
  cardiology: 'أمراض القلب',
  neurology: 'طب الأعصاب',
  internal: 'الطب الباطني',
  surgery: 'الجراحة العامة',
  pediatrics: 'طب الأطفال',
  // ... يمكن إضافة المزيد
};

export default function ResearchCard({
  id,
  title,
  specialty,
  researchType,
  createdAt,
  wordCount,
  onDelete,
  onExport,
}: ResearchCardProps) {
  const formattedDate = new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(createdAt));

  return (
    <Card className="bg-white/5 border border-white/10 hover:border-teal-500/30 transition-all group">
      <CardBody className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Title */}
            <Link href={`/research/${id}`}>
              <h3 className="text-white font-semibold truncate group-hover:text-teal-400 transition-colors">
                {title}
              </h3>
            </Link>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-400">
              <span className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                {researchTypeLabels[researchType] || researchType}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formattedDate}
              </span>
              {wordCount && (
                <span>{wordCount.toLocaleString('ar-SA')} كلمة</span>
              )}
            </div>

            {/* Specialty Badge */}
            <div className="mt-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-teal-500/20 text-teal-400 border border-teal-500/30">
                {specialtyLabels[specialty] || specialty}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              isIconOnly
              size="sm"
              variant="flat"
              as={Link}
              href={`/research/${id}`}
              className="bg-white/5 hover:bg-white/10"
            >
              <Eye className="w-4 h-4 text-slate-400" />
            </Button>
            {onExport && (
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                onPress={() => onExport(id)}
                className="bg-white/5 hover:bg-white/10"
              >
                <Download className="w-4 h-4 text-slate-400" />
              </Button>
            )}
            {onDelete && (
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                onPress={() => onDelete(id)}
                className="bg-white/5 hover:bg-rose-500/20"
              >
                <Trash2 className="w-4 h-4 text-slate-400 hover:text-rose-400" />
              </Button>
            )}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
