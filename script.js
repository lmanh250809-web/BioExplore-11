// script.js – Điều khiển popup, tìm kiếm, lọc, dark mode và dữ liệu các chủ đề (tiếng Việt)

(function() {
  "use strict";

  // ----- Các phần tử DOM -----
  const modal = document.getElementById('topicModal');
  const overlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('closeModalBtn');
  const topicCards = document.querySelectorAll('.topic-card');

  // ----- TÌM KIẾM & LỌC -----
  const searchInput = document.getElementById('searchInput');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFilter = 'all';

  function filterCards() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.topic-card');
    
    cards.forEach(card => {
      const category = card.dataset.category;
      const title = card.querySelector('.card-title').textContent.toLowerCase();
      const tag = card.querySelector('.card-tag').textContent.toLowerCase();
      const desc = card.querySelector('.card-desc').textContent.toLowerCase();
      
      const matchCategory = (currentFilter === 'all' || category === currentFilter);
      const matchSearch = searchTerm === '' || 
                          title.includes(searchTerm) || 
                          tag.includes(searchTerm) || 
                          desc.includes(searchTerm);
      
      card.style.display = (matchCategory && matchSearch) ? '' : 'none';
    });
  }

  searchInput.addEventListener('input', filterCards);
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      filterCards();
    });
  });

  // ----- DARK MODE -----
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;
  
  if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
  }
  
  darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
      localStorage.setItem('darkMode', 'enabled');
      darkModeToggle.textContent = '☀️';
    } else {
      localStorage.setItem('darkMode', 'disabled');
      darkModeToggle.textContent = '🌙';
    }
  });

  // ----- Hàm đóng modal -----
  function closeModal() {
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ----- Hàm mở modal với dữ liệu chủ đề -----
  function openModal(topicKey) {
    const topicData = topicDatabase[topicKey];
    if (!topicData) return;

    modalTitle.textContent = topicData.title;
    modalBody.innerHTML = topicData.htmlContent;

    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // ----- Gán sự kiện click cho các card -----
  document.getElementById('topicGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.topic-card');
    if (!card) return;
    const topic = card.dataset.topic;
    if (topic) openModal(topic);
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => e.stopPropagation());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // ========== DỮ LIỆU CHI TIẾT (6 CHỦ ĐỀ) ==========
  const topicDatabase = {
    // 1. SYNAPSE
    synapse: {
      title: '🧬 Truyền tin thần kinh qua synapse',
      htmlContent: `
        <div class="modal-section">
          <h3>📘 Lý thuyết chi tiết</h3>
          <div class="theory-text">
            <p><strong>Khái niệm:</strong> Synapse (khớp thần kinh) là vị trí tiếp xúc giữa tế bào thần kinh với tế bào thần kinh hoặc tế bào đích (cơ, tuyến).</p>
            <p><strong>Cấu tạo:</strong></p>
            <ul>
              <li><strong>Màng trước synapse:</strong> chứa các túi synaptic (bọc neurotransmitter).</li>
              <li><strong>Khe synapse:</strong> rộng khoảng 20–30 nm.</li>
              <li><strong>Màng sau synapse:</strong> có các thụ thể (receptor) đặc hiệu với chất dẫn truyền.</li>
            </ul>
            <p><strong>Cơ chế truyền tin (7 bước):</strong></p>
            <ol>
              <li>Điện thế hoạt động lan đến chùy synapse.</li>
              <li>Kênh Ca²⁺ mở, ion Ca²⁺ đi vào trong tế bào.</li>
              <li>Túi synaptic hòa màng, giải phóng chất dẫn truyền (neurotransmitter) vào khe.</li>
              <li>Chất dẫn truyền khuếch tán qua khe (chuyển động ngẫu nhiên – diffusion).</li>
              <li>Gắn vào thụ thể trên màng sau → mở kênh ion.</li>
              <li>Tạo ra điện thế sau synapse (hưng phấn hoặc ức chế).</li>
              <li>Kết thúc: enzyme phân hủy hoặc tái hấp thu chất dẫn truyền.</li>
            </ol>
          </div>
        </div>
        <div class="modal-section">
          <h3>🖼️ Hình ảnh minh họa</h3>
          <div class="image-gallery">
            <img src="https://images.openai.com/static-rsc-4/Jwp61ENdbbw5pWhuTGjcrogDEnx9yiIZodDSvUyFzFAHHgtq-v8IQ4PoBSj58i52NR-OFtod9_XVQI62d5UVUash7VD2twOduUxb-WXo1H1OTWXOhORAci7nYk9N5K4_YUu0YU5JBpTRzdKZejYkf9xpH1ZFLwJ_FkXdFZf6Ew5vxfw04yY2k2WVkU9fDmMw?purpose=inline" alt="Cấu trúc synapse" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/QllSlCz-crNWOYt9KnK__HG0C_2d3JAzAHJBMNKW5_D8_LBrszQ_eHOWHZVR686wPGNU2Xrl0P9tzSHuBy0Sd3Gpbq_dNHiotSqME3Di5habAyWbCfnmXcVYM9eTqqF0iw5WApB19j3toD8WP3uTisuFwq1bE-H7d1y9C6d2aAbK98u4rQcp73ZgwdWE_KXm?purpose=fullsize" alt="Quá trình giải phóng chất dẫn truyền" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/cX1whjE_VXyTa_njKMehM5nly1MnjeXraWRPLw3iaISyopVU6DXVhXX0WDAWDGIw6j50-o3WXRTW6CzxMrxVffYdklni-xtDX7lR9o0vY0EEjBRmXEMH3e0JJn5UlTZOFeUp6neDJsYBUh0YyFydcKwPonRoep86Um9laP0EwR6Yg3vjj0_-8VmGJ8RFqaQa?purpose=fullsize" alt="Màng sau và thụ thể" loading="lazy">
          </div>
        </div>
        <div class="modal-section">
          <h3>🎥 Video bài giảng</h3>
          <div class="video-container">
            <iframe src="https://www.youtube.com/embed/RyjD4Qly12E?si=MmQBMdDQvuhJWlLL&amp;start=3" title="Truyền tin qua synapse" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
        <div class="modal-section">
          <h3>🧪 Mô hình 3D tương tác</h3>
          <div class="model-3d-container">
            <iframe src="https://human.biodigital.com/view?id=79v9&lang=en" allowfullscreen></iframe>
          </div>
          <p>🔍 Xoay, zoom khám phá synapse thần kinh. (Nguồn: BioDigital Human)</p>
        </div>
      `
    },

    // 2. KHÍ KHỔNG
    stomata: {
      title: '🌿 Cơ chế đóng mở khí khổng',
      htmlContent: `
        <div class="modal-section">
          <h3>📘 Lý thuyết chi tiết</h3>
          <div class="theory-text">
            <p><strong>Cấu tạo:</strong> Hai tế bào bảo vệ (hình hạt đậu). Thành trong dày hơn thành ngoài.</p>
            <p><strong>Cơ chế mở:</strong></p>
            <ul>
              <li>Bơm H⁺ ra ngoài → màng tế bào bảo vệ tích điện âm.</li>
              <li>K⁺ đi vào trong tế bào bảo vệ (kênh K⁺ mở).</li>
              <li>Nước thẩm thấu vào → tế bào trương nước → thành ngoài dãn nhiều hơn → lỗ khí mở.</li>
            </ul>
            <p><strong>Cơ chế đóng:</strong></p>
            <ul>
              <li>K⁺ bị bơm ra ngoài (hoặc rò rỉ ra).</li>
              <li>Nước đi ra → tế bào xẹp → lỗ khí đóng.</li>
            </ul>
            <p><strong>Vai trò:</strong> Trao đổi khí (CO₂ vào, O₂ ra) và thoát hơi nước, điều hòa nhiệt độ lá.</p>
          </div>
        </div>
        <div class="modal-section">
          <h3>🖼️ Hình ảnh minh họa</h3>
          <div class="image-gallery">
            <img src="https://images.openai.com/static-rsc-4/xB4BSwJXGqXs72cGs53UxqyHwpLvY7aH9ZQ1HPCkZHuZtg6X0n-YCFEHV0uDNhR_d0pV2iZXx-7J48IM5DiM9HR23IjyQk6MnSMMzkIxZHABPQDm4Z-jCe7rAZ357SR4lQlt6gb5NWsUAQih9UOwa8CQGMtFpQM-M80UN13KogY?purpose=inline" alt="Tế bào bảo vệ và lỗ khí" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/Q3zVB7G1G_llPu4pXzPsHvc5nNJ-DeMPLqvwSMN05FafieCg6127_y5PqhRLEsJqL3Qnup7RLvu5Z-uBXkgIe-mbDCI6Jl8uZd1vL1rmFCrUlFKCFfV9YlEDyXLqvtgYqyBh3j_Han2MqPIxqlhevROTLwU_A69XRUBRHgqRr5M6qsWqh9LHh6IjuOBqy7Rj?purpose=inline" alt="Sự đóng mở khí khổng" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/ZtoMH8_Kl2xKzo5_6AcpW3vC2L5B877lHUJ2quQrjzwkNrEykXLqfT39Z9Z3ZQqNhvpYnhHS2d71iicT1rKso6PeATwo-E7O7P2ogTxoDOnSxte4v-X5DXlUFfNcjypRBIrFHVi0FNc0GhxGbhZCEzdN79_rd22an8WI5a7UFaWDwJPmIAd87S5Kh-DNB4gQ?purpose=fullsize" alt="Kính hiển vi khí khổng" loading="lazy">
          </div>
        </div>
        <div class="modal-section">
          <h3>🎥 Video bài giảng</h3>
          <div class="video-container">
            <iframe src="https://www.youtube.com/embed/vVCR_QVsdrM?si=OXvL_IIn-h2yDtna" title="Cơ chế đóng mở khí khổng" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
        <div class="modal-section">
          <h3>🧪 Mô hình 3D tương tác</h3>
          <div class="model-3d-container">
            <iframe src="https://sketchfab.com/3d-models/plant-stomata-structure-00ffda2fc813426a9852abe6350332ca/embed?autostart=1" allowfullscreen></iframe>
          </div>
          <p>🌐 Tế bào bảo vệ trên Sketchfab – xoay, zoom thoải mái.</p>
        </div>
      `
    },

    // 3. QUANG HỢP
    photosynthesis: {
      title: '☀️ Quang hợp ở thực vật',
      htmlContent: `
        <div class="modal-section">
          <h3>📘 Lý thuyết chi tiết</h3>
          <div class="theory-text">
            <p><strong>Khái niệm:</strong> Quang hợp là quá trình cây xanh sử dụng năng lượng ánh sáng để tổng hợp chất hữu cơ từ CO₂ và H₂O.</p>
            <p><strong>Phương trình tổng quát:</strong> 6CO₂ + 12H₂O → (ánh sáng, diệp lục) → C₆H₁₂O₆ + 6O₂ + 6H₂O</p>
            <p><strong>Pha sáng:</strong> Xảy ra ở màng thylakoid. Diệp lục hấp thụ ánh sáng → quang phân li nước, tổng hợp ATP và NADPH.</p>
            <p><strong>Pha tối (Chu trình Calvin):</strong> Xảy ra trong chất nền stroma. Sử dụng ATP và NADPH để khử CO₂ tạo glucose.</p>
          </div>
        </div>
        <div class="modal-section">
          <h3>🖼️ Hình ảnh minh họa</h3>
          <div class="image-gallery">
            <img src="https://images.openai.com/static-rsc-4/BYmj_3NoR2LeFRm4bQEk5GoVf8T-vQtimsG0mp57_Fg-1RxNiht_wPuqRYtxqnmcxVzKRuE5OgCSkY3rnPqStkP38OO-QpycY7-Be9xBd24sqpSKe39EFGFjb65GpwELe6Wt3Iuz_DuTycIz48kTLRejTXDIxyNazwuoPJGgFAWl16FEDBZ5J6w9bLFGQxyq?purpose=fullsize" alt="Lục lạp và thylakoid" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/-Dwrhq4uP7FKo3A36nS7G34IFAG_7vdZYEw1hGDyI1cx4tvQZtZaJZYDLkvRrrm8ViSi-_ijynsKH3refc5SDNG6QhrunqxgqqtbFpMHvuGNoNlCy1WtR1dzpUs-cVEzairNXZAk6Y779dniCA7pR7SgyRsl4iANRCzie9YCb5B2kmlJJVpUMI8S_jajrxG5?purpose=fullsize" alt="Chuỗi chuyền electron" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/_1ODiYq-ti3Rh_1Xrn53nxhLVp5u5RpfLB-Q-QdW62eFsLsK5NQdl-_B4GxJh-6zNa7n-Am3RbmvTPcpiDmwbFAyJ2q7iKQ3QpYo-tVG4rau73b1FzHXzuipdw-0QZPDgLMnXEDevfT3BJOS8QcY-bkuko4ubSM5mPQLylBWzuDuUh6ZF1S-WIGUQFbhcyZW?purpose=fullsize" alt="Chu trình Calvin" loading="lazy">
          </div>
        </div>
        <div class="modal-section">
          <h3>🎥 Video bài giảng</h3>
          <div class="video-container">
            <iframe src="https://www.youtube.com/embed/zQ343iQ1aYI?si=VhEKykNciWgnAR1A&amp;start=10" title="Quang hợp" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
        <div class="modal-section">
          <h3>🧪 Mô hình 3D tương tác</h3>
          <div class="model-3d-container">
            <iframe src="https://sketchfab.com/3d-models/eukaryotic-plant-cell-f258c65762e5435c9d58c1aa136b557a/embed" allowfullscreen></iframe>
          </div>
          <p>🌱 Tế bào thực vật với lục lạp – khám phá cấu trúc bên trong.</p>
        </div>
      `
    },

    // 4. VẬN CHUYỂN NƯỚC
    waterTransport: {
      title: '💧 Vận chuyển nước và chất trong cây',
      htmlContent: `
        <div class="modal-section">
          <h3>📘 Lý thuyết chi tiết</h3>
          <div class="theory-text">
            <p><strong>Hấp thụ ở rễ:</strong> Nước và khoáng được hấp thụ qua lông hút nhờ cơ chế thẩm thấu (osmosis).</p>
            <p><strong>Vận chuyển qua mạch gỗ (xylem):</strong> Dòng đi lên nhờ lực đẩy của rễ, lực hút do thoát hơi nước và lực liên kết giữa các phân tử nước.</p>
            <p><strong>Cơ chế cohesion – tension (liên kết – kéo):</strong> Thoát hơi nước ở lá tạo sức căng kéo cột nước liên tục từ rễ lên; lực liên kết hydro giữ cho cột nước không bị đứt.</p>
            <p><strong>Thoát hơi nước:</strong> Chủ yếu qua khí khổng, giúp làm mát lá và tạo động lực cho dòng mạch gỗ.</p>
          </div>
        </div>
        <div class="modal-section">
          <h3>🖼️ Hình ảnh minh họa</h3>
          <div class="image-gallery">
            <img src="https://images.openai.com/static-rsc-4/BYmj_3NoR2LeFRm4bQEk5GoVf8T-vQtimsG0mp57_Fg-1RxNiht_wPuqRYtxqnmcxVzKRuE5OgCSkY3rnPqStkP38OO-QpycY7-Be9xBd24sqpSKe39EFGFjb65GpwELe6Wt3Iuz_DuTycIz48kTLRejTXDIxyNazwuoPJGgFAWl16FEDBZ5J6w9bLFGQxyq?purpose=fullsize" alt="Mạch gỗ" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/Dxf4-mbvJ1g5vnSTlKgYQjfhsyoTEEMlu96Fydsvyx8q5zerXkKyAVFGDLxfVAUXlb_r2NbzXzJomUuUK8gRklVRNUvjc6isKCtqGiupcbQsRmKP48y8KuFf0Z2XbbOpT07uJTymhXINCFY9VUXoov6YRR7cRGS6IhQcdRza0qQNdo1d0eD9LsWopugB9liq?purpose=fullsize" alt="Thoát hơi nước" loading="lazy">
            <img src="https://images.openai.com/static-rsc-4/8Lh2Yr9dcvSLoTHzCx53qKLniO2rMAJKdnBnGVZ6m2whTABs0g4ll2NSn2tlPI4ihtc0mdAROj4QBWLEGPPofgifNd5jM9hb1-d6J6dZWESf2auVoqSgH1CrAR_zuYsYdO7T20KB8MdXWe6_eANGgsDzAHZmbupkphQ_NrQayCmEnJ52qRrNYez2_4hmZff0?purpose=fullsize" alt="Cấu trúc mạch gỗ" loading="lazy">
          </div>
        </div>
        <div class="modal-section">
          <h3>🎥 Video bài giảng</h3>
          <div class="video-container">
            <iframe src="https://www.youtube.com/embed/ThRb1xelJLQ?si=88wovSXRjhc5YeNK&amp;start=3" title="Vận chuyển nước" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
        <div class="modal-section">
          <h3>🧪 Mô hình 3D tương tác</h3>
          <div class="model-3d-container">
            <iframe src="https://sketchfab.com/3d-models/xylem-and-phloem-anatomy-a8e93a28252c4717b50ff068a79f7c87/embed" allowfullscreen></iframe>
          </div>
          <p>🌳 Mô hình giải phẫu mạch gỗ và mạch rây.</p>
        </div>
      `
    }
  };

  // ==================================================
  // PHẦN MỞ RỘNG: THÊM CHỦ ĐỀ PHẢN XẠ & SINH SẢN
  // ==================================================

  // Hàm khởi tạo sự kiện chuyển tab
  function initTabsInsideModal() {
    const modalBody = document.getElementById('modalBody');
    if (!modalBody) return;

    const tabButtons = modalBody.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const tabContainer = this.closest('.tab-container');
        if (!tabContainer) return;

        const targetTabId = this.dataset.tab;

        tabContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        tabContainer.querySelectorAll('.tab-content').forEach(content => {
          content.classList.remove('active');
          if (content.id === targetTabId) {
            content.classList.add('active');
          }
        });
      });
    });
  }

  // Ghi đè hàm openModal để kích hoạt tab
  const originalOpenModal = openModal;
  openModal = function(topicKey) {
    originalOpenModal(topicKey);
    setTimeout(() => initTabsInsideModal(), 20);
  };

  // 5. PHẢN XẠ Ở NGƯỜI
  topicDatabase.reflex = {
    title: '🧠 Phản xạ ở người',
    htmlContent: `
      <div class="tab-container">
        <div class="tab-header">
          <button class="tab-btn active" data-tab="tabVision">I - Thị giác</button>
          <button class="tab-btn" data-tab="tabHearing">II - Thính giác</button>
        </div>

        <!-- TAB THỊ GIÁC -->
        <div class="tab-content active" id="tabVision">
          <div class="modal-section">
            <h3>📘 1. Khái niệm & Cấu tạo cơ quan thụ cảm</h3>
            <div class="theory-text">
              <p><strong>Cơ quan thụ cảm thị giác:</strong> Là các tế bào thụ cảm nằm ở màng lưới (võng mạc) của nhãn cầu.</p>
              <p><strong>Cấu tạo chi tiết màng lưới:</strong></p>
              <ul>
                <li><strong>Tế bào que (Rod cells):</strong> Chứa sắc tố Rhodopsin, cực nhạy với ánh sáng yếu, không phân biệt màu sắc (giúp nhìn trong bóng tối).</li>
                <li><strong>Tế bào nón (Cone cells):</strong> Chứa sắc tố Photopsin, tiếp nhận ánh sáng mạnh và phân biệt màu sắc (đỏ, lục, lam). Tập trung nhiều nhất ở điểm vàng (fovea).</li>
                <li><strong>Hệ thống tế bào liên kết:</strong> Tế bào lưỡng cực và tế bào hạch xử lý sơ bộ và dẫn truyền xung.</li>
              </ul>
            </div>
          </div>
          <div class="modal-section">
            <h3>⚡ 2. Cơ chế truyền tin và hình thành hình ảnh</h3>
            <div class="theory-text">
              <ol>
                <li>Ánh sáng qua giác mạc, thủy tinh thể → hội tụ trên võng mạc.</li>
                <li>Ánh sáng kích thích phân hủy sắc tố thị giác → thay đổi tính thấm màng.</li>
                <li>Tạo xung thần kinh tại tế bào thụ cảm.</li>
                <li>Xung truyền qua tế bào lưỡng cực → tế bào hạch → dây thần kinh thị giác (II).</li>
                <li>Qua giao thoa thị giác → thể gối ngoài → thùy chẩm (vỏ não thị giác).</li>
                <li>Não tổng hợp, phân tích cho cảm nhận hình ảnh.</li>
              </ol>
            </div>
          </div>
          <div class="modal-section">
            <h3>🖼️ Hình ảnh minh họa</h3>
            <div class="image-gallery">
              <img src="https://images.openai.com/static-rsc-4/0Jb6xGRZr8nl67Lyjt0acrpi2fUqNAMfZ9JhigjnaBDtntv-MrPTFgg1Wk8F7VEChvdExz6LZj34wCISDrRy8C1fXeqHorbX2I-7UWtiKytFCnhSyA1bmK-t7iqVIfeD2x5WoioRe6iZCyEDLV-FC8DajF11KcqhBPiU1IXcCWLTsx_BgwQ_lA1rK-rNIZub?purpose=fullsize" alt="Cấu tạo mắt" loading="lazy">
              <img src="https://images.openai.com/static-rsc-4/yTP-up1pSkNlusCpwzEdJTbh1OMkM3B_nJwMOXHn1hKDp7e7MLQsSqoOLTFosps0nm5_lsqkC44jEuytJh7QCQU6Gcn3SqT8ihs9y7wnPrPfuY46X55_O2WhQXzROXcvQZ8ZCypHjQsnLQe3MhPAmUa3W7xZMPrgOxISW4SV6r-24YSYePaFZw8FYKHxOnRg?purpose=fullsize" alt="Tế bào que và nón" loading="lazy">
              <img src="https://images.openai.com/static-rsc-4/JBbgZx5-VBNcY38AbwzKi3h_mHx7eBKFmZWHe19RY13ySRd0F-lYzR7OE0k1DQizDd_Z7E60BJybpIrW9ZWi5F4znxcqYrQXw6poVw_ILD5gfStbNh4Vvgy4WrXtRjGNbZq_0nMtsLxc31HvKrQ54I9x-Hiy6qeNjWtiUXs-bcz5HL6G61mit60cbn95NJEK?purpose=fullsize" alt="Đường dẫn truyền thị giác" loading="lazy">
            </div>
          </div>
          <div class="modal-section">
            <h3>🎥 Video bài giảng</h3>
            <div class="video-container">
              <iframe src="https://www.youtube.com/embed/BWI8zdhPKKg?si=IFv5fo-kdvHM4t2V&amp;start=4" title="Thị giác" frameborder="0" allowfullscreen></iframe>
            </div>
          </div>
          <div class="modal-section">
            <h3>🧪 Mô hình 3D tương tác</h3>
            <div class="model-3d-container">
              <iframe src="https://human.biodigital.com/view?id=production/maleAdult/visual_pathway&lang=en" allowfullscreen></iframe>
            </div>
            <p>👁️ Đường dẫn truyền thị giác – BioDigital Human.</p>
          </div>
        </div>

        <!-- TAB THÍNH GIÁC -->
        <div class="tab-content" id="tabHearing">
          <div class="modal-section">
            <h3>📘 1. Cấu tạo cơ quan thụ cảm (Tai)</h3>
            <div class="theory-text">
              <p><strong>Tai ngoài:</strong> Loa tai (hứng âm) và ống tai (dẫn âm).</p>
              <p><strong>Tai giữa:</strong> Màng nhĩ và chuỗi xương tai (búa, đe, bàn đạp) khuếch đại rung động.</p>
              <p><strong>Tai trong:</strong> Ốc tai chứa cơ quan Corti với tế bào có lông (thính giác); tiền đình và ống bán khuyên (thăng bằng).</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🔊 2. Cơ chế tiếp nhận âm thanh</h3>
            <div class="theory-text">
              <ol>
                <li>Sóng âm → rung màng nhĩ → chuỗi xương tai khuếch đại → rung cửa sổ bầu dục.</li>
                <li>Dịch chuyển ngoại dịch và nội dịch trong ốc tai.</li>
                <li>Tế bào có lông ở cơ quan Corti bị uốn cong → phát xung thần kinh.</li>
                <li>Xung theo dây thần kinh thính giác (VIII) → thùy thái dương.</li>
              </ol>
            </div>
          </div>
          <div class="modal-section">
            <h3>⚖️ 3. Cơ chế giữ thăng bằng</h3>
            <div class="theory-text">
              <p>Khi thay đổi tư thế, dịch trong ống bán khuyên và tiền đình chuyển động → tác động tế bào có lông → phát xung theo nhánh thăng bằng dây VIII về tiểu não và thân não.</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🎥 Video bài giảng</h3>
            <div class="video-container">
              <iframe src="https://www.youtube.com/embed/1bCXHrLWcPM?si=ZrTPlt0nC97VE7Hl&amp;start=8" title="Thính giác và thăng bằng" frameborder="0" allowfullscreen></iframe>
            </div>
          </div>
          <div class="modal-section">
            <h3>🧪 Mô hình 3D tương tác</h3>
            <div class="model-3d-container">
              <iframe src="https://human.biodigital.com/view?id=production/maleAdult/ear_cross_section_coronal&lang=en" allowfullscreen></iframe>
            </div>
            <p>👂 Mặt cắt tai – BioDigital Human.</p>
          </div>
        </div>
      </div>
    `
  };

  // 6. SINH SẢN HỮU TÍNH Ở NGƯỜI
  topicDatabase.reproduction = {
    title: '🧬 Sinh sản hữu tính ở người',
    htmlContent: `
      <div class="tab-container">
        <div class="tab-header">
          <button class="tab-btn active" data-tab="tabGamete">I - Tạo giao tử</button>
          <button class="tab-btn" data-tab="tabFertilization">II - Thụ tinh & Phát triển phôi</button>
        </div>

        <!-- TAB TẠO GIAO TỬ -->
        <div class="tab-content active" id="tabGamete">
          <div class="modal-section">
            <h3>🔬 1. Sinh tinh (Spermatogenesis – ở nam)</h3>
            <div class="theory-text">
              <p><strong>📍 Vị trí:</strong> Tinh hoàn.</p>
              <p><strong>⚙️ Quá trình:</strong> Tế bào sinh tinh (2n) → giảm phân → 4 tế bào đơn bội (n) → biệt hóa thành tinh trùng.</p>
              <p><strong>🎯 Đặc điểm:</strong> Diễn ra liên tục từ dậy thì, số lượng lớn (hàng triệu/ngày).</p>
              <p><strong>🧬 Cấu tạo tinh trùng:</strong> Đầu (nhân + enzyme), cổ, đuôi (di chuyển).</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🥚 2. Sinh trứng (Oogenesis – ở nữ)</h3>
            <div class="theory-text">
              <p><strong>📍 Vị trí:</strong> Buồng trứng.</p>
              <p><strong>⚙️ Quá trình:</strong> Tế bào sinh trứng (2n) → giảm phân → 1 trứng (n) + thể cực.</p>
              <p><strong>🎯 Đặc điểm:</strong> Theo chu kỳ (~28 ngày), mỗi chu kỳ thường 1 trứng trưởng thành.</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🖼️ Hình ảnh minh họa</h3>
            <div class="image-gallery">
              <img src="https://images.openai.com/static-rsc-4/gPu_B9gXnWyvowRSoXl6yIHXTSDmcZk8gpHfq50pydItL1yN3g2NUncdLRAF4a7i99KrAHPSGtwOliC5Lc4UvNdOWJHQIQsnSvgpPFE5sqw1OFNnP3S_ZorNGicA2K6_O1ApZCDHfsuoR52cwNTkHFQ5Qa9sHrvQbdPxfaSIwSrWtevEaoiHj5wquUgw6Q_A?purpose=inline" alt="Quá trình sinh tinh" loading="lazy">
              <img src="https://images.openai.com/static-rsc-4/Y_neGwpGfaYRatYEn09gya-FSWkpcKuxAuwko77aMsUiXTWt3_dffJgNt81Mqnz2u_q5tzslwgnPbYoYCJaezrwsM5csE8B9a6KxuwezxMLLdLnLR44BYqQ8i3IKk30yJVsJ2Gi5MA4a1Ca8P_U6QI6mty-09jwaVBqw38hnXzlCJCzNN6ExcwqqHS762zJE?purpose=fullsize" alt="Sinh trứng và nang trứng" loading="lazy">
            </div>
          </div>
          <p style="margin-top:1rem; color:#475569;">ℹ️ Tab này không có video và mô hình 3D đi kèm.</p>
        </div>

        <!-- TAB THỤ TINH VÀ PHÁT TRIỂN PHÔI -->
        <div class="tab-content" id="tabFertilization">
          <div class="modal-section">
            <h3>💥 1. Thụ tinh (Fertilization)</h3>
            <div class="theory-text">
              <p><strong>📍 Vị trí:</strong> Ống dẫn trứng.</p>
              <p><strong>⚙️ Diễn biến:</strong> Tinh trùng bơi đến trứng → 1 tinh trùng xâm nhập → nhân kết hợp → hợp tử (2n).</p>
              <p><strong>🎯 Ý nghĩa:</strong> Khôi phục bộ NST lưỡng bội, tạo cá thể mới.</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🧫 2. Phân chia hợp tử</h3>
            <div class="theory-text">
              <p>Hợp tử nguyên phân liên tiếp tạo phôi sớm.</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🏠 3. Làm tổ (Implantation)</h3>
            <div class="theory-text">
              <p>Phôi bám vào niêm mạc tử cung, bắt đầu phát triển thành thai.</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>👶 4. Phát triển phôi</h3>
            <div class="theory-text">
              <p>Hình thành các mô, cơ quan và phát triển thành thai nhi.</p>
            </div>
          </div>
          <div class="modal-section">
            <h3>🖼️ Hình ảnh minh họa</h3>
            <div class="image-gallery">
              <img src="https://images.openai.com/static-rsc-4/e22rF_ZUh4BhOvdcpwcrwND-n-WO6i6YOrjgqOMjZzEIjJLkwnz3RXaOquzFCXmx-sGgBgOyTH7bnv81JdhVL22kdf90G1HbnhebesoW1pppG5wxpKgDJQCbwWnbZTlmSDsFbS3oS_6Heu3mPE1BwkOK9GS-VpsQo_qo1fhDnQGxJweqCz9FaQXGqtXRT7Bp?purpose=fullsize" alt="Thụ tinh" loading="lazy">
              <img src="https://images.openai.com/static-rsc-4/7mM6TfkjM14CyAc6wLHZMopNvn52woSlvae3Jq52VYlAoCtbmZ-Sgp6wDsT_GlqRN4ARau4Hn-74_3pCVdgPQD78vzgzLh8codXyzJ4etzTUUIAAh2d6pZazoeXyQV9nLpO6Nxx_dSWkcIrvs4kJUPDcb7i6vua4NPcdRFmMuQLnundIk3ICErqLAGUp5TQZ?purpose=fullsize" alt="Phát triển phôi" loading="lazy">
            </div>
          </div>
          <div class="modal-section">
            <h3>🎥 Video bài giảng</h3>
            <div class="video-container">
              <iframe src="https://www.youtube.com/embed/tdRIpScHy-s?start=9" title="Thụ tinh và phát triển phôi" frameborder="0" allowfullscreen></iframe>
            </div>
          </div>
          <div class="modal-section">
            <h3>🧪 Mô hình 3D tương tác</h3>
            <div class="model-3d-container">
              <iframe src="https://human.biodigital.com/view?id=production/femaleAdult/ivf&lang=en" allowfullscreen></iframe>
            </div>
            <p>🧫 Mô phỏng thụ tinh trong ống nghiệm – BioDigital Human.</p>
          </div>
        </div>
      </div>
    `
  };

})();