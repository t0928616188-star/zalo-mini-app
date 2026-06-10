import React, { useState } from "react";
import { Page, Icon, Text, Box, Button } from "zmp-ui"; // Đã gỡ Swiper để chống lỗi mất giao diện
import { openChat, openWebview, getPhoneNumber } from "zmp-sdk/apis";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState("home");

  // ĐIỀN LINK ẢNH LOGO LINHKIENVIETFONES CỦA ANH VÀO ĐÂY
  const LOGO_LKVF = "https://placehold.co/200x200/003366/FFFFFF?text=LKVF"; 

  const handleOpenWebsite = async () => {
    try { await openWebview({ url: "https://linhkienvietfones.vn/" }); } 
    catch (error) { console.error(error); }
  };

  const handleOpenChat = async (tinNhan) => {
    try { await openChat({ type: "oa", id: "3890796353057858764", message: tinNhan }); } 
    catch (error) { console.error(error); }
  };

  const handleRequestPhone = async () => {
    try {
      await getPhoneNumber({
        success: (data) => { console.log("Token SĐT: ", data.token); },
        fail: (error) => { console.error("Lỗi SĐT: ", error); }
      });
    } catch (error) { console.error(error); }
  };

  const quickActions = [
    { id: "q1", label: "Hóa đơn", icon: "zi-list-1", message: "Kiểm tra hóa đơn" },
    { id: "q2", label: "Chat với CSKH", icon: "zi-chat", message: "Tôi cần hỗ trợ kỹ thuật" },
    { id: "q3", label: "Quản lý dịch vụ", icon: "zi-setting", message: "Quản lý dịch vụ" },
  ];

  const services = [
    { id: "s1", label: "Linh kiện", img: "https://placehold.co/100x100/4F46E5/FFFFFF?text=LK" },
    { id: "s2", label: "Sửa chữa", img: "https://placehold.co/100x100/10B981/FFFFFF?text=SC" },
    { id: "s3", label: "Mạch PCB", img: "https://placehold.co/100x100/F59E0B/FFFFFF?text=PCB" },
    { id: "s4", label: "Máy móc", img: "https://placehold.co/100x100/EF4444/FFFFFF?text=MM" },
    { id: "s5", label: "Khuyến mãi", img: "https://placehold.co/100x100/EC4899/FFFFFF?text=KM" },
    { id: "s6", label: "Website", img: "https://placehold.co/100x100/06B6D4/FFFFFF?text=WEB" },
    { id: "s7", label: "Vận chuyển", img: "https://placehold.co/100x100/8B5CF6/FFFFFF?text=VC" },
    { id: "s8", label: "Tất cả", img: "https://placehold.co/100x100/64748B/FFFFFF?text=ALL" },
  ];

  const hotDeals = [
    { id: 1, img: "https://placehold.co/400x150/FF7E00/FFFFFF?text=Banner+Uu+Dai+1" },
    { id: 2, img: "https://placehold.co/400x150/10B981/FFFFFF?text=Banner+Uu+Dai+2" },
    { id: 3, img: "https://placehold.co/400x150/3B82F6/FFFFFF?text=Banner+Uu+Dai+3" },
  ];

  const scrollItems = [
    { id: 1, title: "Màn hình", img: "https://placehold.co/100x100/E2E8F0/475569?text=SP" },
    { id: 2, title: "Pin, Sạc", img: "https://placehold.co/100x100/E2E8F0/475569?text=SP" },
    { id: 3, title: "Kính, Cáp", img: "https://placehold.co/100x100/E2E8F0/475569?text=SP" },
    { id: 4, title: "Khò, Hàn", img: "https://placehold.co/100x100/E2E8F0/475569?text=SP" },
    { id: 5, title: "Vỏ máy", img: "https://placehold.co/100x100/E2E8F0/475569?text=SP" },
  ];

  return (
    // Tăng khoảng trống đáy lên pb-40 để các ô không bị thanh menu che mất
    <Page className="page bg-gray-100 pb-40">
      
      {/* HEADER */}
      <Box className="bg-gradient-to-b from-blue-600 to-blue-400 pt-10 pb-24 px-4 rounded-b-3xl active:opacity-80" onClick={handleRequestPhone}>
        <Box className="flex items-center">
          <img src={LOGO_LKVF} className="w-10 h-10 rounded-full bg-white object-cover mr-3 shadow-sm border-2 border-white" alt="Logo LKVF" />
          <Text size="xLarge" className="font-bold text-white">Linhkienvietfones.vn xin chào</Text>
        </Box>
      </Box>

      {/* THẺ HỖ TRỢ CHÍNH THỨC */}
      <Box className="bg-white rounded-2xl mx-4 p-4 shadow-sm -mt-16 relative z-10">
        <Box className="flex items-center bg-gray-50 p-2 rounded-xl mb-5 border border-gray-100">
          <img src={LOGO_LKVF} className="w-6 h-6 mr-2 rounded-full object-cover" alt="Logo LKVF" />
          <Text size="small" className="text-gray-700 font-medium">Kênh hỗ trợ chính thức của Linhkienvietfones.vn</Text>
        </Box>
        <Box className="flex justify-between mb-5">
          {quickActions.map((item) => (
            <Box key={item.id} className="flex flex-col items-center justify-start w-1/3 active:opacity-50" onClick={() => handleOpenChat(item.message)}>
              <Box className="w-12 h-12 flex items-center justify-center mb-2">
                <Icon icon={item.icon} size={28} className="text-blue-600" />
              </Box>
              <Text size="xSmall" className="text-center text-gray-700">{item.label}</Text>
            </Box>
          ))}
        </Box>
        <Button fullWidth variant="primary" className="bg-blue-500 rounded-xl font-bold" onClick={() => handleOpenChat("Tôi cần hỗ trợ nhanh!")}>
          Hỗ trợ nhanh
        </Button>
      </Box>

      {/* XÁC NHẬN QUYỀN */}
      <Box className="bg-white rounded-2xl mx-4 mt-4 p-4 flex items-center shadow-sm active:bg-gray-50" onClick={handleRequestPhone}>
        <Box className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-3">
          <Icon icon="zi-shield-solid" className="text-blue-500" size={24} />
        </Box>
        <Box className="flex-1">
          <Text className="font-bold text-gray-800 text-sm">Xác nhận quyền truy cập</Text>
          <Text className="text-gray-500 text-xs mt-1 leading-tight">Linhkienvietfones cần quyền truy cập số điện thoại để hiển thị thông tin dịch vụ</Text>
        </Box>
        <Icon icon="zi-chevron-right" className="text-gray-400" />
      </Box>

      {/* LƯỚI DỊCH VỤ */}
      <Box className="bg-white rounded-2xl mx-4 mt-4 pt-0 shadow-sm overflow-hidden">
        <Box className="bg-gradient-to-r from-blue-400 to-blue-500 py-2">
          <Text className="text-white font-bold text-center text-sm">ĐĂNG KÝ DỊCH VỤ</Text>
        </Box>
        <Box className="grid grid-cols-4 gap-y-6 gap-x-2 p-4">
          {services.map((item) => (
            <Box key={item.id} className="flex flex-col items-center justify-start active:opacity-50" onClick={handleOpenWebsite}>
              <img src={item.img} alt={item.label} className="w-12 h-12 rounded-2xl mb-2 object-cover" />
              <Text size="xxSmall" className="text-center text-gray-700 leading-tight">{item.label}</Text>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ========================================================== */}
      {/* ƯU ĐÃI HOT (ĐÃ SỬA THÀNH VUỐT NGANG, CHỐNG LỖI MẤT Ô) */}
      {/* ========================================================== */}
      <Box className="mt-6">
        <Box className="flex justify-between items-center px-4 mb-3">
          <Text size="large" className="font-bold text-gray-800">Ưu đãi hot</Text>
        </Box>
        <Box className="flex overflow-x-auto px-4 pb-4 space-x-4" style={{ scrollbarWidth: 'none' }}>
          {hotDeals.map((deal) => (
            <img 
              key={deal.id} 
              src={deal.img} 
              className="w-72 h-32 object-cover rounded-xl shadow-sm flex-shrink-0 active:opacity-80" 
              onClick={handleOpenWebsite} 
              alt="Khuyến mãi"
            />
          ))}
        </Box>
      </Box>

      {/* ========================================================== */}
      {/* DÀNH CHO BẠN (VUỐT NGANG) */}
      {/* ========================================================== */}
      <Box className="mt-2 mb-12">
        <Box className="flex justify-between items-center px-4 mb-3">
          <Text size="large" className="font-bold text-gray-800">Dành cho bạn</Text>
        </Box>
        <Box className="flex overflow-x-auto px-4 pb-4 space-x-3" style={{ scrollbarWidth: 'none' }}>
          {scrollItems.map((item) => (
            <Box key={item.id} className="w-24 flex-shrink-0 bg-white p-2 rounded-xl shadow-sm flex flex-col items-center active:opacity-50" onClick={handleOpenWebsite}>
              <img src={item.img} className="w-14 h-14 rounded-lg mb-2 object-cover" />
              <Text size="xxSmall" className="text-center text-gray-700 mt-2">{item.title}</Text>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ========================================================================= */}
      {/* THANH ĐIỀU HƯỚNG DƯỚI CÙNG (CÓ ICON TAI NGHE KÈM KHUNG CHAT BÊN TRONG) */}
      {/* ========================================================================= */}
      <div className="fixed bottom-0 left-0 w-full z-[9999]">
        
        {/* Dải màu trang trí */}
        <div className="absolute top-0 left-0 w-full h-6 flex z-0">
          <div className="w-1/2 bg-gradient-to-r from-red-500 to-orange-400 rounded-tl-2xl"></div>
          <div className="w-1/2 bg-gradient-to-r from-blue-600 to-pink-500 rounded-tr-2xl"></div>
        </div>

        {/* Nền thanh menu */}
        <div className="relative mt-2 bg-white w-full rounded-t-3xl shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-10" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          
          {/* NÚT TAI NGHE + KHUNG CHAT (VẼ BẰNG SVG GIỐNG FPT) */}
          <div 
            className="absolute left-1/2 -translate-x-1/2 -top-7 w-[60px] h-[60px] bg-gradient-to-b from-blue-400 to-blue-600 rounded-full border-[5px] border-white shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            onClick={() => handleOpenChat("Chào shop, tôi cần hỗ trợ!")}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Vòng tai nghe bên ngoài */}
              <path d="M12 2C6.48 2 2 6.48 2 12v4c0 1.1.9 2 2 2h2v-7H4c0-4.41 3.59-8 8-8s8 3.59 8 8h-2v7h2c1.1 0 2-.9 2-2v-4c0-5.52-4.48-10-10-10zm6 16h-2v-7h4v5c0 1.1-.9 2-2 2zM6 18H4v-5h4v7H6v-2z" fill="white"/>
              {/* Khung tin nhắn bên trong */}
              <path d="M12 7c-2.76 0-5 2.24-5 5 0 1.34.52 2.56 1.36 3.45l-.66 2.02 2.06-.67c.7.27 1.45.42 2.24.42 2.76 0 5-2.24 5-5s-2.24-5-5-5z" fill="white"/>
            </svg>
          </div>

          {/* CHIA 5 Ô BẰNG FLEX 1 */}
          <div style={{ display: 'flex', width: '100%', height: '60px', paddingBottom: '4px' }}>
            
            {/* 1. Trang chủ */}
            <div 
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', paddingTop: '8px' }}
              onClick={() => setActiveTab("home")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={activeTab === "home" ? "text-blue-600" : "text-gray-400"}>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <span className={`text-[10px] mt-1 ${activeTab === "home" ? "text-blue-600 font-bold" : "text-gray-500"}`}>Trang chủ</span>
            </div>
            
            {/* 2. Danh mục */}
            <div 
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', paddingTop: '8px' }}
              onClick={() => setActiveTab("category")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={activeTab === "category" ? "text-blue-600" : "text-gray-400"}>
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              <span className={`text-[10px] mt-1 ${activeTab === "category" ? "text-blue-600 font-bold" : "text-gray-500"}`}>Danh mục</span>
            </div>
            
            {/* 3. Hỗ trợ */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: '2px' }}>
               <span className="text-[10px] text-gray-500">Hỗ trợ</span>
            </div>

            {/* 4. Giỏ hàng */}
            <div 
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', paddingTop: '8px' }}
              onClick={() => setActiveTab("cart")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={activeTab === "cart" ? "text-blue-600" : "text-gray-400"}>
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className={`text-[10px] mt-1 ${activeTab === "cart" ? "text-blue-600 font-bold" : "text-gray-500"}`}>Giỏ hàng</span>
            </div>
            
            {/* 5. Thành viên */}
            <div 
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', paddingTop: '8px' }}
              onClick={() => setActiveTab("profile")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={activeTab === "profile" ? "text-blue-600" : "text-gray-400"}>
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span className={`text-[10px] mt-1 ${activeTab === "profile" ? "text-blue-600 font-bold" : "text-gray-500"}`}>Thành viên</span>
            </div>

          </div>
        </div>
      </div>

    </Page>
  );
};

export default HomePage;