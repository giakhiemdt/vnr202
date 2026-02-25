import { SectionWrapper } from "./section-wrapper"
import { Handshake, TrendingUp, Scale } from "lucide-react"

export function Section6LienHe() {
  return (
    <SectionWrapper id="lien-he" sectionNumber="VI" title={'Liên hệ hiện nay: "Nắm bắt thời cơ – Linh hoạt trong phương pháp"'} variant="accent">
      <div className="space-y-4" data-stagger>
        <p className="text-foreground/85 leading-relaxed mb-8">
          Tinh thần 1936&ndash;1939 còn nguyên giá trị trong bối cảnh hiện nay:
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Doi ngoai */}
          <div className="bg-card border border-border rounded-sm p-6">
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
              <Handshake className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
              1. Trong đối ngoại
            </h3>
            <ul className="space-y-3 text-foreground/85 text-sm">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Chủ động hội nhập.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Đa phương hóa.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Tránh đối đầu cực đoan.</span>
              </li>
            </ul>
          </div>

          {/* Kinh te */}
          <div className="bg-card border border-border rounded-sm p-6">
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
              2. Trong phát triển kinh tế
            </h3>
            <ul className="space-y-3 text-foreground/85 text-sm">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Chuyển đổi mô hình tăng trưởng.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Tận dụng cơ hội từ chuyển dịch chuỗi cung ứng toàn cầu.</span>
              </li>
            </ul>
          </div>

          {/* Quan tri */}
          <div className="bg-card border border-border rounded-sm p-6">
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
              <Scale className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
              3. Trong quản trị xã hội
            </h3>
            <ul className="space-y-3 text-foreground/85 text-sm">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Mở rộng dân chủ trong khuôn khổ pháp luật.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>Kết hợp phát triển kinh tế với ổn định chính trị.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
