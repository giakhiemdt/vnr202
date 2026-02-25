import { SectionWrapper } from "./section-wrapper"
import { ImagePlaceholder } from "./image-placeholder"
import { ArrowRight } from "lucide-react"

export function Section3TuDuy() {
  return (
    <SectionWrapper id="tu-duy" sectionNumber="III" title="Sự thay đổi trong tư duy chiến lược của Đảng">
      <div className="space-y-16" data-stagger>
        {/* 1. Muc tieu */}
        <div>
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
            {'1. Từ mục tiêu trực tiếp "đánh đổ đế quốc" sang nhiệm vụ trước mắt'}
          </h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Truoc */}
            <div className="bg-card border border-border rounded-sm p-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-muted text-muted-foreground rounded-sm mb-4">
                Cương lĩnh 2/1930
              </span>
              <blockquote className="font-serif italic text-foreground border-l-4 border-primary pl-4">
                {'"Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến"'}
              </blockquote>
              <p className="text-sm text-muted-foreground mt-2">Session 4</p>
            </div>

            {/* Sau */}
            <div className="bg-card border-2 border-primary rounded-sm p-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-primary text-primary-foreground rounded-sm mb-4">
                Giai đoạn 1936&ndash;1939
              </span>
              <div className="space-y-2 text-foreground/90">
                <p className="font-semibold">Kẻ thù trước mắt:</p>
                <p>Bọn phản động thuộc địa và tay sai phát xít</p>
                <p className="font-semibold mt-3">Nhiệm vụ cấp bách:</p>
                <ul className="space-y-1 ml-4">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>Chống phát xít</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>Chống chiến tranh</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>Đòi tự do, dân sinh, dân chủ</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-secondary border border-border rounded-sm p-4 text-center">
            <p className="text-sm font-medium text-foreground">
              Đây là sự <strong className="text-primary">điều chỉnh thứ tự nhiệm vụ</strong>, không phải thay đổi mục tiêu cuối cùng.
            </p>
          </div>
        </div>

        {/* 2. Phuong phap */}
        <div>
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
            2. Thay đổi phương pháp đấu tranh
          </h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-card border border-border rounded-sm p-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-muted text-muted-foreground rounded-sm mb-4">
                Luận cương 10/1930
              </span>
              <blockquote className="font-serif italic text-foreground border-l-4 border-muted-foreground pl-4">
                {'"Võ trang bạo động", "phải theo khuôn phép nhà binh"'}
              </blockquote>
              <p className="text-sm text-muted-foreground mt-2">Session 5</p>
            </div>

            <div className="bg-card border-2 border-primary rounded-sm p-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-primary text-primary-foreground rounded-sm mb-4">
                1936&ndash;1939
              </span>
              <p className="font-semibold text-foreground mb-3">Đấu tranh hợp pháp và nửa hợp pháp:</p>
              <div className="grid grid-cols-2 gap-2">
                {["Đông Dương Đại hội", "Báo chí công khai", "Mít tinh, hội họp", "Gửi dân nguyện"].map(
                  (item) => (
                    <div
                      key={item}
                      className="bg-secondary text-secondary-foreground text-sm px-3 py-2 rounded-sm text-center font-medium"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="bg-secondary border border-border rounded-sm p-4 text-center">
            <p className="text-sm font-medium text-foreground">
              {'Bước phát triển quan trọng: Từ "đấu tranh bí mật – khởi nghĩa" sang '}
              <strong className="text-primary">{'"đấu tranh chính trị rộng rãi"'}</strong>.
            </p>
          </div>
        </div>

        {/* 3. Mat tran */}
        <div>
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
            3. Mở rộng mặt trận đoàn kết
          </h3>

          <div className="grid md:grid-cols-2 gap-8 mb-6">
            <div className="space-y-4 text-foreground/90 leading-relaxed">
              <p>
                Nếu giai đoạn đầu, lực lượng cách mạng chủ yếu là <strong>công &ndash; nông</strong> (Session 4), 
                thì 1936&ndash;1939 đã mở rộng đáng kể:
              </p>

              <div className="space-y-3">
                <p className="font-semibold text-foreground">Thành lập:</p>
                <p>Mặt trận Thống nhất Nhân dân Phản đế Đông Dương</p>
                <p className="text-muted-foreground flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> Sau đổi thành: <strong className="text-foreground">Mặt trận Dân chủ Đông Dương</strong>
                </p>
              </div>

              <div className="space-y-2 mt-4">
                <p className="font-semibold text-foreground">Tập hợp:</p>
                <div className="flex flex-wrap gap-2">
                  {["Công nhân", "Nông dân", "Tiểu tư sản", "Tư sản dân tộc", "Địa chủ vừa và nhỏ"].map(
                    (item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 bg-card border border-border text-sm rounded-sm text-foreground"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            <ImagePlaceholder
              caption="Phong trào Đông Dương Đại hội, 1936"
              src="/Phong trào Đông Dương Đại hội, 1936.webp"
              alt="Phong trào Đông Dương Đại hội năm 1936"
              aspectRatio="video"
            />
          </div>

          <div className="bg-secondary border border-border rounded-sm p-4 text-center">
            <p className="text-sm font-medium text-foreground">
              Đây là sự điều chỉnh để xây dựng <strong className="text-primary">mặt trận rộng rãi nhất có thể</strong>.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
