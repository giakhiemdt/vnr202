import { SectionWrapper } from "./section-wrapper"

export function Section1MoDau() {
  return (
    <SectionWrapper id="mo-dau" sectionNumber="I" title="Mở đầu vấn đề">
      <div className="space-y-6 text-foreground/90 leading-relaxed" data-stagger>
        <p className="text-lg">
          Sau cao trào cách mạng 1930&ndash;1931 và phong trào khôi phục 1932&ndash;1935, cách mạng
          Việt Nam bước vào một giai đoạn mới.
        </p>

        <p>
          Theo bố cục giáo trình <span className="font-semibold">(Session 5, mục &ldquo;Phong trào dân chủ 1936&ndash;1939&rdquo;)</span>, 
          Đảng Cộng sản Đông Dương đã chuyển từ <strong className="text-primary">đấu tranh vũ trang trực diện</strong> sang 
          phong trào <strong className="text-primary">dân chủ, dân sinh, dân quyền</strong>.
        </p>

        <div className="bg-card border border-border rounded-sm p-6 md:p-8 mt-8">
          <p className="font-serif text-lg font-semibold text-foreground mb-4">Câu hỏi đặt ra:</p>
          <div className="space-y-4">
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">1</span>
              <p className="text-foreground/90 pt-1">
                {'Đây có phải là sự "thoái lui" không?'}
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">2</span>
              <p className="text-foreground/90 pt-1">
                Hay đó là một biểu hiện của sự <strong>trưởng thành về tư duy chiến lược</strong>?
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
