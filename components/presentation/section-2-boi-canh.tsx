import { SectionWrapper } from "./section-wrapper"
import { ImagePlaceholder } from "./image-placeholder"

export function Section2BoiCanh() {
  return (
    <SectionWrapper id="boi-canh" sectionNumber="II" title="Bối cảnh lịch sử 1936&ndash;1939" variant="accent">
      <div className="space-y-12" data-stagger>
        {/* Tinh hinh the gioi */}
        <div>
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
            1. Tình hình thế giới
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 text-foreground/90 leading-relaxed">
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Chủ nghĩa phát xít trỗi dậy ở <strong>Đức, Ý, Nhật</strong>.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Phong trào chống phát xít lan rộng trên toàn thế giới.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>
                    <strong>Đại hội VII Quốc tế Cộng sản (1935)</strong> chủ trương thành lập
                    Mặt trận Nhân dân chống phát xít.
                  </span>
                </li>
              </ul>
              <div className="bg-card border-l-4 border-primary p-4 rounded-r-sm">
                <p className="text-sm font-medium text-foreground italic">
                  Đây là bước điều chỉnh chiến lược quốc tế rất quan trọng.
                </p>
              </div>
            </div>
            <ImagePlaceholder
              caption="Đại hội VII Quốc tế Cộng sản, 1935"
              src="/Đại hội VII Quốc tế Cộng sản, 1935.jpg"
              alt="Đại hội VII Quốc tế Cộng sản năm 1935"
              aspectRatio="video"
            />
          </div>
        </div>

        {/* Tinh hinh nuoc Phap */}
        <div>
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
            2. Tình hình nước Pháp
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <ImagePlaceholder
              caption="Chính phủ Mặt trận Nhân dân Pháp, 1936"
              src="/Chính phủ Mặt trận Nhân dân Pháp, 1936.png"
              alt="Chính phủ Mặt trận Nhân dân Pháp năm 1936"
              aspectRatio="video"
            />
            <div className="space-y-4 text-foreground/90 leading-relaxed">
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>
                    Năm 1936, <strong>Chính phủ Mặt trận Nhân dân Pháp</strong> lên cầm quyền.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Có xu hướng nới lỏng một số chính sách thuộc địa.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <span>Cho phép mở rộng một số quyền dân chủ nhất định.</span>
                </li>
              </ul>
              <div className="bg-card border-l-4 border-accent p-4 rounded-r-sm">
                <p className="text-sm font-medium text-foreground italic">
                  Đây là khoảng trống chính trị hiếm hoi trong chế độ thuộc địa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
