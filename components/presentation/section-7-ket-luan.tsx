export function Section7KetLuan() {
  return (
    <section id="ket-luan" data-reveal className="reveal-section py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-sm font-medium tracking-widest uppercase text-primary">
            Phần VII
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 text-balance text-foreground">
            Kết luận
          </h2>
          <div className="w-16 h-0.5 mt-4 bg-primary" />
        </div>

        <div className="space-y-8 text-foreground/90 leading-relaxed" data-stagger>
          <div className="bg-card border border-border rounded-sm p-6 md:p-8">
            <p className="font-serif text-lg font-semibold text-foreground mb-4">
              Chủ trương dân chủ 1936&ndash;1939:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-primary font-bold text-lg">&times;</span>
                <span className="text-foreground/80">Không phải là sự từ bỏ cách mạng.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-primary font-bold text-lg">&times;</span>
                <span className="text-foreground/80">Không phải là thỏa hiệp.</span>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <span className="text-accent font-bold text-lg">✓</span>
                <span className="text-foreground font-semibold">
                  Mà là một bước điều chỉnh chiến lược thể hiện bản lĩnh chính trị độc lập, tự chủ và sáng tạo của Đảng.
                </span>
              </div>
            </div>
          </div>

          <div className="bg-primary text-primary-foreground rounded-sm p-8 md:p-10 text-center pulse-on-reveal">
            <blockquote className="font-serif text-xl md:text-2xl italic leading-relaxed max-w-2xl mx-auto text-balance">
              {'"Nếu năm 1930 là thời điểm xác lập con đường, thì năm 1936 là minh chứng cho khả năng đi trên con đường đó bằng nhiều nhịp bước khác nhau."'}
            </blockquote>
          </div>

          <div className="text-center py-4">
            <p className="font-serif text-lg italic text-muted-foreground text-pretty">
              Cách mạng không chỉ cần lòng dũng cảm, mà còn cần trí tuệ biết chờ đợi đúng thời khắc.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
