'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Environment, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '@/components/layout/Navigation';
import {
  Card, CardBody, CardHeader, Button, Textarea, Select, SelectItem,
  Chip, Progress, Tooltip, Tabs, Tab,
} from '@heroui/react';
import {
  Sparkles, Crown, Brain, Heart, Stethoscope, Activity, Microscope, Users,
  FileText, Download, Copy, Check, Zap, Shield, Award, BarChart3, Clock,
  Rocket, Target, TrendingUp, Database, Star, Settings, ChevronRight, Loader2,
  Play, Pause
} from 'lucide-react';

const SPECIALTIES = [
  { key: 'cardiology', label: 'أمراض القلب', icon: Heart, color: 'rose' },
  { key: 'neurology', label: 'طب الأعصاب', icon: Brain, color: 'purple' },
  { key: 'internal', label: 'الطب الباطني', icon: Stethoscope, color: 'blue' },
  { key: 'surgery', label: 'الجراحة', icon: Activity, color: 'green' },
  { key: 'pathology', label: 'علم الأمراض', icon: Microscope, color: 'amber' },
  { key: 'pediatrics', label: 'طب الأطفال', icon: Users, color: 'cyan' },
];

// 3D Medical Scene
function MedicalScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <pointLight position={[-10, -10, -5]} intensity={0.8} color="#14b8a6" />
      
      {/* Central Glowing Sphere */}
      <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
        <Sphere args={[1.5, 64, 64]}>
          <MeshDistortMaterial
            color="#14b8a6"
            speed={4}
            distort={0.6}
            radius={1}
            emissive="#14b8a6"
            emissiveIntensity={1.2}
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>
      
      {/* Orbiting Elements */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 3.5;
        return (
          <Float key={i} speed={3 + i * 0.5} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere
              args={[0.3, 32, 32]}
              position={[Math.cos(angle) * radius, Math.sin(angle) * radius * 0.5, Math.sin(angle) * radius]}
            >
              <meshStandardMaterial
                color={i % 2 === 0 ? '#6366f1' : '#10b981'}
                emissive={i % 2 === 0 ? '#6366f1' : '#10b981'}
                emissiveIntensity={0.8}
                metalness={0.8}
                roughness={0.2}
              />
            </Sphere>
          </Float>
        );
      })}
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="night" />
    </>
  );
}

