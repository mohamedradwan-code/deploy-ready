import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CrownLogo from "@/components/crown-logo";
import DoorSection from "@/components/door-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-metal-900 text-white">
      {/* Background */}
      <div className="fixed inset-0 metal-radial pointer-events-none"></div>
      
      <Navbar />
      
      <main className="relative px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        {/* HERO Section */}
        <section className="py-20 sm:py-32">
          <div className="flex flex-col items-center text-center gap-8">
            {/* Large Crown Logo */}
            <div className="crown-glow">
              <CrownLogo size="large" />
            </div>
            
            {/* Company Name - Single Instance */}
            <h1 className="metallic-text text-4xl sm:text-6xl lg:text-7xl font-black tracking-wide" data-testid="text-company-name">
              KING METAL
            </h1>
            
            {/* Slogan */}
            <p className="gold-metallic text-xl sm:text-3xl lg:text-4xl font-bold" data-testid="text-slogan">
              ملوك الألوميتال في مصر
            </p>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed" data-testid="text-subtitle">
              خبرة طويلة في حلول الألوميتال والحديد الفاخرة مع معايير جودة صارمة وتشطيبات معدنية أنيقة
            </p>
          </div>
        </section>

        {/* Door Sections */}
        
        {/* Products Section */}
        <DoorSection
          id="products"
          title="المنتجات"
          subtitle="أبواب وشبابيك وأنظمة واجهات"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gold mb-4">منتجاتنا المتميزة</h3>
              <ul className="space-y-3 text-zinc-300 leading-relaxed">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  نظم ألوميتال حديثة عالية الجودة
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  إكسسوارات مضمونة ومعتمدة دولياً
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  مقاسات مخصّصة حسب الطلب
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  تشطيبات معدنية أنيقة وفاخرة
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gold mb-4">التخصصات</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                  <h4 className="font-semibold text-zinc-200">الأبواب</h4>
                  <p className="text-sm text-zinc-400 mt-1">أمان ومتانة</p>
                </div>
                <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                  <h4 className="font-semibold text-zinc-200">الشبابيك</h4>
                  <p className="text-sm text-zinc-400 mt-1">عزل وجمال</p>
                </div>
                <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                  <h4 className="font-semibold text-zinc-200">الواجهات</h4>
                  <p className="text-sm text-zinc-400 mt-1">تصميم عصري</p>
                </div>
                <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                  <h4 className="font-semibold text-zinc-200">الديكور</h4>
                  <p className="text-sm text-zinc-400 mt-1">لمسة فنية</p>
                </div>
              </div>
            </div>
          </div>
        </DoorSection>

        {/* Services Section */}
        <DoorSection
          id="services"
          title="الخدمات"
          subtitle="تصميم، توريد، تركيب، وصيانة"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black/30 p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-bold text-gold mb-4">التصميم</h3>
              <ul className="space-y-2 text-zinc-300">
                <li>• تصميم واجهات بزجاج مزدوج</li>
                <li>• مخططات هندسية دقيقة</li>
                <li>• محاكاة ثلاثية الأبعاد</li>
              </ul>
            </div>
            <div className="bg-black/30 p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-bold text-gold mb-4">التركيب</h3>
              <ul className="space-y-2 text-zinc-300">
                <li>• تركيب أبواب أمان مُصفّحة</li>
                <li>• فرق عمل متخصصة</li>
                <li>• ضمان الجودة والإتقان</li>
              </ul>
            </div>
            <div className="bg-black/30 p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-bold text-gold mb-4">الصيانة</h3>
              <ul className="space-y-2 text-zinc-300">
                <li>• صيانة دورية شاملة</li>
                <li>• استجابة سريعة 24/7</li>
                <li>• قطع غيار أصلية</li>
              </ul>
            </div>
          </div>
        </DoorSection>

        {/* Gallery Section */}
        <DoorSection
          id="gallery"
          title="أعمالنا"
          subtitle="معارض ومشاريع مختارة"
        >
          <div className="text-center">
            <h3 className="text-xl font-bold text-gold mb-6">مشاريع متميزة</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-black/30 p-4 rounded-lg border border-white/10 text-center">
                <div className="w-12 h-12 bg-gold/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <span className="text-gold font-bold">🏢</span>
                </div>
                <p className="text-sm text-zinc-300">مباني إدارية</p>
              </div>
              <div className="bg-black/30 p-4 rounded-lg border border-white/10 text-center">
                <div className="w-12 h-12 bg-gold/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <span className="text-gold font-bold">🏪</span>
                </div>
                <p className="text-sm text-zinc-300">محلات تجارية</p>
              </div>
              <div className="bg-black/30 p-4 rounded-lg border border-white/10 text-center">
                <div className="w-12 h-12 bg-gold/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <span className="text-gold font-bold">🏠</span>
                </div>
                <p className="text-sm text-zinc-300">فيلات سكنية</p>
              </div>
              <div className="bg-black/30 p-4 rounded-lg border border-white/10 text-center">
                <div className="w-12 h-12 bg-gold/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <span className="text-gold font-bold">🏭</span>
                </div>
                <p className="text-sm text-zinc-300">مصانع ومعامل</p>
              </div>
            </div>
            <p className="text-zinc-300 mt-6 leading-relaxed">
              صور وأعمال سابقة تُبرز اللمسة المعدنية الفاخرة والحرفية العالية في كل مشروع نقوم بتنفيذه
            </p>
          </div>
        </DoorSection>

        {/* About Section */}
        <DoorSection
          id="about"
          title="عن KING METAL"
          subtitle="حِرفة، دقة، فخامة"
        >
          <div className="max-w-4xl">
            <h3 className="text-2xl font-bold text-gold mb-6">رؤيتنا ورسالتنا</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-bold text-zinc-200 mb-3">خبرة طويلة</h4>
                <p className="text-zinc-300 leading-relaxed mb-4">
                  خبرة طويلة في حلول الألوميتال والحديد، ومعايير جودة صارمة من أول قياس لآخر برغي.
                </p>
                <h4 className="text-lg font-bold text-zinc-200 mb-3">التزام بالجودة</h4>
                <p className="text-zinc-300 leading-relaxed">
                  نلتزم بأعلى معايير الجودة العالمية ونستخدم أحدث التقنيات في التصنيع والتركيب.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-zinc-200 mb-3">فريق متخصص</h4>
                <p className="text-zinc-300 leading-relaxed mb-4">
                  فريق من المهندسين والحرفيين المتخصصين في مجال الألوميتال والحديد.
                </p>
                <h4 className="text-lg font-bold text-zinc-200 mb-3">خدمة شاملة</h4>
                <p className="text-zinc-300 leading-relaxed">
                  من التصميم والتصنيع إلى التركيب والصيانة، نقدم خدمة شاملة ومتكاملة.
                </p>
              </div>
            </div>
          </div>
        </DoorSection>

        {/* Contact Section */}
        <DoorSection
          id="contact"
          title="تواصل معنا"
          subtitle="عرض سعر سريع"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gold mb-6">معلومات التواصل</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-black/30 rounded-lg border border-white/10">
                  <span className="text-gold text-xl">📱</span>
                  <div>
                    <p className="font-semibold text-zinc-200">واتساب</p>
                    <a href="https://wa.me/201000000000" className="text-gold hover:underline" data-testid="link-whatsapp">+20 100 000 0000</a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-black/30 rounded-lg border border-white/10">
                  <span className="text-gold text-xl">📞</span>
                  <div>
                    <p className="font-semibold text-zinc-200">تليفون</p>
                    <p className="text-zinc-300">02-00000000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-black/30 rounded-lg border border-white/10">
                  <span className="text-gold text-xl">📧</span>
                  <div>
                    <p className="font-semibold text-zinc-200">إيميل</p>
                    <a href="mailto:info@kingmetal.eg" className="text-gold hover:underline" data-testid="link-email">info@kingmetal.eg</a>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gold mb-6">ساعات العمل</h3>
              <div className="space-y-3 bg-black/30 p-6 rounded-lg border border-white/10">
                <div className="flex justify-between">
                  <span className="text-zinc-300">السبت - الخميس</span>
                  <span className="text-zinc-200 font-semibold">8:00 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">الجمعة</span>
                  <span className="text-zinc-200 font-semibold">مغلق</span>
                </div>
                <div className="border-t border-white/10 pt-3 mt-4">
                  <p className="text-zinc-400 text-sm">
                    خدمة الطوارئ متاحة 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DoorSection>
      </main>

      <Footer />
    </div>
  );
}
