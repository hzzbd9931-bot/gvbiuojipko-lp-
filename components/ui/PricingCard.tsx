'use client';

import { Card, CardBody, Button, Spinner } from '@heroui/react';
import { Crown, Check, X } from 'lucide-react';
import Link from 'next/link';

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingCardProps {
  name: string;
  nameAr: string;
  price: number;
  period?: string;
  features: PricingFeature[];
  isPopular?: boolean;
  isPro?: boolean;
  onSelect?: () => void;
  isLoading?: boolean;
  currentPlan?: boolean;
}

export default function PricingCard({
  name,
  nameAr,
  price,
  period = 'شهرياً',
  features,
  isPopular = false,
  isPro = false,
  onSelect,
  isLoading = false,
  currentPlan = false,
}: PricingCardProps) {
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 ${
      isPopular 
        ? 'bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border-2 border-teal-500/50 scale-105 shadow-xl shadow-teal-500/20' 
        : 'bg-white/5 border border-white/10 hover:border-white/20'
    }`}>
      {isPopular && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-center py-1 text-sm font-semibold">
          الأكثر شعبية
        </div>
      )}
      
      <CardBody className={`p-6 ${isPopular ? 'pt-10' : ''}`}>
        {/* Header */}
        <div className="text-center mb-6">
          {isPro && (
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-3">
              <Crown className="w-6 h-6 text-white" />
            </div>
          )}
          <h3 className="text-2xl font-bold text-white mb-1">{nameAr}</h3>
          <p className="text-slate-400 text-sm">{name}</p>
        </div>

        {/* Price */}
        <div className="text-center mb-6">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-white">
              {price === 0 ? 'مجاني' : `${price}`}
            </span>
            {price > 0 && (
              <>
                <span className="text-xl text-slate-400">ر.س</span>
                <span className="text-slate-500">/ {period}</span>
              </>
            )}
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              {feature.included ? (
                <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-teal-400" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-slate-500/20 flex items-center justify-center flex-shrink-0">
                  <X className="w-3 h-3 text-slate-500" />
                </div>
              )}
              <span className={feature.included ? 'text-slate-300' : 'text-slate-500'}>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        {currentPlan ? (
          <Button
            disabled
            className="w-full bg-slate-700 text-slate-400 cursor-not-allowed"
          >
            خطتك الحالية
          </Button>
        ) : onSelect ? (
          <Button
            onPress={onSelect}
            isLoading={isLoading}
            className={`w-full font-semibold ${
              isPopular
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/30'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {price === 0 ? 'ابدأ مجاناً' : 'اشترك الآن'}
          </Button>
        ) : (
          <Button
            as={Link}
            href={price === 0 ? '/register' : '/pricing'}
            className={`w-full font-semibold ${
              isPopular
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/30'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {price === 0 ? 'ابدأ مجاناً' : 'اشترك الآن'}
          </Button>
        )}
      </CardBody>
    </Card>
  );
}
