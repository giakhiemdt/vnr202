import { SectionWrapper } from "./section-wrapper"
import { ImagePlaceholder } from "./image-placeholder"
import { ShieldCheck, Target, Zap } from "lucide-react"

export function Section4PhuHop() {
  return (
    <SectionWrapper id="phu-hop" sectionNumber="IV" title="Vì sao lựa chọn con đường dân chủ là phù hợp?" variant="accent">
      <div className="space-y-12" data-stagger>
        {/* Reason 1 */}
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-3 space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  1. Tương quan lực lượng chưa cho phép giành chính quyền
                </h3>
              </div>
            </div>
            <div className="ml-16 space-y-3 text-foreground/90 leading-relaxed">
              <p>Sau 1931:</p>
              <ul className="space-y-2">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Đảng bị <strong>khủng bố trắng</strong>.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Hầu hết tổ chức bị tan rã (Session 5).</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Cán bộ bị bắt, hy sinh.</span>
                </li>
              </ul>
              <div className="bg-card border-l-4 border-primary p-4 rounded-r-sm">
                <p className="text-sm font-medium text-foreground italic">
                  Nếu tiếp tục khởi nghĩa vũ trang ngay lập tức, sẽ rơi vào thế bị tiêu diệt.
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <ImagePlaceholder
              caption="Phong trào Xô viết Nghệ-Tĩnh bị đàn áp"
              src="/Phong trào Xô viết Nghệ-Tĩnh bị đàn áp.jpg"
              alt="Phong trào Xô viết Nghệ-Tĩnh bị đàn áp"
              aspectRatio="video"
            />
          </div>
        </div>

        {/* Reason 2 */}
        <div className="bg-card border border-border rounded-sm p-6 md:p-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                2. Tận dụng được không gian hợp pháp
              </h3>
            </div>
          </div>
          <div className="ml-16 space-y-3 text-foreground/90 leading-relaxed">
            <p>Chính phủ Mặt trận Nhân dân Pháp mở ra cơ hội:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
              {[
                "Đấu tranh công khai",
                "Tuyên truyền sâu rộng",
                "Phát triển lực lượng",
                "Đào tạo cán bộ",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-secondary text-center py-3 px-2 rounded-sm text-sm font-medium text-secondary-foreground"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="bg-secondary border-l-4 border-accent p-4 rounded-r-sm mt-4">
              <p className="text-sm font-medium text-foreground italic">
                {'Đây là "khoảng lặng chiến lược" để tích lũy lực lượng.'}
              </p>
            </div>
          </div>
        </div>

        {/* Reason 3 */}
        <div className="bg-card border border-border rounded-sm p-6 md:p-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                3. Chuẩn bị cho bước nhảy vọt sau này
              </h3>
            </div>
          </div>
          <div className="ml-16 space-y-3 text-foreground/90 leading-relaxed">
            <p>Phong trào 1936&ndash;1939:</p>
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                <span>Rèn luyện quần chúng đấu tranh chính trị.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                <span>Mở rộng ảnh hưởng của Đảng.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                <span>Tạo cơ sở để khi <strong>thời cơ 1945</strong> đến, quần chúng sẵn sàng đứng lên.</span>
              </li>
            </ul>
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-sm mt-4">
              <p className="text-sm font-semibold text-primary text-center">
                Nếu không có giai đoạn dân chủ này, Cách mạng Tháng Tám sẽ thiếu nền tảng quần chúng rộng lớn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
