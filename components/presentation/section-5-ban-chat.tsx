import { SectionWrapper } from "./section-wrapper"
import { Crosshair, Repeat, Globe } from "lucide-react"

export function Section5BanChat() {
  return (
    <SectionWrapper id="ban-chat" sectionNumber="V" title="Bản chất tư duy chiến lược được thể hiện" variant="dark">
      <div className="space-y-4">
        <p className="text-primary-foreground/85 leading-relaxed mb-10 text-lg">
          Giai đoạn 1936&ndash;1939 phản ánh <strong className="text-accent">3 điểm quan trọng</strong> trong tư duy của Đảng:
        </p>

        <div className="grid gap-8" data-stagger>
          {/* Point 1 */}
          <div className="bg-primary-foreground/5 border border-primary-foreground/15 rounded-sm p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-accent/20 flex items-center justify-center">
                <Crosshair className="w-6 h-6 text-accent" />
              </div>
              <div className="space-y-3" style={{width: "100%"}}>
                <h3 className="font-serif text-xl font-semibold text-primary-foreground">
                  1. Xác định đúng mâu thuẫn chủ yếu theo từng thời điểm
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  {'Không cứng nhắc coi mọi lúc đều phải "đánh đổ toàn bộ". Mà biết phân biệt:'}
                </p>
                <div className="grid md:grid-cols-2 gap-3 mt-2">
                  <div className="bg-primary-foreground/10 rounded-sm p-4">
                    <p className="text-sm font-semibold text-accent mb-1">Mâu thuẫn cơ bản</p>
                    <p className="text-sm text-primary-foreground/75">Lâu dài, xuyên suốt</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-sm p-4">
                    <p className="text-sm font-semibold text-accent mb-1">Mâu thuẫn trước mắt</p>
                    <p className="text-sm text-primary-foreground/75">Cần giải quyết từng bước</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Point 2 */}
          <div className="bg-primary-foreground/5 border border-primary-foreground/15 rounded-sm p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-accent/20 flex items-center justify-center">
                <Repeat className="w-6 h-6 text-accent" />
              </div>
              <div className="space-y-3" style={{width: "100%"}}>
                <h3 className="font-serif text-xl font-semibold text-primary-foreground">
                  2. Linh hoạt về phương pháp
                </h3>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 md:gap-6 max-w-3xl mx-auto">
                  <div className="bg-primary-foreground/10 rounded-sm p-4 text-center w-full md:max-w-sm md:justify-self-end" style={{height: "100%", alignContent: "center"}}>
                    <p className="text-sm text-primary-foreground/75" >Từ:</p>
                    <p className="font-semibold text-primary-foreground mt-1">Bạo lực cách mạng</p>
                  </div>
                  <span className="text-accent text-2xl font-bold hidden md:block justify-self-center leading-none">&rarr;</span>
                  <span className="text-accent text-2xl font-bold md:hidden justify-self-center leading-none">&darr;</span>
                  <div className="bg-primary-foreground/10 rounded-sm p-4 text-center w-full md:max-w-sm md:justify-self-start">
                    <p className="text-sm text-primary-foreground/75">Sang:</p>
                    <p className="font-semibold text-primary-foreground mt-1">Đấu tranh chính trị công khai</p>
                    <p className="font-semibold text-primary-foreground">Đấu tranh nghị trường</p>
                    <p className="font-semibold text-primary-foreground">Đấu tranh hợp pháp</p>
                  </div>
                </div>
                <div className="bg-accent/20 border border-accent/30 rounded-sm p-3 text-center mt-3 pulse-on-reveal">
                  <p className="text-sm font-semibold text-accent">
                    Mục tiêu không đổi, phương pháp thay đổi.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Point 3 */}
          <div className="bg-primary-foreground/5 border border-primary-foreground/15 rounded-sm p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-accent/20 flex items-center justify-center">
                <Globe className="w-6 h-6 text-accent" />
              </div>
              <div className="space-y-3" style={{width: "100%"}}>
                <h3 className="font-serif text-xl font-semibold text-primary-foreground">
                  3. Nắm bắt thời cơ quốc tế
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  Đảng đã vận dụng đúng tinh thần:
                </p>
                <blockquote className="border-l-4 border-accent pl-4 italic text-primary-foreground/85 font-serif text-lg">
                  {'"Cách mạng Việt Nam là bộ phận của cách mạng thế giới"'}
                </blockquote>
                <p className="text-sm text-primary-foreground/60">
                  Session 5 &mdash; Phù hợp với chủ trương Mặt trận Nhân dân của Quốc tế Cộng sản.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