export default function ProPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [topic, setTopic] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState('');
  const [selectedTab, setSelectedTab] = useState('generator');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGenerate = async () => {
    if (!topic || !specialty) return;

    setIsGenerating(true);
    setGeneratedContent('');
    setProgress(0);
    
    const sections = [
      { text: 'تحليل الموضوع...', progress: 15 },
      { text: 'جمع المراجع العلمية...', progress: 30 },
      { text: 'كتابة المقدمة...', progress: 50 },
      { text: 'تطوير المحتوى الرئيسي...', progress: 70 },
      { text: 'صياغة الخاتمة...', progress: 90 },
      { text: 'المراجعة النهائية...', progress: 100 },
    ];

    for (const section of sections) {
      setCurrentSection(section.text);
      setProgress(section.progress);
      await new Promise(resolve => setTimeout(resolve, 600));
    }

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, specialty, language: 'ar' }),
      });

      if (!response.ok) throw new Error('فشل إنشاء البحث');

      const data = await response.json();
      setGeneratedContent(data.content);
    } catch (error) {
      console.error('Error:', error);
      setGeneratedContent('حدث خطأ أثناء إنشاء البحث. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsGenerating(false);
      setProgress(0);
      setCurrentSection('');
    }
  };

  const handleCopy = async () => {
    if (!generatedContent) return;
    await navigator.clipboard.writeText(generatedContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!generatedContent) return;
    const blob = new Blob([generatedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* Navigation */}
      <Navigation />

      {/* 3D Background Canvas */}
      <div className="fixed inset-0 z-0">
        <Canvas>
          <Suspense fallback={null}>
            {isPlaying && <MedicalScene />}
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient Overlays */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#0a0a0f]/90 via-[#0a0a0f]/70 to-[#0a0a0f]/90 pointer-events-none z-[1]" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-900/10 via-transparent to-transparent pointer-events-none z-[1]" />

      {/* 3D Control Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setIsPlaying(!isPlaying)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-gray-900/80 backdrop-blur-xl border border-gray-700 flex items-center justify-center hover:bg-gray-800 hover:border-teal-500/50 transition-all"
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 text-teal-400" />
        ) : (
          <Play className="w-5 h-5 text-teal-400" />
        )}
      </motion.button>

      <div className="relative z-10 container mx-auto px-4 py-8 mt-24 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 rounded-3xl bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-500 p-1 shadow-lg shadow-teal-500/50"
              >
                <div className="w-full h-full rounded-[1.3rem] bg-[#0a0a0f] flex items-center justify-center">
                  <Crown className="w-8 h-8 text-teal-400" />
                </div>
              </motion.div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                  PRO Workspace
                </h1>
                <p className="text-gray-400 text-base mt-1">مساحة العمل الاحترافية المتقدمة</p>
              </div>
            </div>
            
            {session?.user && (
              <div className="flex items-center gap-3">
                <Chip
                  startContent={<Zap className="w-4 h-4" />}
                  className="bg-gradient-to-r from-teal-500/20 via-emerald-500/20 to-cyan-500/20 border-2 border-teal-500/40 text-teal-300 font-bold px-4 py-5"
                >
                  غير محدود
                </Chip>
                <Chip
                  startContent={<Shield className="w-4 h-4" />}
                  className="bg-green-500/20 border-2 border-green-500/40 text-green-300 font-bold px-4 py-5"
                >
                  نشط
                </Chip>
              </div>
            )}
          </div>
          
          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: FileText, label: 'الأبحاث', value: '∞', color: 'teal', gradient: 'from-teal-500/20 to-teal-900/20', border: 'border-teal-500/40' },
              { icon: Zap, label: 'السرعة', value: '3x', color: 'amber', gradient: 'from-amber-500/20 to-amber-900/20', border: 'border-amber-500/40' },
              { icon: Award, label: 'الجودة', value: '99.9%', color: 'green', gradient: 'from-green-500/20 to-green-900/20', border: 'border-green-500/40' },
              { icon: Clock, label: 'الدعم', value: '24/7', color: 'blue', gradient: 'from-blue-500/20 to-blue-900/20', border: 'border-blue-500/40' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1, type: 'spring' }}
              >
                <Card className={`bg-gradient-to-br ${stat.gradient} border-2 ${stat.border} backdrop-blur-xl hover:scale-105 transition-all duration-300`}>
                  <CardBody className="p-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 p-2.5 shadow-lg`}>
                        <stat.icon className="w-full h-full text-white" />
                      </div>
                      <div>
                        <div className="text-3xl font-black text-white">{stat.value}</div>
                        <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Tabs
            selectedKey={selectedTab}
            onSelectionChange={(key) => setSelectedTab(key as string)}
            size="lg"
            classNames={{
              tabList: "bg-gray-900/60 border-2 border-gray-800/50 backdrop-blur-2xl p-2 rounded-2xl",
              tab: "text-gray-400 data-[selected=true]:text-white font-bold",
              cursor: "bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 shadow-lg",
              tabContent: "group-data-[selected=true]:text-white"
            }}
          >
            {/* Generator Tab */}
            <Tab
              key="generator"
              title={
                <div className="flex items-center gap-2 px-2">
                  <Sparkles className="w-5 h-5" />
                  <span>مولد الأبحاث</span>
                </div>
              }
            >
              <div className="grid lg:grid-cols-2 gap-8 mt-8">
                {/* Input Section */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 border-2 border-gray-700/50 backdrop-blur-2xl h-full hover:border-teal-500/50 transition-all">
                    <CardHeader className="border-b border-gray-700/50 pb-5 px-8 pt-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 p-2.5">
                          <Brain className="w-full h-full text-white" />
                        </div>
                        <h3 className="text-2xl font-bold">معلومات البحث</h3>
                      </div>
                    </CardHeader>
                    <CardBody className="p-8">
                      <div className="space-y-6">
                        {/* Topic Input */}
                        <div>
                          <label className="text-sm font-bold text-gray-300 mb-3 block flex items-center gap-2">
                            <FileText className="w-5 h-5 text-teal-400" />
                            موضوع البحث
                          </label>
                          <Textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="مثال: تأثير الأسبرين على الوقاية من الجلطات القلبية عند مرضى السكري"
                            minRows={5}
                            classNames={{
                              input: "bg-gray-800/70 text-white placeholder:text-gray-500",
                              inputWrapper: "bg-gray-800/70 border-2 border-gray-700 hover:border-teal-500/50 group-data-[focus=true]:border-teal-500 transition-all shadow-inner"
                            }}
                          />
                          <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            كن محدداً قدر الإمكان للحصول على نتائج أفضل
                          </p>
                        </div>

                        {/* Specialty Select */}
                        <div>
                          <label className="text-sm font-bold text-gray-300 mb-3 block flex items-center gap-2">
                            <Stethoscope className="w-5 h-5 text-emerald-400" />
                            التخصص الطبي
                          </label>
                          <Select
                            selectedKeys={specialty ? [specialty] : []}
                            onSelectionChange={(keys) => {
                              const selected = Array.from(keys)[0];
                              setSpecialty(selected as string);
                            }}
                            placeholder="اختر التخصص المناسب"
                            classNames={{
                              trigger: "bg-gray-800/70 border-2 border-gray-700 hover:border-emerald-500/50 data-[hover=true]:bg-gray-800 transition-all h-14",
                              value: "text-white font-semibold"
                            }}
                          >
                            {SPECIALTIES.map((spec) => (
                              <SelectItem key={spec.key}>
                                <div className="flex items-center gap-3">
                                  <spec.icon className={`w-5 h-5 text-${spec.color}-400`} />
                                  <span className="font-semibold">{spec.label}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </Select>
                        </div>

                        {/* PRO Features Banner */}
                        <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-500/10 via-emerald-500/10 to-cyan-500/10 border-2 border-teal-500/30">
                          <div className="flex items-start gap-3">
                            <Zap className="w-6 h-6 text-teal-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <h4 className="font-bold text-white mb-2 text-lg">مزايا PRO نشطة ✨</h4>
                              <ul className="text-sm text-gray-300 space-y-2">
                                {[
                                  'جودة محتوى متقدمة بذكاء اصطناعي',
                                  'مراجع علمية موثقة من مصادر عالمية',
                                  'أولوية في السرعة (3x أسرع من العادي)',
                                  'تنسيق احترافي بمعايير أكاديمية'
                                ].map((feature, i) => (
                                  <li key={i} className="flex items-center gap-2">
                                    <Check className="w-4 h-4 text-teal-400 flex-shrink-0" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Generate Button */}
                        <Button
                          size="lg"
                          onClick={handleGenerate}
                          isDisabled={!topic || !specialty || isGenerating}
                          className="w-full bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 text-white font-black text-lg py-7 hover:shadow-2xl hover:shadow-teal-500/50 transition-all border-2 border-teal-400/50"
                          startContent={
                            isGenerating ? (
                              <Loader2 className="w-6 h-6 animate-spin" />
                            ) : (
                              <Sparkles className="w-6 h-6" />
                            )
                          }
                        >
                          {isGenerating ? 'جاري الإنشاء...' : 'إنشاء بحث احترافي الآن'}
                        </Button>

                        {/* Progress Bar */}
                        <AnimatePresence>
                          {isGenerating && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-3"
                            >
                              <Progress
                                value={progress}
                                classNames={{
                                  indicator: "bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500"
                                }}
                                size="md"
                              />
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-300 font-semibold">{currentSection}</span>
                                <span className="text-teal-400 font-black text-lg">{progress}%</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>

                {/* Output Section */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                >
                  <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 border-2 border-gray-700/50 backdrop-blur-2xl h-full hover:border-emerald-500/50 transition-all">
                    <CardHeader className="border-b border-gray-700/50 pb-5 px-8 pt-8">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-2.5">
                            <FileText className="w-full h-full text-white" />
                          </div>
                          <h3 className="text-2xl font-bold">البحث المُنشأ</h3>
                        </div>
                        {generatedContent && (
                          <div className="flex items-center gap-2">
                            <Tooltip content="نسخ النص">
                              <Button
                                size="sm"
                                isIconOnly
                                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-teal-500/50 transition-all"
                                onClick={handleCopy}
                              >
                                {isCopied ? (
                                  <Check className="w-4 h-4 text-green-400" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </Button>
                            </Tooltip>
                            <Tooltip content="تحميل">
                              <Button
                                size="sm"
                                isIconOnly
                                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-emerald-500/50 transition-all"
                                onClick={handleDownload}
                              >
                                <Download className="w-4 h-4" />
                              </Button>
                            </Tooltip>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardBody className="p-8">
                      <div
                        ref={contentRef}
                        className="min-h-[600px] max-h-[700px] overflow-y-auto custom-scrollbar"
                      >
                        {generatedContent ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="whitespace-pre-wrap text-gray-200 leading-loose text-base"
                          >
                            {generatedContent}
                          </motion.div>
                        ) : (
                          <div className="h-full flex items-center justify-center">
                            <div className="text-center">
                              <motion.div
                                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border-2 border-teal-500/30 p-5"
                              >
                                <Sparkles className="w-full h-full text-teal-400" />
                              </motion.div>
                              <p className="text-gray-400 text-xl font-semibold mb-2">
                                البحث سيظهر هنا
                              </p>
                              <p className="text-gray-600">
                                املأ الحقول واضغط على زر الإنشاء
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              </div>
            </Tab>

            {/* Analytics Tab */}
            <Tab
              key="analytics"
              title={
                <div className="flex items-center gap-2 px-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>الإحصائيات</span>
                </div>
              }
            >
              <div className="mt-8 space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { icon: TrendingUp, label: 'نمو الاستخدام', value: '+245%', color: 'green', desc: 'مقارنة بالشهر الماضي' },
                    { icon: Target, label: 'معدل الدقة', value: '99.9%', color: 'teal', desc: 'دقة علمية مضمونة' },
                    { icon: Clock, label: 'متوسط الوقت', value: '45s', color: 'amber', desc: 'لإنشاء بحث كامل' },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                    >
                      <Card className={`bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-900/10 border-2 border-${stat.color}-500/40 backdrop-blur-xl hover:shadow-xl transition-all`}>
                        <CardBody className="p-8">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 p-3 shadow-lg`}>
                              <stat.icon className="w-full h-full text-white" />
                            </div>
                            <Chip size="sm" className={`bg-${stat.color}-500/20 text-${stat.color}-300 font-bold`}>
                              PRO
                            </Chip>
                          </div>
                          <div className="text-5xl font-black text-white mb-2">{stat.value}</div>
                          <div className="text-gray-300 font-semibold text-lg mb-1">{stat.label}</div>
                          <div className="text-gray-500 text-sm">{stat.desc}</div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 border-2 border-gray-700/50 backdrop-blur-2xl">
                  <CardBody className="p-12 text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="w-20 h-20 mx-auto mb-6"
                    >
                      <BarChart3 className="w-full h-full text-teal-400" />
                    </motion.div>
                    <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-transparent">
                      إحصائيات متقدمة
                    </h3>
                    <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                      تحليلات تفصيلية لأداء أبحاثك مع رؤى ذكية لتحسين جودة المحتوى
                    </p>
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold px-8 py-6 hover:shadow-xl transition-all"
                      endContent={<ChevronRight className="w-5 h-5" />}
                    >
                      عرض التقارير الكاملة
                    </Button>
                  </CardBody>
                </Card>
              </div>
            </Tab>
          </Tabs>
        </motion.div>

        {/* Features Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-br from-teal-500/10 via-emerald-500/10 to-cyan-500/10 border-2 border-teal-500/30 backdrop-blur-2xl">
            <CardBody className="p-8">
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { icon: Rocket, label: 'أولوية السرعة', desc: '3x أسرع من العادي' },
                  { icon: Shield, label: 'أمان متقدم', desc: 'تشفير عسكري' },
                  { icon: Star, label: 'جودة استثنائية', desc: '99.9% دقة' },
                  { icon: Database, label: 'تخزين غير محدود', desc: 'احفظ كل شيء' },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.1 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border-2 border-teal-500/40 p-3">
                      <feature.icon className="w-full h-full text-teal-400" />
                    </div>
                    <h4 className="font-bold text-white mb-2 text-lg">{feature.label}</h4>
                    <p className="text-sm text-gray-400">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(31, 41, 55, 0.5);
          border-radius: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #14b8a6, #10b981);
          border-radius: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #0d9488, #059669);
        }
      `}</style>
    </div>
  );
}
