/* DANH SÁCH LIÊN KẾT — sửa ở đây là trang tự đổi.
   Mỗi dòng:
     ma        : đuôi link ngắn → link-thay-phong.vercel.app/<ma>  (chữ thường, không dấu)
     ten, mo_ta: chữ hiện trên nút
     url       : link đi tới. Khi anh có LINK GIỚI THIỆU (affiliate) thì dán vào đây thay link gốc.
     gioi_thieu: true khi url là link giới thiệu (hiện nhãn "Link giới thiệu")
     hien      : false = tạm ẩn (công cụ chưa dùng thử / chưa duyệt)
     video     : (tuỳ chọn) danh sách video mẫu làm bằng công cụ đó, hiện ngay dưới nút
*/
window.LIEN_KET = {
  ten: "Nhật Phong AI",
  mo_ta: "AI cho quý thầy cô · App, công cụ và hướng dẫn Nhật Phong AI dùng mỗi ngày",
  mang_xa_hoi: [
    { ten: "Facebook", url: "https://www.facebook.com/truongng.nhatphong/" },
    { ten: "TikTok", url: "https://www.tiktok.com/@nhatphong.lifeflow" },
    { ten: "YouTube", url: "https://www.youtube.com/channel/UClFNpnhKqdDVaJ-xwKxAbTA" },
    { ten: "Nhóm Zalo", url: "https://zalo.me/g/bpdaphoeyvvg4xaaafax" }
  ],
  nhom: [
    {
      ten: "App Nhật Phong AI",
      ds: [
        { ma: "poster", ten: "Studio Poster Sản Phẩm", mo_ta: "1 ảnh sản phẩm → 10 poster bán hàng", url: "https://studio-poster-san-pham.vercel.app", icon: "🛍️" },
        { ma: "anh", ten: "Studio Ảnh Thương Hiệu", mo_ta: "Ảnh có tiêu đề đẹp cho bài đăng", url: "https://studio-anh-thuong-hieu.vercel.app", icon: "🖼️" },
        { ma: "thiep", ten: "Studio Thiệp Mời", mo_ta: "Thiệp mời sự kiện có ảnh khách mời", url: "https://studio-thiep-moi.vercel.app", icon: "💌" },
        { ma: "cong-ai", ten: "Cổng AI Nhật Phong", mo_ta: "Tất cả app AI cho giáo viên", url: "https://cong-ai-thay-phong.vercel.app", icon: "🚪" }
      ]
    },
    {
      ten: "Công cụ AI đang dùng",
      ds: [
        { ma: "higgsfield", ten: "Higgsfield", mo_ta: "Tạo video và ảnh AI điện ảnh, thay mặt nhân vật", url: "https://higgsfield.ai?fpr=nhat-phong-c66a3e", gioi_thieu: true, icon: "🎬",
          video: [{ src: "video/higgsfield-uyen-nhi.mp4", anh: "video/higgsfield-uyen-nhi.jpg", ten: "Thay mặt nhân vật vào video mẫu" },
                  { src: "video/higgsfield-cap-doi.mp4", anh: "video/higgsfield-cap-doi.jpg", ten: "Video quảng cáo Giáng sinh" }] },
        { ma: "topview", ten: "TopView", mo_ta: "Video quảng cáo AI từ link sản phẩm, avatar nói", url: "https://www.topview.ai", gioi_thieu: false, icon: "📺" },
        { ma: "capcut", ten: "CapCut", mo_ta: "Dựng video, phụ đề tự động", url: "https://www.capcut.com", gioi_thieu: false, icon: "✂️" },
        { ma: "elevenlabs", ten: "ElevenLabs", mo_ta: "Giọng đọc AI tự nhiên", url: "https://elevenlabs.io", gioi_thieu: false, icon: "🎙️" },
        { ma: "canva", ten: "Canva", mo_ta: "Thiết kế slide, ảnh, poster", url: "https://www.canva.com", gioi_thieu: false, icon: "🎨" }
      ]
    },
    {
      ten: "Công cụ AI mới (đang dùng thử)",
      ds: [
        { ma: "vidseries", ten: "Vidseries", mo_ta: "Tự làm video ngắn AI cho mạng xã hội", url: "https://vidseries.com/?aff=wpNZwyx", gioi_thieu: true, icon: "📱" },
        { ma: "reelforge", ten: "ReelForge AI", mo_ta: "Video ngắn từ chủ đề/kịch bản, có giọng + phụ đề", url: "https://reelforgeai.io/?aff=vwpoSwA", gioi_thieu: true, icon: "🎞️" },
        { ma: "eziclip", ten: "Eziclip", mo_ta: "Trình dựng video cho AI agent", url: "https://www.eziclip.com", gioi_thieu: false, hien: false /* Affitor: dang cho Eziclip duyet 01/12 */, icon: "🤖" },
        { ma: "makebook", ten: "Makebook", mo_ta: "Viết và xuất bản ebook bằng AI", url: "https://www.makebook.fr/?via=RKoOv6F", gioi_thieu: true, icon: "📘" }
      ]
    }
  ]
};
