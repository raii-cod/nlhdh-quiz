// Auto-generated from verified OS Principles question banks & lecture slides
window.OS_QUIZ_DATA = {
  "chapters": [
    {
      "id": 1,
      "code": "Chương 1",
      "title": "Tổng quan về Hệ điều hành & Phần cứng",
      "shortTitle": "Tổng quan & Phần cứng",
      "description": "1.1 Giới thiệu (HĐH là máy mở rộng & trình quản lý tài nguyên, 4 thế hệ lịch sử, 7 loại HĐH) · 1.2 Phần cứng máy tính (CPU, Pipeline/Superscalar, Dual-mode, Phân cấp bộ nhớ & Caching, Base/Limit & MMU, ROM/BIOS/CMOS, I/O, Ngắt & DMA, Bus) · 1.3 Các khái niệm HĐH (Thành phần, 11 bước System Call POSIX/Win32, 5 kiến trúc HĐH).",
      "color": "#3b82f6"
    },
    {
      "id": 2,
      "code": "Chương 2",
      "title": "Tiến trình, Luồng, Lập lịch CPU & Đồng bộ",
      "shortTitle": "Tiến trình & Lập lịch",
      "description": "2.1 Tiến trình (Mô hình, tài nguyên, khởi tạo fork/exec, kết thúc, phân cấp, trạng thái & PCB, Context Switch) · 2.2 Luồng (Chia sẻ vs riêng tư, User-level, Kernel-level, Hybrid) · 2.3 Lập lịch CPU (Tiêu chí, Batch: FCFS/SJF/SRTF, Interactive: RR/Priority/Aging, Real-Time, Local vs Global) · 2.4 Giao tiếp & Đồng bộ IPC (Race Condition, Đoạn găng, Busy Waiting: Lock/Strict Alternation/Peterson/Interrupt/TSL, Sleep & Wakeup, Semaphore, Monitor, Message Passing, 3 bài toán kinh điển).",
      "color": "#8b5cf6"
    },
    {
      "id": 3,
      "code": "Chương 3",
      "title": "Bế tắc (Deadlock)",
      "shortTitle": "Bế tắc (Deadlock)",
      "description": "Định nghĩa bế tắc & đói tài nguyên (Starvation), 4 điều kiện cần của Coffman, đồ thị cấp phát tài nguyên, 4 phương pháp xử lý (Ostrich, Phát hiện & Khắc phục, Tránh bế tắc Banker, Phòng ngừa phá vỡ điều kiện).",
      "color": "#ef4444"
    },
    {
      "id": 4,
      "code": "Chương 4",
      "title": "Quản lý Bộ nhớ & Bộ nhớ ảo",
      "shortTitle": "Quản lý Bộ nhớ",
      "description": "4.1 Quản lý bộ nhớ cơ bản (Địa chỉ logic vs vật lý, phân vùng cố định, thanh ghi Base/Limit & MMU) · 4.2 Swapping & Cấp phát động (Phân mảnh nội/ngoại, Bitmap vs Linked List, First/Next/Best/Worst Fit) · 4.3 Bộ nhớ ảo & Phân trang (Paging, PTE, Bảng trang 2 mức, TLB, Lỗi trang & các thuật toán thay thế trang) · 4.4 Cách thực hiện (4 thời điểm, 10 bước xử lý lỗi trang, Khóa trang, Backing Store, Chính sách vs Cơ chế) · 4.5 Phân đoạn & Kết hợp Phân đoạn–Phân trang trên Pentium.",
      "color": "#10b981"
    },
    {
      "id": 5,
      "code": "Chương 5",
      "title": "Quản lý Vào/Ra (I/O) & Lập lịch đĩa",
      "shortTitle": "Vào/Ra & Đĩa",
      "description": "5.1 Nguyên lý phần cứng Vào/Ra (Block vs Character, Device Controller, I/O Port, Memory-mapped I/O, Programmed I/O / Polling, Interrupt-Driven I/O, DMA) · 5.2 Nguyên lý phần mềm Vào/Ra (6 mục tiêu thiết kế, so sánh 3 kỹ thuật in chuỗi) · 5.3 4 lớp phần mềm Vào/Ra (Interrupt Handlers 9 bước, Device Drivers, Device-Independent I/O & Double Buffering, User-Space I/O & Spooling) · 5.4 Thiết bị Vào/Ra (Đĩa cứng, Hình học CHS/LBA, Lập lịch đầu từ, RAID 0–5, Màn hình/RS-232, Đồng hồ khả trình).",
      "color": "#f59e0b"
    },
    {
      "id": 6,
      "code": "Chương 6",
      "title": "Hệ thống File & Thư mục",
      "shortTitle": "Hệ thống File",
      "description": "6.1 File (Cấu trúc byte/record/tree, kiểu file & Magic number, truy cập tuần tự/ngẫu nhiên, thuộc tính, 11 thao tác, Memory-Mapped Files) · 6.2 Thư mục (1 mức, 2 mức, cây phân cấp, đường dẫn tuyệt đối/tương đối, 8 thao tác) · 6.3 Thực hiện Hệ thống File (Cấp phát liên tục/liên kết/FAT/chỉ mục I-node, thư mục In-line/Heap, Shared Files Hard/Soft link, Quản lý không gian trống & Block size) · 6.4 Ví dụ thực tế (CD-ROM ISO 9660, MS-DOS FAT12/16/32, Windows 98 VFAT/LFN, UNIX V7 i-node).",
      "color": "#06b6d4"
    }
  ],
  "knowledgeCards": {
    "1": [
      {
        "section": "1.1 Giới thiệu",
        "title": "Hệ điều hành là gì? — 2 góc nhìn cốt lõi",
        "summary": "Theo Tanenbaum (Modern Operating Systems), hệ thống máy tính gồm 3 tầng: Phần cứng (Hardware) → Chương trình hệ thống (HĐH, trình biên dịch, shell...) → Chương trình ứng dụng (trình duyệt, game, soạn thảo...). HĐH đóng 2 vai trò song song:",
        "points": [
          "**1. Máy mở rộng (Extended / Virtual Machine — góc nhìn từ trên xuống)**: Phần cứng trần rất phức tạp (thanh ghi, lệnh điều khiển đĩa, ngắt, DMA...). HĐH che giấu toàn bộ sự phức tạp đó và cung cấp một **máy ảo / giao diện trừu tượng** sạch sẽ, dễ lập trình hơn (ví dụ: thay vì tự quay đầu từ đọc sector, lập trình viên chỉ gọi `read(fd, buf, n)`).",
          "**2. Trình quản lý tài nguyên (Resource Manager — góc nhìn từ dưới lên)**: Điều phối, phân bổ và bảo vệ tài nguyên (CPU, RAM, đĩa, máy in, mạng) công bằng và hiệu quả giữa nhiều chương trình/người dùng cạnh tranh nhau. Thực hiện **ghép kênh (multiplexing)** theo 2 chiều: **theo thời gian** (chia lượt dùng CPU, máy in) và **theo không gian** (chia vùng RAM, dung lượng đĩa)."
        ],
        "tip": "Phân biệt: **Nhân (Kernel)** chạy ở chế độ đặc quyền (Kernel mode), còn **Shell, trình biên dịch, trình soạn thảo** là chương trình hệ thống nhưng chạy ở **User mode** (không phải nhân HĐH)."
      },
      {
        "section": "1.1 Giới thiệu",
        "title": "Lịch sử phát triển qua 4 thế hệ Hệ điều hành",
        "summary": "Sự tiến hóa của HĐH gắn liền với phần cứng qua 4 thế hệ kinh điển trong Modern Operating Systems:",
        "points": [
          "**Thế hệ I (1945–1955) — Đèn điện tử & Bảng cắm (Vacuum tubes, Plugboards)**: Máy ENIAC, UNIVAC; **chưa có HĐH**, lập trình bằng ngôn ngữ máy/bảng cắm. Một nhóm người đảm nhiệm tất cả: thiết kế, xây dựng, lập trình, vận hành và bảo dưỡng.",
          "**Thế hệ II (1955–1965) — Transistor & Hệ thống xử lý lô (Batch Systems)**: Máy IBM 1401 (đọc/in thẻ đục lỗ) kết hợp IBM 7094 (tính toán chính) qua băng từ; HĐH **FMS** (Fortran Monitor System), **IBSYS**. Tách biệt rõ vai trò người lập trình và người vận hành (operator).",
          "**Thế hệ III (1965–1980) — Vi mạch IC & Đa chương (Multiprogramming)**: Dòng **IBM System/360** chạy chung một HĐH **OS/360**. Ra đời **Đa chương** (nạp nhiều job vào RAM để khi job này chờ I/O thì CPU chạy job khác), **SPOOLing** (đọc thẻ vào đĩa trước), và **Chia sẻ thời gian (Time-sharing)** với **CTSS**, **MULTICS**, **UNIX**.",
          "**Thế hệ IV (1980–nay) — Máy tính cá nhân (PC)**: CPU Intel 80x86, IBM PC, Apple Macintosh. Các HĐH tiêu biểu: **CP/M** (1977), **MS-DOS** (1980), **Macintosh GUI**, **Windows 3.x / 95 / NT 4.0 / 2000 / 2003**, và **UNIX / Linux**."
        ],
        "tip": "Nhớ mốc: Thế hệ I = chưa có HĐH; Thế hệ II = Batch (FMS/IBSYS); Thế hệ III = IC + Multiprogramming + Time-sharing (OS/360, MULTICS, UNIX); Thế hệ IV = PC + GUI.",
        "tables": [
          {
            "caption": "Bảng tóm tắt 4 thế hệ Hệ điều hành",
            "headers": [
              "Thế hệ",
              "Giai đoạn",
              "Phần cứng chính",
              "Đặc trưng & HĐH tiêu biểu"
            ],
            "rows": [
              [
                "**Thế hệ I**",
                "1945–1955",
                "Đèn điện tử, bảng cắm",
                "Chưa có HĐH, lập trình ngôn ngữ máy (ENIAC, UNIVAC)"
              ],
              [
                "**Thế hệ II**",
                "1955–1965",
                "Transistor",
                "Xử lý lô (Batch), IBM 1401/7094, HĐH **FMS, IBSYS**"
              ],
              [
                "**Thế hệ III**",
                "1965–1980",
                "Vi mạch tích hợp (IC)",
                "Đa chương, SPOOLing, Time-sharing (**OS/360, CTSS, MULTICS, UNIX**)"
              ],
              [
                "**Thế hệ IV**",
                "1980–nay",
                "Vi xử lý LSI/VLSI (PC)",
                "Máy tính cá nhân, GUI (**CP/M, MS-DOS, Windows, macOS, Linux**)"
              ]
            ]
          }
        ]
      },
      {
        "section": "1.1 Giới thiệu",
        "title": "7 loại Hệ điều hành (The Operating System Zoo)",
        "summary": "Tùy quy mô phần cứng và yêu cầu thời gian thực, HĐH được chia thành 7 nhóm chính:",
        "points": [
          "**Mainframe OS**: Dành cho máy chủ lớn có năng lực I/O khổng lồ (VD: **OS/390**). Cung cấp 3 dịch vụ: xử lý lô (batch), xử lý giao dịch (transaction processing — ngân hàng, vé máy bay), và chia sẻ thời gian (timesharing).",
          "**Server OS**: Chạy trên máy chủ phục vụ nhiều người dùng qua mạng, chia sẻ phần cứng và phần mềm (máy in, file, web). VD: UNIX, Linux, Windows Server, Solaris.",
          "**Multiprocessor OS**: Kết nối nhiều CPU vào một hệ thống chia sẻ bus, đồng hồ và bộ nhớ → tăng **thông lượng (throughput)** và **độ sẵn sàng (availability)**. *(Phân biệt: **Multiprocessor** chia sẻ RAM chung; **Multicomputer** là nhiều máy độc lập giao tiếp qua mạng/message passing)*.",
          "**Personal Computer OS**: Cung cấp giao diện thân thiện và hỗ trợ nhiều thiết bị I/O cho 1 người dùng (Windows, macOS, Linux).",
          "**Real-Time OS (RTOS)**: Thời gian là tham số tối quan trọng. Gồm **Hard real-time** (bắt buộc hoàn thành đúng hạn tuyệt đối, trễ là hỏng hệ thống — điều khiển dây chuyền công nghiệp, hàng không) và **Soft real-time** (ưu tiên tiến trình quan trọng, thỉnh thoảng trễ nhẹ vẫn chấp nhận — multimedia, âm thanh/video).",
          "**Embedded OS**: Chạy trên thiết bị nhúng/PDA/điện thoại/điều khiển (PalmOS, Windows CE) với tài nguyên hạn chế (RAM nhỏ, CPU chậm, màn hình bé, tiết kiệm pin).",
          "**Smart Card OS**: Nhỏ nhất, chạy trên chip CPU gắn ngay trên thẻ thông minh (thanh toán điện tử, thẻ SIM). Rất khắt khe về điện năng và bộ nhớ; gồm loại đơn chức năng, đa chức năng độc quyền, hoặc hướng **Java Card (JVM)**."
        ]
      },
      {
        "section": "1.2 Phần cứng máy tính",
        "title": "CPU: Thanh ghi, Pipeline, Superscalar & Chế độ kép (Dual-Mode)",
        "summary": "CPU lấy lệnh từ bộ nhớ, giải mã và thực thi theo chu kỳ Fetch → Decode → Execute.",
        "points": [
          "**Các thanh ghi quan trọng**: **PC (Program Counter)** lưu địa chỉ lệnh kế tiếp sẽ lấy; **SP (Stack Pointer)** trỏ tới đỉnh ngăn xếp hiện tại; **PSW (Program Status Word)** chứa các bit cờ điều kiện, độ ưu tiên CPU, và đặc biệt là **Mode bit** (User/Kernel); **General Registers** lưu biến tạm và kết quả trung gian.",
          "**Pipeline (Đường ống)**: Tách CPU thành các đơn vị riêng biệt (VD 3 tầng: Fetch – Decode – Execute) hoạt động gối đầu nhau để tăng tốc độ thực thi.",
          "**Superscalar**: Cao hơn Pipeline — có nhiều đơn vị thực thi song song (ALU, FPU...), lấy nhiều lệnh cùng lúc đưa vào **holding buffer** và thực thi **không theo thứ tự (out-of-order)** nhưng phần cứng vẫn đảm bảo kết quả giống thực thi tuần tự.",
          "**Chế độ kép (Dual-Mode)**: Phần cứng cung cấp **Mode bit** trong PSW để tách biệt **Kernel/Supervisor mode** (được chạy mọi lệnh, kể cả lệnh đặc quyền I/O, tắt ngắt, đổi bảng trang) và **User mode** (chỉ chạy tập lệnh con, cấm truy cập phần cứng trực tiếp).",
          "**Chuyển từ User sang Kernel**: Chương trình người dùng không thể tự đổi Mode bit mà phải gọi **System Call** → thực thi lệnh **`TRAP`** (ngắt mềm) để chuyển điều khiển an toàn vào Kernel; khi xong, Kernel trả về User mode ngay sau lệnh gọi."
        ],
        "tip": "Điểm hay nhầm: Pipeline chỉ có 1 đường ống thực hiện nối tiếp các pha; **Superscalar** có nhiều đơn vị thực thi chạy song song nhiều lệnh trong cùng 1 chu kỳ xung nhịp.",
        "tables": [
          {
            "caption": "So sánh Chế độ User vs Kernel & Ngắt cứng (Interrupt) vs Ngắt mềm (Trap)",
            "headers": [
              "Tiêu chí",
              "User Mode (Mode bit = 1)",
              "Kernel Mode (Mode bit = 0)"
            ],
            "rows": [
              [
                "**Quyền thực thi lệnh**",
                "Chỉ tập lệnh con (cấm lệnh đặc quyền)",
                "Toàn bộ tập lệnh CPU (I/O, tắt ngắt, đổi bảng trang)"
              ],
              [
                "**Đối tượng chạy**",
                "Ứng dụng người dùng, Shell, Compiler",
                "Nhân HĐH (Kernel), Device Driver, ISR"
              ],
              [
                "**Chuyển đổi chế độ**",
                "Phải gọi System Call (phát lệnh `TRAP`)",
                "Trả về User mode khi hoàn tất dịch vụ"
              ]
            ]
          }
        ]
      },
      {
        "section": "1.2 Phần cứng máy tính",
        "title": "Phân cấp Bộ nhớ, Caching, Bảo vệ Base/Limit & Đĩa từ",
        "summary": "Hệ thống lưu trữ phân cấp theo 4 tiêu chí: Tốc độ (Speed), Giá thành (Cost), Kích thước (Size) và Tính ổn định/bền vững (Volatility).",
        "points": [
          "**Tháp phân cấp (từ nhanh–đắt–nhỏ–mất điện xóa dữ liệu → chậm–rẻ–lớn–lưu bền vững)**: Thanh ghi CPU (`32×32-bit` hoặc `64×64-bit`) → **Cache** (L1/L2, SRAM) → **Bộ nhớ chính RAM** (DRAM) → **Đĩa từ (Magnetic Disk)** → **Đĩa quang / Băng từ**.",
          "**Nguyên lý Caching**: Sao chép tạm dữ liệu hay dùng từ kho chậm sang kho nhanh hơn. Khi cần dữ liệu, kiểm tra Cache trước: nếu có (**Cache Hit**) dùng ngay; nếu không (**Cache Miss**) nạp từ bộ nhớ chậm lên Cache rồi dùng. 2 bài toán thiết kế cốt lõi: kích thước cache và chính sách thay thế.",
          "**Bảo vệ & Tái cấp phát (Relocation) trong RAM**: Phần cứng **MMU (Memory Management Unit)** dùng 2 thanh ghi **Base** (địa chỉ vật lý đầu vùng nhớ tiến trình) và **Limit** (độ dài vùng nhớ hợp lệ) để ánh xạ địa chỉ ảo → vật lý (`Physical = Base + Virtual`) và chặn truy cập vượt quá `Limit`. Khi đổi tiến trình (**Context Switch**), HĐH phải nạp lại Base/Limit mới.",
          "**Các bộ nhớ đặc biệt khác**: **ROM** (chỉ đọc, không mất khi tắt nguồn), **EEPROM / Flash** (xóa ghi bằng điện — lưu **BIOS**), **CMOS** (dùng pin nuôi — lưu **đồng hồ thời gian thực RTC** và thông tin cấu hình phần cứng như ổ đĩa khởi động).",
          "**Cấu trúc Đĩa từ (Hard Disk)**: Gồm nhiều đĩa quay (**Platter**), mỗi mặt có các vòng đồng tâm (**Track**), mỗi track chia thành cung nhỏ (**Sector**, chuẩn 512 byte), tập hợp các track cùng bán kính trên mọi mặt đĩa tạo thành một hình trụ (**Cylinder**)."
        ],
        "tables": [
          {
            "caption": "Tháp phân cấp bộ nhớ máy tính",
            "headers": [
              "Tầng lưu trữ",
              "Tốc độ",
              "Dung lượng",
              "Giá / byte",
              "Tính ổn định"
            ],
            "rows": [
              [
                "**Thanh ghi CPU**",
                "Nhanh nhất (< 1 ns)",
                "Rất nhỏ (< 1 KB)",
                "Đắt nhất",
                "Mất khi tắt nguồn"
              ],
              [
                "**Cache (L1/L2/L3)**",
                "Rất nhanh (~1–10 ns)",
                "KB – vài chục MB",
                "Rất đắt",
                "Mất khi tắt nguồn"
              ],
              [
                "**RAM (Main Memory)**",
                "Trung bình (~50–100 ns)",
                "Vài GB – hàng trăm GB",
                "Trung bình",
                "Mất khi tắt nguồn"
              ],
              [
                "**Đĩa từ / SSD**",
                "Chậm (ms với HDD)",
                "Hàng trăm GB – TB",
                "Rẻ",
                "Bền vững (Non-volatile)"
              ],
              [
                "**Đĩa quang / Băng từ**",
                "Rất chậm (giây)",
                "TB – PB (lưu trữ sao lưu)",
                "Rẻ nhất",
                "Bền vững (Non-volatile)"
              ]
            ]
          }
        ]
      },
      {
        "section": "1.2 Phần cứng máy tính",
        "title": "Thiết bị Vào/Ra, Ngắt (Interrupt), DMA & Cấu trúc Bus",
        "summary": "CPU và các thiết bị I/O hoạt động đồng thời nhờ bộ điều khiển thiết bị (Device Controller), cơ chế Ngắt và DMA.",
        "points": [
          "**Device Controller & Local Buffer**: Mỗi loại thiết bị có bộ điều khiển riêng kèm bộ đệm cục bộ (local buffer). Dữ liệu đi từ thiết bị → local buffer → RAM. Khi xong, controller phát **tín hiệu ngắt (Interrupt)** báo CPU.",
          "**Cơ chế xử lý Ngắt (Interrupt)**: (1) Thiết bị gửi tín hiệu ngắt qua đường ngắt trên bus tới **Interrupt Controller**; (2) CPU lưu địa chỉ lệnh hiện tại (PC, PSW) vào stack và vô hiệu hóa ngắt mới để tránh mất ngắt; (3) Tra **Bảng vector ngắt (Interrupt Vector Table)** lấy địa chỉ **Trình phục vụ ngắt (ISR)** và thực thi; (4) Xong việc thì khôi phục trạng thái cũ.",
          "**Phân biệt Interrupt vs Trap**: **Interrupt** là ngắt cứng bất đồng bộ do thiết bị phần cứng bên ngoài gây ra (bàn phím, đĩa, đồng hồ); **Trap** là ngắt mềm đồng bộ sinh ra từ chính chương trình đang chạy (do lệnh `TRAP` gọi System Call hoặc lỗi chia cho 0, lỗi trang).",
          "**DMA (Direct Memory Access)**: Dùng cho thiết bị I/O tốc độ cao. Bộ điều khiển DMA truyền **cả khối dữ liệu** trực tiếp từ local buffer vào RAM mà **không cần CPU** can thiệp từng byte → chỉ phát sinh **1 ngắt cho mỗi khối** thay vì 1 ngắt/byte.",
          "**Các loại Bus trên PC (kiến trúc Pentium)**: **Cache bus**, **Local bus**, **System/Memory bus** (tốc độ cao) nối qua cầu với các bus ngoại vi: **PCI** (tốc độ cao cho card đồ họa, mạng), **ISA** (chuẩn cũ chậm hơn), **IDE / SCSI** (ổ đĩa), **USB** (ngoại vi cắm nóng)."
        ]
      },
      {
        "section": "1.3 Các khái niệm về HĐH",
        "title": "Các thành phần & Dịch vụ cốt lõi của Hệ điều hành",
        "summary": "HĐH tổ chức thành 7 thành phần quản lý chính và cung cấp tập dịch vụ thiết yếu cho người dùng/chương trình.",
        "points": [
          "**1. Quản lý Tiến trình**: Tiến trình là chương trình đang thực thi cùng tài nguyên của nó (CPU ảo, RAM, file mở). HĐH tạo/xóa, tạm dừng/kích hoạt lại, đồng bộ, giao tiếp IPC (VD: đường ống **pipe** nối 2 tiến trình), và xử lý **bế tắc (deadlock)** (nhiều tiến trình giữ tài nguyên của nhau và chờ nhau vô hạn).",
          "**2. Quản lý Bộ nhớ chính**: Theo dõi vùng RAM nào đang dùng/trống, quyết định nạp tiến trình nào vào RAM, cấp phát và thu hồi bộ nhớ để tối ưu hiệu năng.",
          "**3. Quản lý File & 4. Quản lý Lưu trữ phụ**: Tạo/xóa/đổi tên file và thư mục, ánh xạ file xuống đĩa từ/quang (nonvolatile), sao lưu; quản lý không gian trống, cấp phát lưu trữ và **lập lịch đĩa**.",
          "**5. Quản lý Vào/Ra**: Ẩn sự phức tạp phần cứng, quản lý bộ đệm (**caching, buffering, spooling**), cung cấp giao diện chung và trình điều khiển (**device driver**) cho từng thiết bị.",
          "**6. Bảo vệ (Protection) & An toàn (Security)**: **Protection** kiểm soát quyền truy cập nội bộ của tiến trình/user vào tài nguyên (dùng **UID**, **GID**, cơ chế nâng quyền *Privilege escalation*); **Security** bảo vệ hệ thống trước tấn công trong và ngoài (virus, sâu, DoS, đánh cắp danh tính).",
          "**7. Hệ vỏ (Shell) & Dịch vụ HĐH**: Cung cấp giao diện người dùng (**CLI** dòng lệnh hoặc **GUI** đồ họa), dịch vụ nạp & thực thi chương trình, truy cập I/O, thao tác file, giao tiếp mạng và phát hiện lỗi."
        ]
      },
      {
        "section": "1.3 Các khái niệm về HĐH",
        "title": "Lời gọi hệ thống (System Calls) — 11 bước & POSIX / Win32",
        "summary": "System Call là cầu nối duy nhất để chương trình ở User mode yêu cầu dịch vụ từ Kernel. Ví dụ hàm thư viện C `printf()` bên trong sẽ gọi System Call `write()`.",
        "points": [
          "**11 bước thực hiện `read(fd, buffer, nbytes)` (MOS Fig 1-17)**: **(1–3)** Chương trình đẩy 3 tham số (`nbytes`, `&buffer`, `fd`) vào stack theo thứ tự ngược → **(4)** Gọi thủ tục thư viện `read` → **(5)** Thủ tục thư viện đặt **mã số system call** vào thanh ghi → **(6)** Thực thi lệnh **`TRAP`** chuyển sang Kernel mode → **(7)** Kernel tra **bảng điều phối (dispatch table)** theo mã số → **(8)** Chạy **System Call Handler** tương ứng → **(9)** Trả điều khiển về thủ tục thư viện (quay lại User mode) → **(10)** Trả kết quả về chương trình gọi → **(11)** Tăng `SP` để dọn dẹp tham số khỏi stack.",
          "**Nhóm System Call POSIX tiêu biểu**: **Quản lý Tiến trình**: `fork()` (tạo tiến trình con), `waitpid()` (cha chờ con kết thúc), `execve()` (nạp chương trình mới đè lên không gian tiến trình), `exit()`; **Quản lý File**: `open()`, `close()`, `read()`, `write()`, `lseek()`, `stat()`; **Thư mục**: `mkdir()`, `rmdir()`, `link()` (tạo liên kết tên mới tới cùng file), `unlink()`, `mount()` (gắn hệ thống file thiết bị khác vào 1 thư mục), `umount()`; **Khác**: `chdir()`, `chmod()`, `kill()`, `time()`.",
          "**Vòng lặp hoạt động của Shell**: `while (TRUE)`: in dấu nhắc → đọc lệnh → gọi `fork()` tạo tiến trình con → tiến trình cha gọi `waitpid()` chờ → tiến trình con gọi `execve()` chạy lệnh. Không gian bộ nhớ tiến trình gồm 3 đoạn: **Text** (mã lệnh), **Data** (dữ liệu, tăng lên trên), **Stack** (ngăn xếp, tăng xuống dưới).",
          "**Win32 API**: Trên Windows, lập trình viên gọi các hàm thư viện Win32 (`CreateProcess`, `CreateFile`, `ReadFile`, `WriteFile`...) thay vì gọi trực tiếp system call nhân NT (không ánh xạ 1-1 như POSIX)."
        ],
        "tip": "Điểm cực hay ra thi: **Hàm thư viện** (như `printf`, `malloc`) chạy ở User mode và có thể gọi hoặc không gọi Kernel; còn **System Call** (`read`, `write`, `fork`) bắt buộc dùng lệnh `TRAP` để vào Kernel mode."
      },
      {
        "section": "1.3 Các khái niệm về HĐH",
        "title": "5 Kiến trúc (Cấu trúc) của Hệ điều hành",
        "summary": "Cách tổ chức mã nguồn bên trong HĐH ảnh hưởng trực tiếp tới tốc độ, độ tin cậy và khả năng bảo trì:",
        "points": [
          "**1. Hệ thống nguyên khối (Monolithic)**: Toàn bộ HĐH biên dịch thành một khối chạy chung trong Kernel mode (gồm: chương trình chính gọi thủ tục phục vụ → các thủ tục phục vụ thực hiện system call → các thủ tục tiện ích hỗ trợ). VD: **MS-DOS**, UNIX cổ, Linux. *Ưu*: tốc độ rất nhanh (gọi hàm trực tiếp). *Nhược*: 1 lỗi nhỏ ở driver có thể làm sập toàn bộ HĐH, khó bảo trì.",
          "**2. Hệ thống phân lớp (Layered)**: Chia HĐH thành các lớp xếp chồng lên nhau; mỗi lớp chỉ gọi dịch vụ của lớp ngay dưới nó. VD kinh điển: hệ thống **THE** của Dijkstra (6 lớp từ 0: phân bổ CPU → 1: quản lý bộ nhớ → 2: giao tiếp operator-process → 3: quản lý I/O → 4: chương trình user → 5: operator). *Ưu*: dễ thiết kế, dễ gỡ lỗi từ dưới lên, dễ mở rộng.",
          "**3. Máy ảo (Virtual Machine — VM/370)**: Lớp **Virtual Machine Monitor (Hypervisor)** chạy trực tiếp trên phần cứng và tạo ra nhiều **bản sao y hệt phần cứng trần**; mỗi máy ảo chạy một HĐH độc lập riêng biệt (cách ly hoàn toàn). Dùng lập lịch CPU để tạo CPU ảo, dùng spooling tạo thiết bị I/O ảo.",
          "**4. Mô hình Client–Server & 5. Microkernel**: Đẩy tối đa dịch vụ HĐH (hệ thống file, quản lý bộ nhớ, driver...) ra chạy như các **tiến trình Server ở User mode**; giữ lại phần nhân siêu nhỏ (**Microkernel** — VD: **CMU Mach**, **MINIX 3**) chỉ làm truyền thông điệp (**Message Passing**), ngắt cơ bản và lập lịch. *Ưu*: cực kỳ tin cậy (crash 1 server không sập kernel) và dễ mở rộng sang **hệ phân tán**; *Nhược*: tốn chi phí chuyển ngữ cảnh & truyền thông điệp nên chậm hơn Monolithic."
        ],
        "tables": [
          {
            "caption": "So sánh 5 kiến trúc Hệ điều hành",
            "headers": [
              "Kiến trúc",
              "Đặc điểm chính",
              "Ưu điểm",
              "Nhược điểm",
              "Ví dụ"
            ],
            "rows": [
              [
                "**Monolithic**",
                "Toàn bộ HĐH chạy chung trong Kernel mode",
                "Tốc độ rất cao (gọi hàm trực tiếp)",
                "Khó bảo trì, 1 lỗi driver làm sập toàn HĐH",
                "MS-DOS, UNIX cổ, Linux"
              ],
              [
                "**Layered**",
                "Chia nhiều lớp, lớp trên chỉ gọi lớp ngay dưới",
                "Dễ thiết kế, dễ gỡ lỗi từ dưới lên",
                "Khó phân lớp hợp lý, tốn chi phí gọi qua nhiều lớp",
                "THE (Dijkstra, 6 lớp)"
              ],
              [
                "**Virtual Machine**",
                "Hypervisor tạo nhiều bản sao phần cứng trần",
                "Cách ly tuyệt đối, chạy nhiều HĐH cùng lúc",
                "Tốn tài nguyên mô phỏng phần cứng",
                "IBM VM/370, VMware"
              ],
              [
                "**Client–Server / Microkernel**",
                "Đẩy dịch vụ ra User space, nhân siêu nhỏ truyền thông điệp",
                "Cực kỳ tin cậy, dễ mở rộng sang hệ phân tán",
                "Chậm hơn Monolithic do chi phí truyền thông điệp",
                "CMU Mach, MINIX 3"
              ]
            ]
          }
        ]
      }
    ],
    "2": [
      {
        "section": "2.1 Tiến trình",
        "title": "Mô hình Tiến trình, Khởi tạo, Kết thúc & Phân cấp",
        "summary": "Tiến trình (Process) là một chương trình đang thực thi (thực thể động), khác với Chương trình (Program) chỉ là tệp mã lệnh tĩnh trên đĩa.",
        "points": [
          "**Giả song song (Pseudoparallelism)**: Trên hệ thống 1 CPU, tại mỗi thời điểm chỉ có **duy nhất 1 tiến trình thực sự chạy**; HĐH chuyển đổi nhanh CPU giữa các tiến trình tạo cảm giác chạy đồng thời. Mỗi tiến trình có một **CPU ảo** riêng (PC, thanh ghi, stack), không gian địa chỉ (Text, Data, Stack) và tài nguyên riêng (file đang mở, tiến trình con...).",
          "**4 sự kiện khởi tạo tiến trình**: (1) Khởi động hệ thống (*System initialization* — tạo tiến trình nền **daemon** & foreground); (2) Tiến trình đang chạy gọi System Call tạo tiến trình mới (VD: `fork()` trên UNIX, `CreateProcess()` trên Windows); (3) Người dùng yêu cầu mở ứng dụng; (4) Khởi chạy một công việc xử lý lô (*Batch job*).",
          "**Cơ chế UNIX `fork()` & `exec()`**: `fork()` tạo tiến trình con là **bản sao giống hệt không gian địa chỉ của cha** (trả về `0` ở con, trả về `PID của con` ở cha). Sau đó con thường gọi `exec()` để **thay thế toàn bộ không gian bộ nhớ** bằng chương trình mới.",
          "**4 điều kiện kết thúc tiến trình**: (1) Kết thúc bình thường (*Normal exit* — **tự nguyện**, gọi `exit()`); (2) Kết thúc do lỗi phát hiện được (*Error exit* — **tự nguyện**, VD không mở được file); (3) Lỗi nghiêm trọng (*Fatal error* — **không tự nguyện**, VD chia cho 0, truy cập bộ nhớ trái phép); (4) Bị tiến trình khác hủy (*Killed* — **không tự nguyện**, gọi `kill()`).",
          "**Phân cấp tiến trình**: **UNIX** quản lý theo **cây tiến trình** (gốc là `init`) và nhóm tiến trình (**process group** — 1 tín hiệu có thể gửi tới cả nhóm). **Windows** **không có khái niệm phân cấp tiến trình** — mọi tiến trình đều ngang hàng (cha chỉ nhận được một *handle* điều khiển con và có thể truyền handle này đi)."
        ]
      },
      {
        "section": "2.1 Tiến trình",
        "title": "Trạng thái Tiến trình, Bảng Tiến trình (PCB) & Context Switch",
        "summary": "Trong vòng đời, tiến trình chuyển đổi giữa các trạng thái và toàn bộ thông tin để tạm dừng/tiếp tục nó được lưu trong PCB.",
        "points": [
          "**Mô hình 3 trạng thái cốt lõi (MOS)**: **Running** (đang chiếm CPU), **Ready** (đủ điều kiện chạy, đang chờ đến lượt CPU), **Blocked / Waiting** (bị chặn chờ sự kiện bên ngoài như I/O xong, không thể chạy dù CPU rảnh). *(Mô hình mở rộng 5 trạng thái thêm **New** và **Terminated**)*.",
          "**4 chuyển đổi trạng thái hợp lệ**: (1) `Running → Blocked` (tiến trình tự gọi I/O hoặc chờ sự kiện); (2) `Running → Ready` (hết quantum thời gian hoặc bị tiến trình ưu tiên cao hơn chiếm quyền); (3) `Ready → Running` (bộ lập lịch chọn chạy); (4) `Blocked → Ready` (sự kiện/I/O hoàn tất). **Lưu ý**: KHÔNG có chuyển đổi trực tiếp `Blocked → Running` hay `Ready → Blocked`!",
          "**Khối điều khiển tiến trình (PCB — Process Control Block / Process Table Entry)**: Mảng cấu trúc trong kernel lưu 3 nhóm thông tin: **(a) Quản lý tiến trình** (Thanh ghi, PC, PSW, SP, trạng thái, độ ưu tiên, PID, PPID); **(b) Quản lý bộ nhớ** (con trỏ tới đoạn Text/Data/Stack hoặc bảng trang); **(c) Quản lý File** (thư mục gốc, thư mục hiện hành, bảng mô tả file đang mở, UID/GID).",
          "**Chuyển đổi ngữ cảnh (Context Switch)**: Khi chuyển CPU từ tiến trình P0 sang P1, kernel phải lưu toàn bộ trạng thái P0 vào `PCB0` và nạp lại trạng thái từ `PCB1`. Context Switch là **chi phí thuần túy (pure overhead)** — CPU không làm việc hữu ích nào trong lúc chuyển."
        ],
        "tables": [
          {
            "caption": "4 chuyển đổi trạng thái hợp lệ của Tiến trình",
            "headers": [
              "Chuyển đổi",
              "Nguyên nhân",
              "Ghi chú quan trọng"
            ],
            "rows": [
              [
                "`Running → Blocked`",
                "Tiến trình tự gọi I/O hoặc chờ sự kiện/tài nguyên",
                "Tiến trình tự nhả CPU vì không thể chạy tiếp"
              ],
              [
                "`Running → Ready`",
                "Hết quantum thời gian hoặc bị tiến trình ưu tiên cao hơn chiếm CPU",
                "Do bộ lập lịch (Preemptive) thu hồi CPU"
              ],
              [
                "`Ready → Running`",
                "Bộ lập lịch chọn tiến trình cấp CPU",
                "Do Dispatcher nạp ngữ cảnh từ PCB"
              ],
              [
                "`Blocked → Ready`",
                "Thao tác I/O hoặc sự kiện đang chờ đã hoàn tất",
                "**Không** nhảy thẳng từ `Blocked → Running`"
              ]
            ]
          }
        ]
      },
      {
        "section": "2.2 Luồng (Threads)",
        "title": "Mô hình Luồng: Chia sẻ vs Riêng tư & 4 Ích lợi",
        "summary": "Luồng (Thread / Lightweight Process) là đơn vị cơ bản sử dụng CPU bên trong một tiến trình. Một tiến trình là nơi nhóm tài nguyên, còn luồng là các dòng thực thi trên CPU.",
        "points": [
          "**Thành phần DÙNG CHUNG giữa các luồng cùng tiến trình**: Không gian địa chỉ (mã lệnh Text, dữ liệu Data/Heap), Biến toàn cục (Global variables), Các file đang mở (Open files), Tiến trình con, Báo thức đang chờ (Pending alarms), Tín hiệu (Signals), Thông tin hạch toán.",
          "**Thành phần RIÊNG của từng luồng**: **Program Counter (PC)** (biết đang chạy lệnh nào), **Tập thanh ghi (Registers)**, **Ngăn xếp (Stack)** (chứa biến cục bộ và lịch sử gọi hàm riêng của luồng), **Trạng thái (State)**.",
          "**4 ích lợi của đa luồng**: (1) **Khả năng hồi đáp** (VD Word Processor 3 luồng: 1 luồng nhận phím, 1 luồng định dạng lại trang, 1 luồng tự động lưu đĩa → gõ không bị đơ); (2) **Chia sẻ tài nguyên** dễ dàng vì dùng chung không gian địa chỉ; (3) **Kinh tế** (tạo luồng nhanh hơn tạo tiến trình 10–100 lần, chuyển luồng nhẹ hơn nhiều); (4) **Tận dụng kiến trúc đa bộ xử lý (Multiprocessor)** (VD Web Server có **Dispatcher thread** nhận request và giao cho các **Worker thread** xử lý song song)."
        ],
        "tip": "Câu hỏi kinh điển: Luồng chia sẻ **Heap & biến toàn cục & file mở**, nhưng luôn có **PC, thanh ghi và Stack RIÊNG**!",
        "tables": [
          {
            "caption": "Tài nguyên DÙNG CHUNG vs RIÊNG của các Luồng (Threads) trong cùng 1 tiến trình",
            "headers": [
              "Dùng chung giữa các luồng (Per-process)",
              "Riêng của từng luồng (Per-thread)"
            ],
            "rows": [
              [
                "Không gian địa chỉ (Text/Code, Data, Heap)",
                "**Program Counter (PC)**"
              ],
              [
                "Biến toàn cục (Global variables)",
                "**Tập thanh ghi CPU (Registers)**"
              ],
              [
                "Các file đang mở (Open files)",
                "**Ngăn xếp (Stack)** — biến cục bộ & lời gọi hàm"
              ],
              [
                "Tiến trình con, Báo thức, Tín hiệu, Hạch toán",
                "**Trạng thái luồng (State)**"
              ]
            ]
          }
        ]
      },
      {
        "section": "2.2 Luồng (Threads)",
        "title": "3 Mô hình cài đặt Luồng: User-level, Kernel-level & Hybrid",
        "summary": "Luồng có thể được quản lý ở không gian người dùng, trong nhân HĐH, hoặc kết hợp cả hai:",
        "points": [
          "**1. Luồng mức User (User-level Threads)**: Toàn bộ thư viện luồng (run-time system: `thread_create`, `thread_exit`, `thread_wait`, `thread_yield`) và bảng luồng (**TCB**) nằm trong **user space** — **Kernel hoàn toàn không biết** về sự tồn tại của chúng (chỉ thấy 1 tiến trình/PCB). *Ưu*: Chuyển luồng cực nhanh (không cần trap vào kernel), chạy được trên mọi HĐH, ứng dụng tự chọn thuật toán lập lịch. *Nhược*: **Vấn đề Blocking** — nếu 1 luồng gọi blocking system call thì kernel chặn **cả tiến trình** (mọi luồng khác bị đứng theo); không tận dụng được nhiều CPU thực sự.",
          "**2. Luồng mức Kernel (Kernel-level Threads)**: Kernel quản lý trực tiếp bảng luồng và tự lập lịch từng luồng lên các CPU. *Ưu*: 1 luồng bị chặn không làm ảnh hưởng các luồng khác cùng tiến trình; chạy song song thật sự trên đa CPU. *Nhược*: Chi phí tạo, hủy và chuyển đổi luồng chậm hơn (phải gọi system call vào kernel).",
          "**3. Mô hình Lai (Hybrid — M:N)**: Ghép nhiều luồng mức user vào một số lượng luồng mức kernel để dung hòa tốc độ của user-level và khả năng không chặn/đa nhân của kernel-level."
        ],
        "tables": [
          {
            "caption": "So sánh 3 mô hình cài đặt Luồng",
            "headers": [
              "Tiêu chí",
              "User-level Threads",
              "Kernel-level Threads",
              "Hybrid (M:N)"
            ],
            "rows": [
              [
                "**Nơi quản lý TCB**",
                "Không gian User (thư viện run-time)",
                "Nhân Kernel",
                "Cả User & Kernel"
              ],
              [
                "**Tốc độ chuyển luồng**",
                "Rất nhanh (không cần trap vào kernel)",
                "Chậm hơn (phải qua system call)",
                "Nhanh (cân bằng)"
              ],
              [
                "**1 luồng bị block I/O**",
                "**Chặn toàn bộ tiến trình**",
                "Các luồng khác vẫn chạy bình thường",
                "Không chặn toàn bộ tiến trình"
              ],
              [
                "**Tận dụng đa CPU**",
                "Không (kernel chỉ thấy 1 tiến trình)",
                "Có — chạy song song thật sự",
                "Có"
              ]
            ]
          }
        ]
      },
      {
        "section": "2.3 Lập lịch CPU",
        "title": "Nguyên lý Lập lịch, 3 Mức, 5 Tiêu chí & Độc quyền vs Không độc quyền",
        "summary": "Lập lịch CPU quyết định chọn tiến trình nào trong hàng đợi Ready được cấp CPU tiếp theo để tối ưu hiệu năng hệ thống.",
        "points": [
          "**Chu kỳ CPU–I/O Burst**: Tiến trình luân phiên giữa pha tính toán CPU (CPU burst) và pha chờ I/O (I/O burst). **CPU-bound (Compute-bound)** có CPU burst dài, ít I/O; **I/O-bound** có CPU burst rất ngắn, chờ I/O liên tục (nên ưu tiên chạy nhanh để giữ thiết bị I/O luôn bận).",
          "**3 mức lập lịch**: **Admission (Long-term)** quyết định nhận job nào vào hệ thống; **Memory (Medium-term)** quyết định swap tiến trình nào giữa RAM và đĩa; **CPU (Short-term)** quyết định tiến trình Ready nào trong RAM được chạy ngay lúc này.",
          "**4 thời điểm bộ lập lịch quyết định**: (1) `Running → Blocked` (chờ I/O); (2) `Running → Ready` (hết quantum / ngắt đồng hồ); (3) `Blocked/New → Ready` (I/O xong hoặc tạo mới); (4) Tiến trình kết thúc (`Terminated`).",
          "**Độc quyền (Nonpreemptive)** vs **Không độc quyền (Preemptive)**: **Nonpreemptive** chỉ chuyển CPU ở thời điểm (1) và (4) — tiến trình chạy đến khi tự nhả hoặc bị chặn; **Preemptive** có thể thu hồi CPU cưỡng bức ở (2) và (3) nhờ ngắt đồng hồ.",
          "**5 tiêu chí tối ưu**: **CPU Utilization** (Max — CPU luôn bận), **Throughput** (Max — số tiến trình xong/đơn vị thời gian), **Turnaround Time** (Min — tổng thời gian từ lúc đến đến lúc xong = Chờ + Chạy), **Waiting Time** (Min — tổng thời gian ngồi chờ trong Ready queue), **Response Time** (Min — từ lúc gửi yêu cầu đến khi có phản hồi đầu tiên, cực quan trọng với hệ tương tác)."
        ]
      },
      {
        "section": "2.3 Lập lịch CPU",
        "title": "Các thuật toán Lập lịch: Batch, Interactive, Real-Time & Luồng",
        "summary": "Mỗi loại hệ thống có mục tiêu khác nhau nên dùng thuật toán lập lịch khác nhau:",
        "points": [
          "**Hệ thống xử lý lô (Batch)**: **FCFS (First-Come, First-Served)** — không độc quyền, dễ cài đặt nhưng dễ bị **hiệu ứng đoàn xe (Convoy effect)** khi 1 tiến trình dài chặn hàng loạt tiến trình ngắn phía sau. **SJF (Shortest-Job-First)** — nonpreemptive, **tối ưu thời gian chờ & xoay vòng trung bình** khi mọi tiến trình đến cùng lúc. **SRTF (Shortest-Remaining-Time-First)** — phiên bản preemptive của SJF (nếu tiến trình mới đến có burst nhỏ hơn thời gian còn lại của tiến trình đang chạy thì chiếm CPU ngay).",
          "**Hệ thống tương tác (Interactive) — Round Robin (RR)**: Mỗi tiến trình chạy tối đa 1 **quantum q** (thường 10–100 ms), chưa xong thì quay về cuối Ready queue. Với n tiến trình, không tiến trình nào phải chờ quá `(n − 1) × q`. Chọn `q`: quá lớn → thoái hóa thành FCFS/FIFO; quá nhỏ → tốn quá nhiều thời gian Context Switch. RR có thời gian hồi đáp tốt hơn nhưng turnaround trung bình lớn hơn SJF.",
          "**Priority Scheduling (Theo độ ưu tiên)**: Cấp CPU cho tiến trình ưu tiên cao nhất (SJF là trường hợp đặc biệt khi độ ưu tiên = `1 / burst`). **Nhược điểm**: gây **Đói CPU (Starvation)** cho tiến trình ưu tiên thấp → **Giải pháp**: **Lão hóa (Aging)** (tăng dần độ ưu tiên theo thời gian chờ) hoặc **Nhiều lớp hàng đợi ưu tiên (Multiple Queues)**.",
          "**Hệ thống Thời gian thực (Real-Time)**: Với *m* sự kiện định kỳ, mỗi sự kiện *i* có chu kỳ `Pᵢ` và thời gian xử lý CPU `Cᵢ`, hệ thống chỉ lập lịch được (schedulable) nếu thỏa điều kiện: `∑ (Cᵢ / Pᵢ) ≤ 1`.",
          "**Chính sách vs Cơ chế & Lập lịch Luồng**: **Cơ chế (Mechanism)** nằm trong kernel (thuật toán có tham số), **Chính sách (Policy)** do tiến trình user thiết lập (gán tham số ưu tiên). Với luồng: **Local Scheduling** (User-level — thư viện chọn luồng trong quantum của tiến trình, VD A1→A2→A3 rồi mới sang B) vs **Global Scheduling** (Kernel-level — kernel tự do xen kẽ mọi luồng của mọi tiến trình, VD A1→B1→A2→B2)."
        ],
        "tip": "Công thức tính nhanh: `Turnaround Time = Thời điểm hoàn thành − Thời điểm đến`; `Waiting Time = Turnaround Time − Burst Time`.",
        "tables": [
          {
            "caption": "Bảng tổng hợp các thuật toán Lập lịch CPU",
            "headers": [
              "Thuật toán",
              "Hệ thống",
              "Độc quyền?",
              "Ưu điểm",
              "Nhược điểm / Lưu ý"
            ],
            "rows": [
              [
                "**FCFS**",
                "Batch",
                "Độc quyền (Non-preemptive)",
                "Đơn giản, không bị đói CPU",
                "Hiệu ứng đoàn xe (Convoy effect), chờ TB lớn"
              ],
              [
                "**SJF**",
                "Batch",
                "Độc quyền (Non-preemptive)",
                "**Tối ưu** thời gian chờ & xoay vòng TB",
                "Khó biết trước CPU burst, có thể gây Starvation"
              ],
              [
                "**SRTF**",
                "Batch",
                "Không độc quyền (Preemptive)",
                "Tối ưu nhất khi tiến trình đến lệch thời điểm",
                "Tốn context switch, gây Starvation cho job dài"
              ],
              [
                "**Round Robin (RR)**",
                "Interactive",
                "Không độc quyền (Preemptive)",
                "Công bằng, **thời gian hồi đáp tốt**, không đói CPU",
                "Chọn `q` khó (`q` lớn → FIFO; `q` nhỏ → nhiều overhead)"
              ],
              [
                "**Priority**",
                "Interactive",
                "Cả hai loại",
                "Phục vụ ngay tác vụ quan trọng",
                "Gây **Starvation** → khắc phục bằng **Aging**"
              ]
            ]
          }
        ]
      },
      {
        "section": "2.4 Giao tiếp & Đồng bộ IPC",
        "title": "Điều kiện tranh đua, Đoạn găng & Các giải pháp Chờ bận (Busy Waiting)",
        "summary": "Khi các tiến trình tương tác (Cooperating processes) cùng truy cập dữ liệu chia sẻ, thiếu đồng bộ sẽ gây sai lệch dữ liệu (Race Condition).",
        "points": [
          "**Điều kiện tranh đua (Race Condition)**: Hai hay nhiều tiến trình đọc/ghi dữ liệu dùng chung đồng thời mà kết quả cuối cùng phụ thuộc vào thứ tự thực thi chính xác của chúng.",
          "**Đoạn găng (Critical Region / Critical Section) & 4 điều kiện loại trừ lẫn nhau**: (1) Không có 2 tiến trình cùng ở trong đoạn găng tại 1 thời điểm; (2) Không đặt giả định nào về tốc độ hay số lượng CPU; (3) Không tiến trình nào chạy **bên ngoài** đoạn găng được phép chặn tiến trình khác vào đoạn găng; (4) Không tiến trình nào phải chờ vô hạn để vào đoạn găng.",
          "**Giải pháp phần mềm (Busy Waiting)**: (a) **Lock Variables** — kiểm tra `lock == 0` rồi đặt `lock = 1` → **SAI**, vẫn bị race condition giữa lúc kiểm tra và lúc đặt khóa; (b) **Strict Alternation (Luân phiên)** — dùng biến `turn` → **vi phạm điều kiện 3** (tiến trình chậm ở ngoài CS chặn tiến trình nhanh vào lại CS); (c) **Giải pháp Peterson** — kết hợp `turn` và mảng `interested[2]`, thỏa cả 4 điều kiện cho 2 tiến trình nhưng vẫn **chờ bận** và khó mở rộng cho N tiến trình.",
          "**Giải pháp phần cứng (Busy Waiting)**: (a) **Vô hiệu hóa ngắt (Disabling Interrupts)** — nguy hiểm nếu giao cho user (quên bật lại sẽ treo toàn hệ thống) và **không bảo đảm loại trừ lẫn nhau trên hệ đa CPU**; (b) **Lệnh nguyên tử `TSL` (Test and Set Lock)** — CPU khóa bus bộ nhớ để đọc giá trị cũ của `lock` vào thanh ghi và ghi `1` vào `lock` trong **1 thao tác không thể bị ngắt**, dễ mở rộng cho N tiến trình.",
          "**Nhược điểm chung của Busy Waiting**: Lãng phí thời gian CPU vào vòng lặp kiểm tra liên tục và dễ gây **Bài toán đảo ngược ưu tiên (Priority Inversion Problem)** (tiến trình ưu tiên thấp giữ khóa, tiến trình ưu tiên cao cứ chiếm CPU chờ bận mãi → deadlock!)."
        ]
      },
      {
        "section": "2.4 Giao tiếp & Đồng bộ IPC",
        "title": "Sleep & Wakeup, Semaphore, Monitor, Message Passing & 3 Bài toán kinh điển",
        "summary": "Để khắc phục nhược điểm chờ bận, tiến trình chưa vào được đoạn găng sẽ bị chặn (Blocked) nhường CPU cho tiến trình khác.",
        "points": [
          "**Sleep & Wakeup thô**: Gồm `sleep()` (tự chuyển sang Blocked) và `wakeup(P)` (đánh thức P về Ready). **Lỗi cố hữu — Lost Wakeup (Mất tín hiệu đánh thức)**: trong bài toán Producer–Consumer, biến `count` không được bảo vệ nên tín hiệu `wakeup()` có thể gửi tới lúc tiến trình kia chưa kịp ngủ và bị mất → cả 2 cùng ngủ mãi mãi.",
          "**Semaphore (Dijkstra, 1965)**: Biến nguyên `s` với 2 thao tác **nguyên tử** (không thể bị ngắt giữa chừng): **`down(s)`** (hay `P`/`wait` — nếu `s > 0` thì giảm `s`, nếu `s == 0` thì ngủ/block) và **`up(s)`** (hay `V`/`signal` — tăng `s`, nếu có tiến trình đang chờ thì đánh thức 1 tiến trình). Dùng để loại trừ lẫn nhau (**Binary Semaphore / Mutex** khởi tạo = 1) và đồng bộ thứ tự/tài nguyên (**Counting Semaphore**).",
          "**Monitor (Hoare 1974 & Brinch Hansen 1975)**: Cấu trúc đồng bộ mức **ngôn ngữ lập trình** (gom dữ liệu chia sẻ và thủ tục vào 1 khối). Trình biên dịch **tự động đảm bảo loại trừ lẫn nhau** (tại 1 thời điểm chỉ 1 tiến trình được hoạt động trong monitor). Đồng bộ điều kiện nhờ **biến điều kiện (Condition variable)** với `wait()` và `signal()` (tránh nhầm lẫn thứ tự `down/up` dễ gây deadlock như Semaphore).",
          "**Message Passing (Truyền thông điệp)**: Dùng 2 lời gọi `send(P, message)` và `receive(Q, message)` mà không cần bộ nhớ chia sẻ → hoạt động tốt cả trên **hệ thống phân tán (nhiều máy qua mạng)**. Liên kết trực tiếp giữa mỗi cặp tiến trình thường là hai hướng.",
          "**3 bài toán đồng bộ kinh điển**: (1) **Bounded-Buffer (Producer–Consumer)** — đồng bộ kho đệm hữu hạn bằng 3 semaphore `mutex=1, empty=N, full=0`; (2) **Readers and Writers** — nhiều người đọc cùng lúc được, nhưng người ghi phải độc quyền; (3) **Dining Philosophers (5 triết gia ăn tối)** — minh họa tranh chấp nhiều tài nguyên và nguy cơ deadlock/starvation."
        ],
        "tip": "Phân biệt nhanh: **Semaphore** do HĐH cung cấp, lập trình viên tự đặt `down/up` (sai thứ tự là deadlock); **Monitor** do ngôn ngữ lập trình cung cấp, tự động loại trừ lẫn nhau.",
        "tables": [
          {
            "caption": "So sánh các giải pháp đồng bộ hóa tiến trình (IPC)",
            "headers": [
              "Giải pháp",
              "Chờ bận?",
              "Loại trừ lẫn nhau?",
              "Nhược điểm / Đặc điểm nổi bật"
            ],
            "rows": [
              [
                "**Lock Variable**",
                "Có",
                "**Không** (vẫn race condition)",
                "Kiểm tra & đặt khóa không nguyên tử"
              ],
              [
                "**Strict Alternation**",
                "Có",
                "Có (2 tiến trình)",
                "Vi phạm điều kiện 3 (tiến trình ngoài CS chặn tiến trình kia)"
              ],
              [
                "**Peterson**",
                "Có",
                "Có (2 tiến trình)",
                "Thỏa 4 điều kiện cho 2 tiến trình, khó mở rộng N tiến trình"
              ],
              [
                "**Disable Interrupts**",
                "Không",
                "Chỉ trên **1 CPU**",
                "Nguy hiểm nếu giao cho user; **thất bại trên đa CPU**"
              ],
              [
                "**Lệnh `TSL`**",
                "Có",
                "Có (N tiến trình, đa CPU)",
                "Lãng phí CPU, dễ gặp bài toán đảo ngược ưu tiên"
              ],
              [
                "**Sleep & Wakeup thô**",
                "Không",
                "Không an toàn",
                "Mắc lỗi **Lost Wakeup** (mất tín hiệu đánh thức)"
              ],
              [
                "**Semaphore**",
                "Không",
                "Có (N tiến trình)",
                "Dùng `down()`/`up()` nguyên tử; lập trình sai thứ tự dễ Deadlock"
              ],
              [
                "**Monitor**",
                "Không",
                "Có (tự động)",
                "Hỗ trợ ở mức ngôn ngữ lập trình, an toàn hơn Semaphore"
              ]
            ]
          }
        ]
      }
    ],
    "3": [
      {
        "title": "4 Điều kiện cần xảy ra Bế tắc (Coffman)",
        "points": [
          "Deadlock xảy ra khi **CẢ 4** điều kiện sau đồng thời thỏa mãn:",
          "1. **Loại trừ tương hỗ (Mutual Exclusion)**: Tài nguyên găng tại một thời điểm chỉ do 1 tiến trình giữ.",
          "2. **Giữ và chờ (Hold and Wait)**: Tiến trình đang giữ ít nhất 1 tài nguyên và chờ thêm tài nguyên khác.",
          "3. **Không trưng dụng (No Preemption)**: Không thể cưỡng bức thu hồi tài nguyên đang cấp cho tiến trình.",
          "4. **Chờ đợi vòng tròn (Circular Wait)**: Tồn tại chu trình P1 chờ P2 chờ ... chờ Pn chờ P1."
        ]
      },
      {
        "title": "4 Chiến lược xử lý Deadlock & Công thức tính nhanh",
        "points": [
          "**1. Bỏ qua (Ostrich Algorithm)**: Làm ngơ như không có bế tắc (phù hợp hệ thống ít xảy ra, tổn thất nhỏ; UNIX/Windows dùng phần nhiều).",
          "**2. Phát hiện & Khắc phục (Detection & Recovery)**: Cho phép xảy ra rồi phát hiện chu trình (đồ thị cấp phát: tiến trình là hình tròn, tài nguyên là hình vuông) và thu hồi/hủy tiến trình/rollback.",
          "**3. Dự báo & Tránh (Avoidance - Thuật toán Banker)**: Kiểm tra mỗi yêu cầu cấp phát có giữ hệ thống ở **trạng thái an toàn (Safe State)** không. Áp dụng khi xác suất nhỏ nhưng tổn thất lớn.",
          "**4. Phòng ngừa (Prevention)**: Thiết kế để **phá vỡ ít nhất 1 trong 4 điều kiện Coffman** (VD: SPOOLing phá Mutual Exclusion; yêu cầu xin toàn bộ tài nguyên một lúc phá Hold & Wait; đánh số thứ tự tài nguyên để xin tăng dần phá Circular Wait). Áp dụng khi bế tắc xuất hiện nhiều.",
          "**Công thức số tài nguyên tối thiểu không deadlock**: Có `N` tiến trình, mỗi tiến trình cần tối đa `K` đơn vị tài nguyên giống nhau → số đơn vị tối thiểu để *chắc chắn không deadlock* = **`N × (K - 1) + 1`**."
        ]
      }
    ],
    "4": [
      {
        "section": "4.1 Quản lý Bộ nhớ cơ bản",
        "title": "Địa chỉ Logic vs Vật lý, Phân vùng cố định & Thanh ghi Base/Limit",
        "summary": "Trình quản lý bộ nhớ (Memory Manager) quản lý phân cấp bộ nhớ (Cache → RAM → Disk) để cung cấp không gian bộ nhớ lớn, nhanh và an toàn cho các tiến trình.",
        "points": [
          "**Địa chỉ Logic (Logical / Virtual Address)** vs **Địa chỉ Vật lý (Physical Address)**: Địa chỉ logic do **CPU** sinh ra trong không gian riêng của tiến trình; Địa chỉ vật lý là địa chỉ thật được đưa lên bus bộ nhớ RAM. Nhiệm vụ cốt lõi là ánh xạ (binding) địa chỉ logic sang địa chỉ vật lý.",
          "**Đơn nhiệm không có Swapping/Paging**: 3 cách tổ chức đơn giản: (a) HĐH ở RAM thấp, 1 tiến trình user ở trên; (b) HĐH ở ROM cao (hệ nhúng); (c) Trình điều khiển ở ROM cao, HĐH ở RAM thấp (MS-DOS cổ).",
          "**Đa nhiệm với phân vùng cố định (Fixed Partitions)**: Chia sẵn RAM thành nhiều phân vùng kích thước cố định. Dùng **nhiều hàng đợi vào** (mỗi phân vùng 1 hàng đợi → dễ lãng phí khi phân vùng lớn bỏ trống mà hàng đợi nhỏ xếp dài) hoặc **đơn hàng đợi vào** (hiệu quả hơn nhưng tiến trình nhỏ có thể chiếm mất phân vùng lớn).",
          "**Tái cấp phát (Relocation) & Bảo vệ (Protection) bằng Base/Limit**: Phần cứng **MMU** dùng 2 thanh ghi đặc biệt: **Base** (địa chỉ vật lý nhỏ nhất của tiến trình) và **Limit** (phạm vi độ dài địa chỉ logic hợp lệ). Với mọi địa chỉ logic `A`: kiểm tra `0 ≤ A < Limit` (nếu sai → báo lỗi/trap bảo vệ!), sau đó tính **`Địa chỉ vật lý = Base + A`**."
        ]
      },
      {
        "section": "4.2 Swapping & Cấp phát động",
        "title": "Swapping, Phân mảnh Nội/Ngoại, Bitmap vs Linked List & 4 Thuật toán Fit",
        "summary": "Khi tổng bộ nhớ các tiến trình vượt quá RAM, HĐH dùng Swapping (đưa tiến trình ra đĩa rồi nạp lại) và quản lý phân vùng động.",
        "points": [
          "**Phân mảnh nội (Internal Fragmentation)** vs **Phân mảnh ngoại (External Fragmentation)**: **Phân mảnh nội** là phần dư bên **trong** vùng đã cấp cho tiến trình (vùng cấp lớn hơn nhu cầu — gặp ở phân vùng cố định và trang cuối của phân trang); **Phân mảnh ngoại** là tổng dung lượng các lỗ trống (**holes**) đủ lớn nhưng nằm **rải rác không liên tục** nên không cấp được cho tiến trình mới → khắc phục bằng **Nén bộ nhớ (Compaction)** (nhưng rất tốn CPU).",
          "**Phát triển động của tiến trình**: Trong phân vùng động, cấp thêm vùng trống giữa **Data (Heap)** (tăng lên trên) và **Stack** (tăng xuống dưới) để 2 đoạn này chia sẻ chung khoảng trống dự phòng.",
          "**Quản lý vùng nhớ trống**: **(1) Bitmaps**: chia RAM thành các đơn vị cấp phát nhỏ, mỗi đơn vị ứng với 1 bit (`0` = trống, `1` = đã cấp). Kích thước bitmap cố định, nhưng tìm chuỗi k bit `0` liên tiếp khá chậm. **(2) Linked Lists**: danh sách liên kết các nút `(P/H, địa chỉ bắt đầu, độ dài)`. Khi 1 tiến trình kết thúc có 4 trường hợp hợp nhất lỗ trống (trước/sau là P hay H).",
          "**4 thuật toán cấp phát động (chọn hole cho tiến trình kích thước n)**: **First Fit** (chọn hole **đầu tiên** đủ lớn — nhanh và hiệu quả nhất); **Next Fit** (tìm từ **vị trí dừng lần trước** — hiệu quả hơi kém First Fit); **Best Fit** (duyệt hết, chọn hole **nhỏ nhất** đủ lớn — chậm và tạo nhiều lỗ vụn siêu nhỏ vô dụng); **Worst Fit** (duyệt hết, chọn hole **lớn nhất** — ít hiệu quả thực tế)."
        ],
        "tip": "Mẹo thi trắc nghiệm: **Best Fit** nghe có vẻ tốt nhưng thực tế lại sinh nhiều mảnh vụn siêu nhỏ (phân mảnh ngoại nặng) và chậm hơn **First Fit**!",
        "tables": [
          {
            "caption": "So sánh 4 thuật toán cấp phát bộ nhớ động (chọn Hole kích thước n)",
            "headers": [
              "Thuật toán",
              "Cách chọn vùng trống (Hole)",
              "Tốc độ",
              "Đặc điểm thực tế"
            ],
            "rows": [
              [
                "**First Fit**",
                "Chọn hole **đầu tiên** đủ lớn từ đầu danh sách",
                "Nhanh",
                "Hiệu quả cao, cân bằng tốt nhất thực tế"
              ],
              [
                "**Next Fit**",
                "Chọn hole đầu tiên đủ lớn **từ vị trí dừng trước**",
                "Nhanh",
                "Hiệu quả hơi kém First Fit (hay cắt nhỏ vùng lớn cuối RAM)"
              ],
              [
                "**Best Fit**",
                "Duyệt hết, chọn hole **nhỏ nhất** nhưng đủ lớn",
                "Chậm",
                "Sinh nhiều mảnh vụn siêu nhỏ vô dụng (phân mảnh ngoại nặng)"
              ],
              [
                "**Worst Fit**",
                "Duyệt hết, chọn hole **lớn nhất** hiện có",
                "Chậm",
                "Kỳ vọng phần thừa còn dùng được, nhưng thực tế kém hiệu quả"
              ]
            ]
          }
        ]
      },
      {
        "section": "4.3 Bộ nhớ ảo & Phân trang",
        "title": "Bộ nhớ ảo, Phân trang (Paging), PTE, Bảng trang 2 mức & TLB",
        "summary": "Bộ nhớ ảo tách không gian địa chỉ logic khỏi RAM vật lý, cho phép chạy chương trình lớn hơn cả RAM bằng cách chỉ nạp các phần đang cần.",
        "points": [
          "**Nguyên lý Phân trang (Paging)**: Chia không gian địa chỉ ảo thành các khối bằng nhau gọi là **Trang (Pages)**, chia RAM thành các khối cùng kích thước gọi là **Khung trang (Page Frames)** (thường 512B – 8KB, phổ biến 4KB). Tiến trình gồm n trang có thể nạp vào n khung trang **không liên tục** → **loại bỏ hoàn toàn phân mảnh ngoại**, chỉ còn phân mảnh nội ở trang cuối (trung bình ½ kích thước trang).",
          "**Ánh xạ địa chỉ qua MMU**: Địa chỉ ảo m bit = **Số trang ảo p** (`m − n` bit cao) + **Độ lệch Offset d** (`n` bit thấp, với kích thước trang `= 2ⁿ` byte). MMU dùng `p` làm chỉ số tra **Bảng trang (Page Table)** lấy **Số khung trang vật lý f**, rồi ghép `(f, d)` thành địa chỉ vật lý (Offset `d` **không bao giờ thay đổi**!).",
          "**Cấu trúc 1 Entry Bảng trang (PTE)**: Số khung trang (Page frame number), **Present/Absent bit** (`1` = đang nằm trong RAM, `0` = chưa nạp → gây **Page Fault**), **Protection bits** (R/W/X), **Modified / Dirty bit** (`1` = trang đã bị ghi sửa, phải ghi lại xuống đĩa trước khi thay thế), **Referenced bit** (trang vừa được đọc/ghi — phục vụ thay thế trang), **Caching disabled bit** (dùng cho Memory-mapped I/O).",
          "**Bảng trang đa cấp (2 mức)**: Với địa chỉ 32-bit và trang 4KB, bảng trang 1 mức cần `2²⁰ ≈ 1 triệu` entry (4MB/tiến trình). Tách thành 2 mức: **`PT1 (10 bit) | PT2 (10 bit) | Offset (12 bit)`** → chỉ giữ bảng trang cấp 1 (Top-level) và các bảng cấp 2 thực sự dùng trong RAM.",
          "**TLB (Translation Lookaside Buffer)**: Nếu bảng trang nằm trong RAM (trỏ bởi thanh ghi **PTBR**, độ dài **PTLR**), mỗi lệnh cần **2 lần truy cập RAM** (1 lần tra bảng trang + 1 lần đọc dữ liệu). **TLB** là bộ nhớ cache kết hợp tốc độ cao ngay trong MMU lưu các ánh xạ `(p → f)` hay dùng gần nhất để rút xuống 1 lần truy cập RAM."
        ],
        "tip": "Công thức nhanh: Kích thước trang `= 2ⁿ` ⇒ Offset có `n` bit; Không gian ảo `2ᵐ` byte ⇒ Số trang `= 2^(m−n)`. Khi đổi ngữ cảnh giữa 2 tiến trình, phải **xóa (flush) TLB**."
      },
      {
        "section": "4.3 Bộ nhớ ảo & Phân trang",
        "title": "Lỗi trang (Page Fault) & Các thuật toán Thay thế trang",
        "summary": "Khi tiến trình tham chiếu tới trang có Present bit = 0, MMU phát sinh Lỗi trang (Page Fault). Nếu RAM hết khung trống, HĐH phải chọn 1 trang nạn nhân (victim) để đẩy ra đĩa.",
        "points": [
          "**Optimal (Tối ưu — Bélády)**: Thay trang mà **xa nhất trong tương lai** mới được dùng lại. Cho số lỗi trang ít nhất nhưng **không thể cài đặt thực tế** (dùng làm chuẩn so sánh).",
          "**NRU (Not Recently Used)**: Dùng 2 bit **R (Referenced)** (bị xóa định kỳ theo ngắt đồng hồ) và **M (Modified)** để chia trang thành 4 lớp ưu tiên thay thế tăng dần: **Lớp 0** (`R=0, M=0` — chọn thay đầu tiên) → **Lớp 1** (`R=0, M=1`) → **Lớp 2** (`R=1, M=0`) → **Lớp 3** (`R=1, M=1` — giữ lại cuối cùng).",
          "**FIFO (First-In, First-Out)**: Thay trang được nạp vào RAM sớm nhất. Đơn giản nhưng có thể đẩy nhầm trang đang dùng rất thường xuyên và mắc **Bất thường Bélády** (tăng số khung trang nhưng số lỗi trang lại tăng!).",
          "**Second Chance & Clock**: Cải tiến FIFO bằng bit **R**: kiểm tra trang cũ nhất, nếu `R = 0` thì thay ngay; nếu `R = 1` thì đặt lại `R = 0`, đẩy xuống cuối hàng đợi (cho cơ hội thứ 2) và xét trang kế. **Clock** cài đặt Second Chance bằng danh sách vòng và 1 kim đồng hồ (tránh thao tác di chuyển nút).",
          "**LRU (Least Recently Used) & Aging**: **LRU** thay trang **lâu nhất chưa được sử dụng** (hiệu quả gần Optimal nhưng tốn phần cứng theo dõi mỗi lần truy cập). **Aging** xấp xỉ LRU bằng phần mềm: mỗi trang có bộ đếm dịch phải 1 bit sau mỗi nhịp đồng hồ rồi chèn bit `R` vào bit cao nhất (MSB) → chọn trang có giá trị bộ đếm nhỏ nhất để thay."
        ],
        "tip": "Nhớ nhanh: Chỉ **Optimal** và **LRU** (các thuật toán ngăn xếp) mới **không bao giờ** bị Bất thường Bélády; **FIFO** thì có thể bị!",
        "tables": [
          {
            "caption": "Bảng so sánh các thuật toán Thay thế trang (Page Replacement)",
            "headers": [
              "Thuật toán",
              "Thông tin sử dụng",
              "Bất thường Bélády?",
              "Đặc điểm cốt lõi"
            ],
            "rows": [
              [
                "**Optimal**",
                "Chuỗi tham chiếu tương lai",
                "Không",
                "Ít lỗi trang nhất, không cài được thực tế (dùng làm chuẩn)"
              ],
              [
                "**NRU**",
                "Bit `R` và bit `M`",
                "Có thể",
                "4 lớp ưu tiên thay thế: `(0,0) → (0,1) → (1,0) → (1,1)`"
              ],
              [
                "**FIFO**",
                "Thứ tự thời điểm nạp",
                "**Có**",
                "Đơn giản nhưng có thể đuổi nhầm trang đang dùng nhiều"
              ],
              [
                "**Second Chance / Clock**",
                "Thứ tự FIFO + bit `R`",
                "Có thể",
                "Nếu `R=1` thì xóa `R=0` cho cơ hội 2; Clock dùng danh sách vòng"
              ],
              [
                "**LRU**",
                "Thời điểm truy cập gần nhất",
                "Không",
                "Hiệu quả gần Optimal nhưng tốn phần cứng theo dõi"
              ],
              [
                "**Aging**",
                "Bộ đếm dịch phải + bit `R`",
                "Không đáng kể",
                "Xấp xỉ LRU hiệu quả bằng phần mềm sau mỗi nhịp đồng hồ"
              ]
            ]
          }
        ]
      },
      {
        "section": "4.4 Cách thực hiện",
        "title": "4 Thời điểm HĐH tham gia, 10 bước Xử lý Lỗi trang & Khóa trang",
        "summary": "Các vấn đề cài đặt thực tế của hệ thống phân trang trong nhân HĐH (MOS Section 3.6):",
        "points": [
          "**4 thời điểm HĐH tham gia vào phân trang**: (1) **Khởi tạo tiến trình** (xác định kích thước chương trình/dữ liệu, tạo bảng trang & vùng swap); (2) **Thực thi tiến trình** (nạp lại MMU/PTBR cho tiến trình mới và **flush TLB**); (3) **Khi xảy ra lỗi trang** (xác định địa chỉ ảo lỗi, chọn trang thay thế, nạp trang mới); (4) **Kết thúc tiến trình** (giải phóng bảng trang, khung trang và vùng swap).",
          "**10 bước xử lý Lỗi trang (Page Fault Handling)**: (1) Phần cứng trap vào kernel → (2) Lưu thanh ghi đa năng & PC → (3) HĐH xác định trang ảo gây lỗi → (4) Kiểm tra địa chỉ hợp lệ & tìm khung trang trống (hoặc chọn trang nạn nhân) → (5) Nếu trang nạn nhân có **Dirty bit = 1**, ghi nó ra đĩa trước → (6) Nạp trang mới từ đĩa vào khung trang (tiến trình bị block trong lúc chờ đĩa) → (7) Cập nhật bảng trang (đặt `Present = 1`) → (8) Lùi PC để **khởi động lại lệnh gây lỗi** → (9) Đưa tiến trình lỗi vào Ready queue → (10) Khôi phục thanh ghi và tiếp tục chạy.",
          "**Khóa trang trong bộ nhớ (Pinning / Locking Pages)**: Khi tiến trình A đang thực hiện I/O (DMA ghi dữ liệu từ đĩa vào buffer trong RAM), nếu tiến trình B gây lỗi trang và chọn đúng trang buffer của A để đẩy ra ngoài, DMA sẽ ghi đè dữ liệu vào tiến trình mới! Do đó HĐH phải **khóa (lock/pin)** các trang đang làm buffer I/O, miễn bị chọn làm nạn nhân.",
          "**Kho sao lưu (Backing Store) & Tách Chính sách–Cơ chế**: Vùng swap trên đĩa có thể cấp phát **tĩnh** (cấp sẵn trọn vẹn kích thước tiến trình) hoặc **động** (chỉ cấp khối đĩa khi đẩy trang ra). Kiến trúc microkernel tách cơ chế xử lý lỗi trang (trong kernel) khỏi chính sách chọn trang thay thế (ở **External Pager** ngoài user space)."
        ]
      },
      {
        "section": "4.5 Phân đoạn (Segmentation)",
        "title": "Phân đoạn & Kết hợp Phân đoạn–Phân trang trên Intel Pentium",
        "summary": "Phân trang chỉ cung cấp 1 không gian địa chỉ 1 chiều, khiến các bảng động (Stack, Heap, Symbol table...) có thể phình to và đụng nhau. Phân đoạn giải quyết triệt để điều này.",
        "points": [
          "**Nguyên lý Phân đoạn (Segmentation)**: Cung cấp cho lập trình viên **nhiều không gian địa chỉ 2 chiều độc lập** dưới dạng `(số đoạn, độ lệch)`. Mỗi đoạn (Code, Data, Stack, Thư viện...) bắt đầu từ địa chỉ 0, có thể **tăng/giảm kích thước độc lập** mà không chạm vào đoạn khác, đồng thời dễ chia sẻ và gán quyền bảo vệ riêng (Read-only cho Code, Read/Write cho Data).",
          "**So sánh Phân trang vs Phân đoạn**: Phân trang là **1 chiều**, kích thước **cố định** (do phần cứng quyết định), **vô hình** với lập trình viên, bị **phân mảnh nội**; Phân đoạn là **2 chiều**, kích thước **thay đổi** theo logic chương trình, **hữu hình** với lập trình viên, bị **phân mảnh ngoại (checkerboarding)** → phải nén (compaction).",
          "**Kết hợp Phân đoạn + Phân trang trên Intel Pentium**: Quá trình dịch địa chỉ qua 2 bước: **(Bước 1 — Phân đoạn)** Dùng **Selector 16-bit** (13 bit Index + 1 bit **TI** chọn bảng **GDT** toàn cục hay **LDT** cục bộ + 2 bit **RPL** mức ưu tiên) để tra **Segment Descriptor** lấy địa chỉ cơ sở đoạn, cộng với Offset (sau khi kiểm tra Limit) → tạo ra **Địa chỉ tuyến tính (Linear Address) 32-bit**. **(Bước 2 — Phân trang 2 mức)** Tách Linear Address thành `Dir (10 bit) | Page (10 bit) | Offset (12 bit)` qua Page Directory và Page Table → **Địa chỉ vật lý**.",
          "**4 mức bảo vệ đồng tâm (Rings) trên Pentium**: Từ **Ring 0** (Kernel — quyền cao nhất) → Ring 1 (System calls) → Ring 2 (Shared libraries) → **Ring 3** (User programs — quyền thấp nhất). Chương trình ở vòng ngoài không thể truy cập trực tiếp dữ liệu vòng trong."
        ],
        "tables": [
          {
            "caption": "So sánh Phân trang (Paging) vs Phân đoạn (Segmentation)",
            "headers": [
              "Tiêu chí",
              "Phân trang (Paging)",
              "Phân đoạn (Segmentation)"
            ],
            "rows": [
              [
                "**Không gian địa chỉ**",
                "1 chiều (tuyến tính)",
                "**Nhiều không gian 2 chiều** `(segment, offset)`"
              ],
              [
                "**Kích thước khối**",
                "Cố định (do phần cứng quy định, VD 4KB)",
                "Thay đổi linh hoạt theo logic chương trình"
              ],
              [
                "**Lập trình viên có biết?**",
                "Không (hoàn toàn trong suốt)",
                "Có (nhìn thấy các đoạn Code, Data, Stack...)"
              ],
              [
                "**Loại phân mảnh**",
                "**Phân mảnh nội** (ở trang cuối)",
                "**Phân mảnh ngoại** (checkerboarding → cần nén)"
              ],
              [
                "**Chia sẻ & Bảo vệ**",
                "Khó (1 trang có thể lẫn cả code & data)",
                "Rất dễ (gán quyền R/W/X theo từng đoạn logic)"
              ]
            ]
          }
        ]
      }
    ],
    "5": [
      {
        "section": "5.1 Phần cứng Vào/Ra",
        "title": "Phân loại Thiết bị I/O, Device Controller & Địa chỉ Vào/Ra",
        "summary": "Thiết bị I/O cực kỳ đa dạng về tốc độ (từ bàn phím vài byte/s đến mạng/đĩa hàng trăm MB/s), được chia thành 2 nhóm lớn và giao tiếp qua Device Controller.",
        "points": [
          "**2 nhóm thiết bị I/O chính**: **(1) Thiết bị khối (Block devices)** — lưu dữ liệu theo khối kích thước cố định (512B – 32KB), mỗi khối có địa chỉ riêng để đọc/ghi độc lập (ổ cứng, SSD, CD-ROM, USB); lệnh đặc trưng: `read`, `write`, `seek`; hỗ trợ **memory-mapped**. **(2) Thiết bị ký tự (Character devices)** — truyền/nhận dòng ký tự nối tiếp, không có cấu trúc khối, **không đánh địa chỉ và không thể `seek`** (bàn phím, chuột, máy in, cổng nối tiếp, card mạng); lệnh: `get`, `put`.",
          "**Cấu tạo thiết bị I/O**: Gồm phần **cơ điện tử** (bản thân thiết bị) và phần **điện tử** (**Device Controller / Adapter** — 1 controller có thể điều khiển nhiều thiết bị). Nhiệm vụ của Disk Controller: chuyển luồng bit nối tiếp từ đĩa thành khối byte, kiểm tra & sửa lỗi (ECC), rồi chuyển vào RAM.",
          "**Cổng Vào/Ra (I/O Port) & 3 cách đánh địa chỉ I/O**: Cổng I/O là các thanh ghi điều khiển/trạng thái/dữ liệu trên controller. **(a) Không gian I/O tách biệt**: dùng lệnh CPU đặc biệt (`IN`/`OUT`); **(b) Memory-Mapped I/O**: cổng I/O dùng chung không gian địa chỉ với RAM → truy cập bằng lệnh đọc/ghi bộ nhớ thường (viết driver bằng C thuần, không cần Assembly), nhưng phải **tắt caching** cho vùng địa chỉ I/O và giải mã địa chỉ bus; **(c) Hybrid** (kết hợp cả hai, VD Intel Pentium dùng I/O port cho thanh ghi điều khiển và memory-mapped cho bộ đệm màn hình)."
        ],
        "tables": [
          {
            "caption": "So sánh Thiết bị Khối (Block) vs Thiết bị Ký tự (Character)",
            "headers": [
              "Tiêu chí",
              "Thiết bị Khối (Block Device)",
              "Thiết bị Ký tự (Character Device)"
            ],
            "rows": [
              [
                "**Đơn vị dữ liệu**",
                "Khối kích thước cố định (512B – 32KB/64KB)",
                "Dòng ký tự nối tiếp (không có cấu trúc khối)"
              ],
              [
                "**Đánh địa chỉ & `seek`**",
                "Có địa chỉ từng khối, **hỗ trợ `seek` ngẫu nhiên**",
                "Không đánh địa chỉ, **không thể `seek`**"
              ],
              [
                "**Lệnh đặc trưng**",
                "`read`, `write`, `seek`",
                "`get`, `put`"
              ],
              [
                "**Ví dụ tiêu biểu**",
                "Đĩa cứng (HDD), SSD, CD-ROM, USB",
                "Bàn phím, chuột, máy in, cổng nối tiếp RS-232, card mạng"
              ]
            ]
          }
        ]
      },
      {
        "section": "5.1 Phần cứng Vào/Ra",
        "title": "3 Phương pháp truyền dữ liệu I/O: Polling, Interrupt & DMA",
        "summary": "Sự tiến hóa của 3 kỹ thuật truyền dữ liệu nhằm giải phóng CPU khỏi việc phải chờ đợi các thiết bị I/O chậm chạp:",
        "points": [
          "**1. Programmed I/O (Polling / Chờ bận)**: CPU chủ động lặp liên tục kiểm tra thanh ghi trạng thái thiết bị (`ready`, `busy`, `error`) rồi tự ghi từng byte dữ liệu. *Nhược điểm*: **CPU bị chiếm 100%** trong vòng lặp chờ bận (busy-wait), không làm được việc khác.",
          "**2. Interrupt-Driven I/O (Vào/Ra điều khiển bằng Ngắt)**: CPU gửi 1 byte đầu tiên rồi chuyển sang chạy tiến trình khác. Khi thiết bị xử lý xong byte đó, controller gửi tín hiệu **Ngắt (Interrupt)** tới **Interrupt Controller** → CPU tạm dừng, chạy trình phục vụ ngắt (ISR) để gửi byte kế tiếp. *Ưu*: tránh chờ bận; *Nhược*: vẫn phát sinh **1 ngắt cho mỗi byte/ký tự** (quá nặng với thiết bị tốc độ cao như đĩa cứng).",
          "**3. DMA (Direct Memory Access — Truy cập bộ nhớ trực tiếp)**: CPU chỉ cấu hình cho **DMA Controller** (địa chỉ RAM, số byte cần truyền, chiều đọc/ghi) rồi làm việc khác. DMA Controller trực tiếp điều khiển bus truyền **cả khối dữ liệu** giữa local buffer của thiết bị và RAM (chế độ *cycle stealing* từng từ hoặc *burst mode* cả khối). Chỉ khi xong **toàn bộ khối**, DMA mới phát **1 ngắt duy nhất** báo CPU."
        ],
        "tip": "So sánh in 1 chuỗi 1.000 ký tự: Programmed I/O = 0 ngắt nhưng CPU chờ bận suốt; Interrupt-Driven I/O = **1.000 ngắt**; DMA = **chỉ 1 ngắt duy nhất**!",
        "tables": [
          {
            "caption": "So sánh 3 phương pháp truyền dữ liệu Vào/Ra (truyền 1 khối N byte)",
            "headers": [
              "Tiêu chí",
              "Programmed I/O (Polling)",
              "Interrupt-Driven I/O",
              "DMA"
            ],
            "rows": [
              [
                "**Ai truyền dữ liệu vào RAM?**",
                "CPU chép từng byte",
                "CPU chép từng byte",
                "**Bộ điều khiển DMA** tự truyền cả khối"
              ],
              [
                "**CPU có chờ bận?**",
                "**Có (chiếm 100% CPU)**",
                "Không",
                "Không"
              ],
              [
                "**Số lần ngắt cho N byte**",
                "0 ngắt",
                "**N ngắt** (1 ngắt / byte)",
                "**1 ngắt duy nhất** (khi xong cả khối)"
              ],
              [
                "**Phù hợp với**",
                "Hệ nhúng đơn giản, tốc độ thấp",
                "Thiết bị tốc độ trung bình/thấp",
                "Thiết bị tốc độ cao (đĩa cứng, card mạng)"
              ]
            ]
          }
        ]
      },
      {
        "section": "5.2 Nguyên lý phần mềm Vào/Ra",
        "title": "6 Mục tiêu thiết kế Phần mềm Vào/Ra",
        "summary": "Phần mềm I/O trong HĐH được thiết kế xoay quanh 6 mục tiêu cốt lõi (MOS Section 5.2):",
        "points": [
          "**1. Độc lập thiết bị (Device Independence)**: Chương trình người dùng có thể đọc/ghi dữ liệu trên bất kỳ thiết bị nào (đĩa mềm, ổ cứng, CD-ROM, USB) mà không cần sửa mã nguồn hay biết chi tiết phần cứng.",
          "**2. Đặt tên đồng nhất (Uniform Naming)**: Tên của file hoặc thiết bị là một chuỗi hoặc số nguyên đơn giản (VD trong UNIX mọi thiết bị đều là file trong `/dev`), hoàn toàn không phụ thuộc vị trí vật lý.",
          "**3. Xử lý lỗi (Error Handling)**: Lỗi phần cứng phải được xử lý **càng gần phần cứng càng tốt** (controller tự sửa bằng ECC → nếu không được thì driver thử đọc lại → chỉ khi bất khả kháng mới báo lên lớp trên).",
          "**4. Truyền đồng bộ (Blocking) vs Không đồng bộ (Interrupt-driven)**: Phần cứng I/O bản chất là bất đồng bộ (dùng ngắt), nhưng phần mềm HĐH bọc lại thành lời gọi đồng bộ (tiến trình gọi `read()` sẽ bị block cho đến khi có đủ dữ liệu) giúp lập trình viên dễ viết code hơn.",
          "**5. Định bộ đệm (Buffering)**: Dữ liệu đến từ mạng/thiết bị được lưu tạm vào bộ đệm để điều hòa chênh lệch tốc độ giữa thiết bị và CPU, tránh mất dữ liệu.",
          "**6. Thiết bị dùng chung (Sharable) vs Dùng riêng (Dedicated)**: Ổ đĩa có thể chia sẻ cho nhiều tiến trình cùng lúc; băng từ hay máy in chỉ 1 tiến trình dùng trọn vẹn tại 1 thời điểm (phải cấp phát/giải phóng hoặc dùng Spooling)."
        ]
      },
      {
        "section": "5.3 Các lớp phần mềm Vào/Ra",
        "title": "4 Lớp phần mềm Vào/Ra (Từ phần cứng lên User Space)",
        "summary": "Hệ thống phần mềm I/O được phân tầng thành 4 lớp rõ rệt từ dưới lên trên (MOS Fig 5-11):",
        "points": [
          "**Lớp 1 (thấp nhất) — Interrupt Handlers (Trình xử lý ngắt)**: Ẩn sâu sát phần cứng nhất; đánh thức driver đang bị chặn khi I/O hoàn tất. **9 bước phần mềm sau khi có ngắt**: (1) Lưu các thanh ghi phần cứng chưa tự lưu → (2) Thiết lập ngữ cảnh ISR → (3) Thiết lập stack cho ISR → (4) Gửi **ACK** cho interrupt controller & bật lại ngắt → (5) Chép thanh ghi từ chỗ lưu tạm vào bảng tiến trình → (6) Chạy thủ tục phục vụ ngắt → (7) Chọn tiến trình kế tiếp & thiết lập ngữ cảnh MMU → (8) Nạp thanh ghi tiến trình mới → (9) Bắt đầu chạy tiến trình mới.",
          "**Lớp 2 — Device Drivers (Trình điều khiển thiết bị)**: Mã nguồn đặc thù cho từng loại thiết bị (thường do hãng phần cứng viết, chạy trong kernel). Nhận yêu cầu chuẩn từ lớp trên, kiểm tra tham số, dịch thành lệnh ghi vào thanh ghi thiết bị qua bus, chờ ngắt và trả kết quả.",
          "**Lớp 3 — Device-Independent I/O Software (Phần mềm I/O độc lập thiết bị)**: Thực hiện 5 chức năng chung cho mọi thiết bị: **(a)** Cung cấp giao diện chuẩn thống nhất với các driver; **(b)** **Định bộ đệm (Buffering)** — tiến hóa từ *Unbuffered* (mất dữ liệu, ngắt liên tục) → *User-space buffer* (nguy hiểm nếu trang bị swap ra đĩa) → *Kernel buffer + copy* → **Double buffering trong kernel** (2 bộ đệm luân phiên: 1 cái nhận dữ liệu mới trong khi cái kia đang copy lên user space); **(c)** Báo lỗi; **(d)** Cấp phát/giải phóng thiết bị dùng riêng; **(e)** Cung cấp kích thước khối chuẩn.",
          "**Lớp 4 (cao nhất) — User-Space I/O Software**: Gồm các thư viện chuẩn (VD `printf`, `scanf` định dạng chuỗi rồi gọi system call `write`/`read`) và hệ thống **Spooling** (dùng tiến trình nền *daemon* + thư mục *spool* để xếp hàng in ấn trên máy in dùng riêng mà không gây deadlock hay kẹt tiến trình)."
        ],
        "tables": [
          {
            "caption": "Kiến trúc 4 lớp phần mềm Vào/Ra (từ trên xuống dưới)",
            "headers": [
              "Tầng",
              "Tên lớp",
              "Chức năng cốt lõi"
            ],
            "rows": [
              [
                "**Lớp 4 (Trên cùng)**",
                "User-Space I/O Software",
                "Thư viện I/O (`printf`, `read`, `write`) và hệ thống **Spooling** (daemon + thư mục spool)"
              ],
              [
                "**Lớp 3**",
                "Device-Independent I/O Software",
                "Giao diện chuẩn, đặt tên thống nhất, bảo vệ, **Buffering (Double buffering)**, báo lỗi, kích thước khối chuẩn"
              ],
              [
                "**Lớp 2**",
                "Device Drivers",
                "Dịch yêu cầu chuẩn thành lệnh ghi thanh ghi phần cứng đặc thù của từng controller"
              ],
              [
                "**Lớp 1 (Dưới cùng)**",
                "Interrupt Handlers",
                "Xử lý ngắt phần cứng (9 bước), lưu/phục hồi thanh ghi và đánh thức driver đang chờ"
              ]
            ]
          }
        ]
      },
      {
        "section": "5.4 Các thiết bị Vào/Ra",
        "title": "Đĩa cứng: Hình học CHS/LBA, Lập lịch đầu từ, RAID 0–5, Màn hình & Đồng hồ",
        "summary": "Kiến thức trọng tâm về các thiết bị I/O thực tế trong slide và bài tập thi cuối kỳ:",
        "points": [
          "**Hình học đĩa cứng & Công thức đổi CHS ↔ LBA**: Dung lượng đĩa `= C × H × S × 512 byte` (C: số Cylinder, H: số Head/mặt đĩa, S: số Sector/track). Đổi địa chỉ vật lý `(c, h, s)` (với c, h tính từ 0; s tính từ 1) sang địa chỉ tuyến tính LBA: **`LBA = (c × H + h) × S + (s − 1)`**. Thời gian truy cập đĩa = **Seek time** (di chuyển đầu từ — lớn nhất) + **Rotational latency** (trung bình ½ vòng quay) + **Transfer time**. Kỹ thuật **Cylinder Skew** và **Interleaving** giúp giảm thời gian chờ quay đĩa khi đọc liên tiếp.",
          "**Các thuật toán Lập lịch đầu từ (Disk Scheduling)**: **FCFS** (đến trước phục vụ trước, công bằng nhưng đầu từ di chuyển nhiều); **SSTF (Shortest Seek Time First)** (chọn yêu cầu gần đầu từ nhất — nhanh nhưng có thể gây đói cho track ở xa); **SCAN / Elevator (Thang máy)** (quét từ đầu đến cuối rồi đổi chiều); **C-SCAN** (quét 1 chiều rồi quay về đầu, đồng đều thời gian chờ); **LOOK / C-LOOK** (như SCAN/C-SCAN nhưng chỉ đi tới yêu cầu xa nhất rồi quay đầu, không đi kịch mép đĩa).",
          "**RAID (Redundant Array of Inexpensive Disks — Levels 0–5)**: **RAID 0** (Striping — chia dải tăng tốc, *không có dự phòng*); **RAID 1** (Mirroring — sao gương 100%, chịu hỏng 1 đĩa); **RAID 2** (Striping mức bit + mã sửa lỗi **Hamming ECC**); **RAID 3** (Striping mức byte + 1 đĩa **Parity** riêng); **RAID 4** (Striping mức block + 1 đĩa Parity riêng — dễ nghẽn cổ chai ở đĩa parity); **RAID 5** (Striping mức block + **Parity phân tán đều** trên mọi đĩa — phổ biến và cân bằng nhất).",
          "**Thiết bị hiển thị & Terminal RS-232**: **Memory-mapped display** — driver ghi trực tiếp ký tự/pixel vào **Video RAM**; **RS-232** truyền nối tiếp từng bit một (*serial line*) qua cổng `COM1`, `COM2` (máy tính và terminal hoàn toàn độc lập).",
          "**Đồng hồ (Clocks)**: Phần cứng **đồng hồ khả trình** gồm tinh thể thạch anh, bộ đếm (counter) và thanh ghi giữ (holding register), hoạt động ở 2 chế độ **One-shot** và **Square-wave** (phát ngắt định kỳ — *clock tick*). Phần mềm đồng hồ chịu trách nhiệm: duy trì giờ hệ thống, đo quantum ngăn tiến trình chiếm CPU quá lâu, hạch toán CPU, xử lý lời gọi `alarm()`, và đồng hồ watchdog."
        ],
        "tip": "Điểm rất hay ra thi: Công thức **`LBA = (c × H + h) × S + (s − 1)`** (nhớ Sector `s` đánh số từ **1**, còn Cylinder `c` và Head `h` đánh số từ **0**!) và bài tập tính tổng bước dịch chuyển đầu từ của **FCFS, SSTF, SCAN, C-SCAN, LOOK**.",
        "tables": [
          {
            "caption": "Tổng hợp các mức RAID (Levels 0–5)",
            "headers": [
              "Mức RAID",
              "Kỹ thuật chính",
              "Dự phòng / Chịu lỗi",
              "Điểm nổi bật"
            ],
            "rows": [
              [
                "**RAID 0**",
                "Striping (chia dải khối)",
                "**Không** (hỏng 1 đĩa mất hết)",
                "Tốc độ đọc/ghi cao nhất, dùng 100% dung lượng"
              ],
              [
                "**RAID 1**",
                "Mirroring (sao gương)",
                "Chịu hỏng 1 đĩa trong cặp",
                "An toàn cao, tốn 50% dung lượng lưu trữ"
              ],
              [
                "**RAID 2**",
                "Striping mức bit + mã **Hamming**",
                "Sửa lỗi 1 bit",
                "Ít dùng thực tế (đòi hỏi đồng bộ trục quay)"
              ],
              [
                "**RAID 3**",
                "Striping mức byte + 1 đĩa Parity riêng",
                "Chịu hỏng 1 đĩa",
                "Tốt cho đọc/ghi tuần tự dung lượng lớn"
              ],
              [
                "**RAID 4**",
                "Striping mức block + 1 đĩa Parity riêng",
                "Chịu hỏng 1 đĩa",
                "Dễ nghẽn cổ chai khi ghi vào đĩa Parity duy nhất"
              ],
              [
                "**RAID 5**",
                "Striping mức block + **Parity phân tán**",
                "Chịu hỏng 1 đĩa",
                "Cân bằng nhất, loại bỏ nút cổ chai đĩa Parity"
              ]
            ]
          },
          {
            "caption": "So sánh nhanh các thuật toán Lập lịch đầu từ (Disk Scheduling)",
            "headers": [
              "Thuật toán",
              "Cách chọn yêu cầu tiếp theo",
              "Ưu điểm / Nhược điểm"
            ],
            "rows": [
              [
                "**FCFS**",
                "Đúng thứ tự đến trong hàng đợi",
                "Công bằng, không đói; quãng đường di chuyển lớn nếu truy cập ngẫu nhiên"
              ],
              [
                "**SSTF / SSF**",
                "Cylinder gần vị trí đầu từ hiện tại nhất",
                "Quãng đường ngắn hơn FCFS; có thể gây **bỏ đói (starvation)**"
              ],
              [
                "**SCAN (Elevator)**",
                "Quét 1 chiều tới cuối đĩa rồi đảo chiều",
                "Hiệu quả khi tải nặng, không bỏ đói"
              ],
              [
                "**C-SCAN**",
                "Quét 1 chiều tới cuối, quay thẳng về đầu không phục vụ",
                "Thời gian chờ đồng đều hơn giữa mép và giữa đĩa"
              ],
              [
                "**LOOK / C-LOOK**",
                "Như SCAN/C-SCAN nhưng chỉ đi tới yêu cầu xa nhất rồi quay đầu",
                "Tiết kiệm quãng đường thừa ra mép đĩa trống"
              ]
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "section": "6.1 File (Tập tin)",
        "title": "Khái niệm, Cấu trúc, Kiểu File, Phương pháp truy cập & 11 Thao tác",
        "summary": "Hệ thống File là lớp trừu tượng hóa biến ổ đĩa vật lý thành các File và Thư mục, đáp ứng 3 yêu cầu: lưu dữ liệu lớn, tồn tại bền vững sau khi tiến trình kết thúc, và cho phép nhiều tiến trình cùng truy cập.",
        "points": [
          "**3 cấu trúc File**: **(a) Dãy byte không cấu trúc (Byte sequence)** — HĐH không quan tâm nội dung bên trong, linh hoạt tối đa (dùng trong **UNIX, Linux, Windows**); **(b) Dãy bản ghi cố định (Record sequence)**; **(c) Cây bản ghi (Tree)** tìm kiếm theo khóa (dùng trên mainframe xử lý dữ liệu lớn).",
          "**Kiểu File**: **Regular files** gồm file ASCII (văn bản đọc được) và file Binary (như **Executable file** có cấu trúc: *Header chứa **Magic number** nhận dạng loại file*, Text, Data, Relocation bits, Symbol table; và **Archive file** chứa các module thư viện đã biên dịch); **Directories**; **Character special files** (I/O ký tự); **Block special files** (đĩa).",
          "**2 phương pháp truy cập**: **Truy cập tuần tự (Sequential access)** — đọc lần lượt từ đầu đến cuối, không nhảy cóc được (chỉ tua về đầu *rewind*), phù hợp **băng từ**; **Truy cập ngẫu nhiên (Random access)** — đọc bất kỳ byte/record nào bằng lệnh `seek` tới vị trí cần thiết, bắt buộc cho **CSDL và ổ đĩa**.",
          "**Thuộc tính & 11 thao tác File**: Thuộc tính (Protection, Owner, Creator, Flags, Time stamps, Current/Max size...). 11 thao tác: `Create`, `Delete`, `Open`, `Close`, `Read`, `Write`, `Append`, `Seek`, `Get attributes`, `Set attributes`, `Rename`.",
          "**Memory-Mapped Files**: Ánh xạ toàn bộ file vào một đoạn trong không gian địa chỉ ảo của tiến trình → đọc/ghi file nhanh như truy cập mảng trong RAM (dùng chung cơ chế bộ nhớ ảo)."
        ]
      },
      {
        "section": "6.2 Thư mục (Directories)",
        "title": "Cấu trúc Thư mục (1 mức, 2 mức, Cây), Đường dẫn & 8 Thao tác",
        "summary": "Thư mục giúp tổ chức và theo dõi hàng ngàn tập tin một cách khoa học.",
        "points": [
          "**3 mô hình tổ chức thư mục**: **(1) Một mức (Single-level)** — tất cả file nằm chung 1 thư mục gốc, đơn giản nhưng nhiều người dùng sẽ bị **trùng tên file**; **(2) Hai mức (Two-level)** — mỗi user có 1 thư mục riêng, hết trùng tên giữa các user nhưng 1 user vẫn khó phân nhóm nhiều file; **(3) Phân cấp dạng cây (Hierarchical)** — thư mục lồng thư mục tùy ý (chuẩn trên UNIX, Windows, macOS).",
          "**Đường dẫn (Path Names)**: **Đường dẫn tuyệt đối (Absolute path)** đi từ thư mục gốc (bắt đầu bằng `/` trên UNIX hoặc `C:\\` trên Windows, VD `/usr/ast/mbox`); **Đường dẫn tương đối (Relative path)** tính từ **thư mục làm việc hiện hành (working directory)**. Hai ký hiệu đặc biệt trong mọi thư mục UNIX: **`.`** (chính thư mục hiện tại) và **`..`** (thư mục cha).",
          "**8 thao tác thư mục**: `Create`, `Delete` (thường yêu cầu thư mục rỗng), `Opendir`, `Closedir`, `Readdir`, `Rename`, `Link` (tạo liên kết cho phép 1 file xuất hiện ở nhiều thư mục), `Unlink` (xóa entry thư mục — chỉ thực sự xóa file khi liên kết cuối cùng bị gỡ)."
        ]
      },
      {
        "section": "6.3 Thực hiện Hệ thống File",
        "title": "Bố cục đĩa & 3 Phương pháp cấp phát Block (Liên tục, Liên kết/FAT, I-node)",
        "summary": "Trên đĩa, sector 0 là MBR (chứa mã boot + bảng phân vùng 4 entry × 16B). Mỗi phân vùng gồm: Boot block → Superblock → Quản lý vùng trống → I-nodes → Thư mục gốc → Dữ liệu.",
        "points": [
          "**1. Cấp phát liên tục (Contiguous Allocation)**: Mỗi file chiếm một dãy block kề nhau; chỉ cần lưu `(block đầu, số block)`. *Ưu*: cực đơn giản, đọc tuần tự và ngẫu nhiên cực nhanh (chỉ 1 lần seek). *Nhược*: **phân mảnh ngoại** nặng khi xóa/tạo file, không thể tăng kích thước file nếu không biết trước độ dài → lý tưởng cho **CD-ROM / DVD** (ghi 1 lần, kích thước cố định).",
          "**2. Cấp phát liên kết (Linked List Allocation)**: Mỗi block chứa con trỏ trỏ tới block tiếp theo (các block nằm rải rác tùy ý). *Ưu*: không bị phân mảnh ngoại, chỉ cần lưu block đầu. *Nhược*: **truy cập ngẫu nhiên rất chậm** (phải duyệt tuần tự từ đầu), phần dữ liệu trong block không còn là lũy thừa của 2 (vì mất vài byte cho con trỏ).",
          "**Biến thể — Bảng FAT (File Allocation Table) trong RAM**: Rút toàn bộ con trỏ của mọi block đưa vào **bảng FAT giữ trong RAM**. *Ưu*: toàn bộ block chứa dữ liệu (đúng lũy thừa 2), truy cập ngẫu nhiên nhanh hơn nhiều (duyệt chuỗi trên RAM không cần đọc đĩa). *Nhược*: **toàn bộ bảng FAT phải nằm trong RAM** → với đĩa lớn (VD 200GB, block 1KB) bảng FAT tốn hàng trăm MB RAM!",
          "**3. Cấp phát chỉ mục (Indexed Allocation / I-node)**: Mỗi file có một cấu trúc **I-node** lưu thuộc tính và mảng địa chỉ block (gồm các **con trỏ trực tiếp** + **con trỏ gián tiếp cấp 1, 2, 3** cho file lớn). *Ưu*: hỗ trợ truy cập ngẫu nhiên nhanh, không phân mảnh ngoại, **chỉ cần nạp i-node của các file đang mở vào RAM** (tốn RAM tỉ lệ với số file đang mở, không phụ thuộc kích thước đĩa!)."
        ],
        "tip": "So sánh cốt lõi hay ra thi: **FAT** tốn RAM tỉ lệ với **tổng dung lượng ổ đĩa**; **I-node** chỉ tốn RAM tỉ lệ với **số file tối đa mở đồng thời**!",
        "tables": [
          {
            "caption": "So sánh các phương pháp cấp phát không gian đĩa cho File",
            "headers": [
              "Phương pháp",
              "Truy cập ngẫu nhiên",
              "Phân mảnh ngoại",
              "Tốn RAM quản lý",
              "Ứng dụng tiêu biểu"
            ],
            "rows": [
              [
                "**Liên tục (Contiguous)**",
                "Rất nhanh (1 lần seek)",
                "**Có (nặng)**",
                "Rất ít (block đầu + độ dài)",
                "CD-ROM, DVD (ghi 1 lần)"
              ],
              [
                "**Liên kết (Linked list)**",
                "**Rất chậm** (duyệt đĩa)",
                "Không",
                "Rất ít (chỉ block đầu)",
                "Hệ thống đơn giản, đọc tuần tự"
              ],
              [
                "**Bảng FAT trong RAM**",
                "Nhanh (duyệt chuỗi trên RAM)",
                "Không",
                "**Tỉ lệ theo dung lượng đĩa**",
                "MS-DOS, USB (FAT12/16/32)"
              ],
              [
                "**Chỉ mục (I-node)**",
                "Rất nhanh (trỏ trực tiếp/gián tiếp)",
                "Không",
                "**Chỉ tỉ lệ theo số file đang mở**",
                "UNIX, Linux (ext2/3/4)"
              ]
            ]
          }
        ]
      },
      {
        "section": "6.3 Thực hiện Hệ thống File",
        "title": "Cài đặt Thư mục, File chia sẻ (Hard/Soft Link) & Quản lý Không gian trống",
        "summary": "Cách lưu tên file dài, chia sẻ file giữa nhiều thư mục và quản lý các block trống trên đĩa:",
        "points": [
          "**Lưu thuộc tính trong Thư mục**: 2 cách — (a) Lưu trực tiếp thuộc tính & địa chỉ đĩa trong entry thư mục kích thước cố định (**MS-DOS/Windows**); (b) Entry thư mục chỉ chứa `(tên file, số i-node)`, còn thuộc tính nằm trong i-node (**UNIX**).",
          "**Xử lý tên file dài**: **(a) In-line** — lưu tên độ dài biến đổi ngay trong entry (khi xóa dễ gây lỗ hổng phân mảnh ngay trong trang thư mục); **(b) In a heap** — entry cố định chứa con trỏ trỏ tới vùng nhớ heap ở cuối trang thư mục chứa chuỗi tên file.",
          "**File chia sẻ (Shared Files)**: **(1) Hard Link** — 2 entry thư mục cùng trỏ tới **1 i-node duy nhất**, dùng **bộ đếm liên kết (`link count`)** trong i-node. Khi chủ sở hữu xóa file, chỉ giảm `link count` đi 1 (không xóa dữ liệu cho đến khi `link count == 0`). *Nhược*: không thể tạo hard link xuyên phân vùng/ổ đĩa. **(2) Symbolic Link (Soft Link)** — tạo 1 file đặc biệt chỉ chứa **đường dẫn** tới file gốc; có thể liên kết xuyên ổ đĩa/mạng, nhưng tốn thêm lần tra cứu và sẽ thành **liên kết gãy (dangling link)** nếu file gốc bị xóa.",
          "**Lựa chọn Kích thước Block (Block Size)**: **Block lớn** → tốc độ truyền đĩa cao hơn (ít lần seek) nhưng **lãng phí không gian đĩa** (phân mảnh nội lớn, VD file 2KB chiếm block 4KB lãng phí 50%); **Block nhỏ** → tiết kiệm đĩa nhưng tốc độ chậm và tốn nhiều con trỏ metadata.",
          "**Theo dõi Block trống**: **(a) Danh sách liên kết các block trống** (mỗi block trống lưu địa chỉ của hàng trăm block trống khác); **(b) Bản đồ bit (Bitmap)** — dùng 1 bit cho mỗi block trên đĩa (nhỏ gọn, chỉ chiếm vài MB cho đĩa hàng chục GB, dễ tìm nhiều block trống liên tiếp). *(Công thức kích thước Bitmap = Tổng số block / 8 byte)*."
        ],
        "tables": [
          {
            "caption": "So sánh Hard Link vs Symbolic (Soft) Link",
            "headers": [
              "Tiêu chí",
              "Hard Link",
              "Symbolic Link (Soft Link)"
            ],
            "rows": [
              [
                "**Bản chất**",
                "Nhiều entry thư mục cùng trỏ **1 i-node chung**",
                "File đặc biệt chứa **đường dẫn** tới file gốc"
              ],
              [
                "**Khi xóa file gốc**",
                "File vẫn tồn tại chừng nào `link count > 0`",
                "Trở thành **liên kết gãy (dangling link)**"
              ],
              [
                "**Liên kết xuyên phân vùng / ổ đĩa**",
                "**Không** (i-node chỉ có nghĩa trong 1 phân vùng)",
                "**Có** (trỏ tới bất kỳ đường dẫn/mạng nào)"
              ],
              [
                "**Tốc độ tra cứu**",
                "Nhanh (1 bước tới i-node)",
                "Chậm hơn (phải phân giải thêm đường dẫn)"
              ]
            ]
          }
        ]
      },
      {
        "section": "6.4 Ví dụ Hệ thống File",
        "title": "CD-ROM (ISO 9660), MS-DOS (FAT), Windows 98 (VFAT/LFN) & UNIX V7",
        "summary": "4 hệ thống file kinh điển được phân tích chi tiết trong slide và sách Modern Operating Systems:",
        "points": [
          "**1. CD-ROM (ISO 9660)**: Đĩa quang ghi dữ liệu trên 1 rãnh **xoắn ốc liên tục** duy nhất, dùng **cấp phát liên tục** (vì file không bao giờ sửa/xóa). Entry thư mục ISO 9660 có độ dài biến đổi; chuẩn Level 1 giới hạn tên `8.3` in hoa; mở rộng **Rock Ridge** (hỗ trợ thuộc tính UNIX) và **Joliet** (hỗ trợ tên dài Unicode Windows).",
          "**2. MS-DOS (FAT12 / FAT16 / FAT32)**: Entry thư mục cố định **32 byte**: `Tên file (8B) | Phần mở rộng (3B) | Thuộc tính (1B: Read-only, Hidden, System, Volume, Dir, Archive) | Dự trữ (10B) | Giờ (2B) | Ngày (2B) | Cluster đầu (2B) | Kích thước file (4B)`. Số lượng cluster tối đa quyết định dung lượng phân vùng tối đa theo kích thước block (VD: FAT12 ~4K cluster, FAT16 ~64K cluster, FAT32 dùng 28 bit địa chỉ cluster → hỗ trợ phân vùng tới 2TB).",
          "**3. Windows 98 (VFAT — Tên file dài LFN)**: Tương thích ngược với MS-DOS bằng cách lưu thêm các **entry phụ 32B** ngay trước entry tên ngắn `8.3`. Mỗi entry LFN đánh dấu thuộc tính **`0x0F`** (để MS-DOS cũ bỏ qua), chứa tối đa **13 ký tự Unicode UTF-16**, và có trường **Checksum** đối chiếu với tên ngắn 8.3.",
          "**4. UNIX V7**: Entry thư mục siêu gọn **16 byte** (`2 byte số i-node + 14 byte tên file`). I-node chứa thuộc tính + **10 con trỏ trực tiếp** + **1 gián tiếp đơn** + **1 gián tiếp kép** + **1 gián tiếp bậc 3**. **Quy trình tra cứu `/usr/ast/mbox`**: (1) Đọc Root i-node (i-node #2) → tìm block thư mục `/` → thấy `usr` có i-node #6 → (2) Đọc i-node #6 → tìm block thư mục `/usr` → thấy `ast` có i-node #26 → (3) Đọc i-node #26 → tìm block thư mục `/usr/ast` → thấy `mbox` có i-node #60 → (4) Đọc i-node #60 lấy dữ liệu file `mbox`."
        ],
        "tip": "Mẹo giải mã entry Root 32B của FAT trong đề thi: Nhớ thứ tự **Little-Endian** (byte thấp đứng trước, byte cao đứng sau) khi đọc `First Cluster (offset 26–27)` và `File Size (offset 28–31)`!",
        "tables": [
          {
            "caption": "Cấu trúc một Entry Thư mục gốc MS-DOS (32 byte — lưu Little-Endian)",
            "headers": [
              "Offset (Hex)",
              "Kích thước",
              "Trường thông tin",
              "Ý nghĩa & Cách đọc nhanh"
            ],
            "rows": [
              [
                "`0x00–0x07`",
                "8 byte",
                "Filename",
                "Tên file 8 ký tự ASCII (đệm khoảng trắng `0x20`)"
              ],
              [
                "`0x08–0x0A`",
                "3 byte",
                "Extension",
                "Phần mở rộng 3 ký tự (chuẩn `8.3`)"
              ],
              [
                "`0x0B`",
                "1 byte",
                "Attributes",
                "Bit cờ: Read-only, Hidden, System, Volume, Dir, Archive (`0x0F` = LFN)"
              ],
              [
                "`0x0C–0x15`",
                "10 byte",
                "Reserved",
                "Dự trữ (FAT32 dùng `0x14–0x15` lưu 2 byte cao của First Cluster)"
              ],
              [
                "`0x16–0x17`",
                "2 byte",
                "Time",
                "Giờ sửa đổi: `5 bit Giờ | 6 bit Phút | 5 bit Giây/2`"
              ],
              [
                "`0x18–0x19`",
                "2 byte",
                "Date",
                "Ngày sửa đổi: `7 bit (Năm−1980) | 4 bit Tháng | 5 bit Ngày`"
              ],
              [
                "`0x1A–0x1B`",
                "2 byte",
                "First Cluster",
                "Số hiệu cluster đầu tiên của file (Little-Endian)"
              ],
              [
                "`0x1C–0x1F`",
                "4 byte",
                "File Size",
                "Kích thước file theo byte (32-bit không dấu → tối đa 4 GB − 1B)"
              ]
            ]
          },
          {
            "caption": "So sánh 4 Hệ thống File kinh điển",
            "headers": [
              "Hệ thống File",
              "Cấp phát",
              "Entry thư mục",
              "Điểm nổi bật"
            ],
            "rows": [
              [
                "**CD-ROM (ISO 9660)**",
                "Liên tục (rãnh xoắn ốc)",
                "Độ dài biến đổi",
                "Chỉ đọc, mở rộng **Rock Ridge** (UNIX) & **Joliet** (Unicode)"
              ],
              [
                "**MS-DOS (FAT12/16/32)**",
                "Liên kết qua bảng FAT",
                "Cố định **32 byte**",
                "Tên `8.3`, cluster đầu tiên là cluster 2, bảng FAT trong RAM"
              ],
              [
                "**Windows 98 (VFAT)**",
                "FAT16 / FAT32",
                "32B + các entry phụ LFN",
                "Tên dài Unicode UTF-16 (13 ký tự/entry, thuộc tính `0x0F`, Checksum)"
              ],
              [
                "**UNIX V7**",
                "Chỉ mục (**I-node**)",
                "Cố định **16 byte** (2B i-node + 14B tên)",
                "10 trực tiếp + 1 gián tiếp đơn/kép/bậc 3; Root là i-node #2"
              ]
            ]
          }
        ]
      }
    ]
  },
  "extendedTopics": {
    "os_intro_arch": {
      "title": "Kiến trúc, Phân loại & Nguyên lý Thiết kế Hệ điều hành",
      "points": [
        "**So sánh kiến trúc nhân thực tế**: **Monolithic** (Linux, UNIX cổ điển — chạy toàn bộ trong kernel space, tốc độ cực nhanh, hiện đại hóa nhờ nạp/gỡ *Loadable Kernel Modules `.ko`* lúc đang chạy); **Microkernel** (MINIX 3, QNX trên ô tô — chỉ giữ IPC, bộ nhớ cơ bản và lập lịch trong kernel, driver chạy ở user mode nên 1 driver sập không làm treo máy nhưng tốn chi phí truyền thông điệp); **Hybrid** (Windows NT, macOS XNU).",
        "**Hệ xử lý Song song vs Phân tán vs Thời gian thực**: **Song song (Multiprocessor / SMP)** chia sẻ chung RAM, bus và đồng hồ vật lý; **Phân tán (Distributed)** gồm nhiều máy độc lập nối mạng không chung RAM (phù hợp mô hình Client-Server / Message Passing); **Thời gian thực (RTOS)** ràng buộc *deadline* nghiêm ngặt (*Hard real-time* trong điều khiển công nghiệp/hàng không vs *Soft real-time* đa phương tiện).",
        "**5 Nguyên lý thiết kế HĐH kinh điển (giáo trình BKHN)**: *Nguyên lý Module* (ghép nối qua giao diện vào/ra chuẩn), *Phủ chức năng* (cùng 1 việc có nhiều công cụ thực hiện ở mức khác nhau), *Giá trị chuẩn / Default* (ẩn tham số phức tạp cho người dùng phổ thông), *Bảng tham số điều khiển* (không gắn cứng địa chỉ vật lý, dùng bảng cấu hình như CMOS / `config.sys`), và *Macroprocessor* (hệ thống tự sinh chương trình kênh/kịch bản rồi thực thi)."
      ]
    },
    "syscall_trap_shell": {
      "title": "Chế độ Kép (Dual-Mode), System Call, Lệnh Trap & Hệ vỏ Shell",
      "points": [
        "**Phân biệt rạch ròi 3 khái niệm hay bẫy**: **Interrupt (Ngắt cứng)** phát sinh *bất đồng bộ* từ thiết bị ngoài (timer, bàn phím, ổ đĩa); **Trap / Exception (Ngắt mềm / Ngoại lệ)** phát sinh *đồng bộ* ngay từ lệnh CPU đang chạy — gồm *System Call* (chủ động gọi HĐH), *Fault* (lỗi có thể khôi phục như Page Fault), và *Abort* (lỗi nghiêm trọng).",
        "**Hiệu năng System Call trên x86-64 hiện đại**: Thay vì ngắt mềm `INT 0x80` chậm chạp thời 32-bit, CPU hiện đại có cặp lệnh chuyên dụng `SYSCALL` / `SYSRET` nhảy thẳng vào kernel qua thanh ghi MSR. Đặc biệt, Linux còn ánh xạ vùng nhớ **`vDSO`** để các hàm đọc đồng hồ như `gettimeofday()` chạy hoàn toàn ở User mode mà không tốn chi phí trap!",
        "**Vị trí của Shell & Thư viện chuẩn (libc)**: Lập trình viên C thường gọi hàm bọc trong `glibc` (như `printf()`, `write()`) ở User mode; chính `glibc` mới nạp mã số syscall vào thanh ghi và phát lệnh `trap`. Bản thân **Shell** (`bash`, `zsh`, `PowerShell`) là chương trình hệ thống ở User mode (có thể thay thế tự do), không phải là nhân (kernel) của HĐH."
      ]
    },
    "cpu_hw_interrupts": {
      "title": "Chu kỳ CPU, Thanh ghi, Ngắt Phần cứng & Bố cục Bộ nhớ Tiến trình",
      "points": [
        "**Pipelining vs Superscalar vs Multicore**: **Pipelining** gối đầu các công đoạn *Fetch → Decode → Execute* của các lệnh kế tiếp nhau; **Superscalar** trang bị nhiều khối thực thi (ALU/FPU) song song trong 1 nhân để hoàn tất **nhiều hơn 1 chỉ lệnh trong mỗi chu kỳ xung nhịp**; còn **Multicore** đặt nhiều nhân độc lập trên cùng một đế chip.",
        "**Cơ chế xử lý Ngắt ở mức phần cứng**: CPU chỉ kiểm tra đường tín hiệu ngắt ở **cuối mỗi chu kỳ lệnh** (đảm bảo tính nguyên tử của từng lệnh máy). Khi nhận ngắt, phần cứng tự động cất `PC` và `PSW` (trạng thái cờ + mode bit), chuyển sang Kernel mode, tra **Bảng vector ngắt** (ở IBM PC Real Mode là IVT kích thước `256 × 4B = 1KB` tại đầu RAM; ở Protected/Long Mode là `IDT`) để nhảy tới trình phục vụ ngắt **ISR**.",
        "**5 vùng nhớ chuẩn trong không gian địa chỉ tiến trình (từ thấp lên cao)**: `Text` (mã máy thực thi, chỉ đọc *read-only*, cố định, chia sẻ được) → `Initialized Data` (biến toàn cục/tĩnh có giá trị khởi tạo) → `BSS` (biến toàn cục/tĩnh chưa khởi tạo, tự điền 0) → `Heap` (cấp phát động `malloc`/`new`, nở lên trên) ↔ `Stack` (biến cục bộ, tham số hàm, địa chỉ trả về, nở xuống dưới theo thanh ghi `SP`)."
      ]
    },
    "bios_mbr_boot": {
      "title": "Quy trình Khởi động Máy tính: Từ BIOS/CMOS/MBR đến UEFI/GPT",
      "points": [
        "**Chuỗi khởi động Legacy BIOS → MBR → OS**: Bật nguồn → CPU thực thi mã **POST** của BIOS trong Flash ROM → đọc cấu hình thứ tự thiết bị khởi động từ **CMOS** (nuôi bằng pin CMOS) → nạp **Sector 0 (MBR, 512 bytes)** vào RAM (địa chỉ `0x7C00`), kiểm tra chữ ký kết thúc `0x55AA` → quét **Partition Table** (`4 phần tử × 16B = 64B` bắt đầu tại offset `1BEh`) tìm phân vùng có cờ Active (`0x80`) → nạp **Boot Sector (VBR)** của phân vùng đó để gọi OS Bootloader (`GRUB`, `Windows Boot Manager`).",
        "**Giới hạn 2TB của MBR & Sự ra đời của UEFI + GPT**: Mỗi phần tử phân vùng MBR chỉ dùng **4 byte (32-bit)** lưu tổng số sector → với sector 512B chỉ quản lý tối đa `2^32 × 512B = 2 TB` và tối đa 4 phân vùng chính. Chuẩn **UEFI + GPT** ngày nay dùng LBA 64-bit (vượt xa hàng tỷ TB), hỗ trợ 128 phân vùng chính, lưu bản sao bảng phân vùng dự phòng ở cuối đĩa và có **Secure Boot** chống bootkit."
      ]
    },
    "process_pcb_state": {
      "title": "Tiến trình, PCB, Mô hình 5–7 Trạng thái & Chi phí Context Switch",
      "points": [
        "**Mở rộng mô hình 3 trạng thái lên 5 & 7 trạng thái**: Ngoài 3 trạng thái cốt lõi (`Running`, `Ready`, `Blocked/Waiting`), HĐH thực tế có thêm `New` (vừa tạo, chờ Long-term scheduler nạp vào RAM) và `Terminated` (đã chạy xong, chờ thu hồi PCB). Khi RAM cạn, Medium-term scheduler swap bớt tiến trình đang `Blocked` ra đĩa tạo thành trạng thái **`Blocked/Ready Suspended`**.",
        "**3 bộ lập lịch phối hợp**: **Long-term (Điều phối tác vụ / Job scheduler)** kiểm soát *bậc đa chương* (nạp từ Job pool vào Ready queue); **Medium-term** thực hiện *Swapping* ra/vào đĩa để giải phóng RAM; **Short-term (CPU scheduler)** chạy mỗi vài mili-giây chọn tiến trình `Ready` tiếp theo, còn **Dispatcher (Bộ phân phối)** thực hiện chuyển ngữ cảnh và trao quyền CPU.",
        "**Chi phí ẩn của Context Switch**: Ngoài thời gian lưu/nạp thanh ghi CPU và `PC`/`SP` vào **PCB** (trong Linux là `struct task_struct`), chi phí đắt đỏ nhất là **ô nhiễm bộ nhớ đệm** (lạnh cache L1/L2, phải flush **TLB** trừ khi CPU hỗ trợ gắn thẻ định danh không gian địa chỉ **ASID / PCID**)."
      ]
    },
    "fork_exit_zombie": {
      "title": "Vòng đời Tiến trình UNIX/Linux: fork(), Copy-on-Write, Zombie & Orphan",
      "points": [
        "**Tối ưu Copy-on-Write (CoW) khi gọi `fork()`**: Trên Linux hiện đại, `fork()` **không** chép toàn bộ RAM của cha sang con ngay lập tức! Cha và con dùng chung các khung trang vật lý nhưng được MMU đánh dấu tạm là *Read-Only*; chỉ khi một bên thực hiện lệnh `write`, lỗi bảo vệ trang mới kích hoạt kernel nhân bản riêng trang đó (nhờ vậy cặp `fork() + exec()` chạy gần như tức thì).",
        "**Giá trị trả về của `fork()` & Công thức đếm**: `fork()` trả về `0` ở tiến trình con, trả về `PID của con (> 0)` ở tiến trình cha (và `-1` nếu lỗi). Gọi `n` lệnh `fork()` nối tiếp không điều kiện tạo tổng cộng **`2^n` tiến trình** (tức sinh thêm **`2^n - 1` tiến trình con mới**).",
        "**Phân biệt Tiến trình Zombie vs Orphan**: **Zombie (ác ma)** là tiến trình con đã gọi `exit()` (đã trả hết RAM/file) nhưng tiến trình cha **chưa gọi `wait()`** để đọc mã thoát, nên mục PCB & PID vẫn nằm lại bảng tiến trình (`<defunct>`). Ngược lại, **Orphan (mồ côi)** là cha kết thúc trước khi con xong — tiến trình số 1 (`init` / `systemd`) sẽ tự động nhận nuôi và gọi `wait()` thu dọn."
      ]
    },
    "threads_models": {
      "title": "Kiến trúc Đa luồng: User-level vs Kernel-level & Mô hình Ánh xạ",
      "points": [
        "** ranh giới Chia sẻ vs Riêng tư trong Đa luồng**: Các luồng cùng tiến trình **dùng chung** `Code (Text)`, `Data/BSS`, `Heap`, bảng `File đang mở` và tín hiệu chung; nhưng mỗi luồng **bắt buộc có riêng** `Stack` (chứa biến cục bộ của hàm luồng đó), `Program Counter (PC)`, `tập thanh ghi` và khối quản lý luồng `TCB`. Vì dùng chung không gian địa chỉ, chuyển ngữ cảnh giữa 2 luồng cùng tiến trình **không cần đổi bảng trang / flush TLB** nên nhanh hơn nhiều so với giữa 2 tiến trình.",
        "**3 mô hình ánh xạ Luồng**: **Many-to-One** (nhiều User threads ánh xạ vào 1 Kernel thread — tạo/chuyển cực nhanh ở user space nhưng 1 luồng gọi blocking I/O làm treo cả tiến trình, không chạy song song đa nhân); **One-to-One** (mỗi User thread ứng với 1 Kernel thread — Linux `pthread` dùng `clone()`, Windows — tận dụng tối đa đa nhân); **Many-to-Many (M:N)** (như *Goroutines* của ngôn ngữ Go hay Erlang: hàng trăm nghìn luồng nhẹ user-space chạy linh hoạt trên `N` luồng hệ điều hành!)."
      ]
    },
    "cpu_scheduling": {
      "title": "Chuyên sâu Lập lịch CPU: Ước lượng Burst, Quantum & Bộ lập lịch Hiện đại",
      "points": [
        "**Hiệu ứng đoàn tàu (Convoy Effect) & Đói CPU (Starvation)**: Ở **FCFS**, một tiến trình nặng tính toán (CPU-bound) đứng đầu hàng làm hàng loạt tiến trình tương tác ngắn (I/O-bound) kẹt phía sau, kéo tụt hiệu suất thiết bị. Ngược lại, **SJF / SRTF / Priority** tối ưu thời gian chờ nhưng dễ bỏ đói tiến trình dài/ưu tiên thấp — khắc phục bằng kỹ thuật **Aging (Hóa già: tăng dần độ ưu tiên theo thời gian chờ)**.",
        "**Làm sao HĐH biết trước CPU Burst cho SJF & Chọn Quantum `q` cho RR?**: HĐH không biết trước tương lai mà dự đoán CPU burst kế tiếp bằng **trung bình mũ** từ lịch sử: `τ_(n+1) = α·t_n + (1 − α)·τ_n`. Với **Round Robin**, quy tắc thực nghiệm là chọn `q` (thường `10–100ms`) sao cho **~80% các đợt CPU burst ngắn hơn `q`** để vừa phản hồi nhanh vừa giữ chi phí context switch dưới 1%.",
        "**Thực tế trên Linux & Windows**: HĐH thực tế dùng **MLFQ (Multilevel Feedback Queue)** tự động hạ mức ưu tiên tiến trình ngốn CPU và ưu tiên tiến trình I/O tương tác; trên Linux hiện đại là **CFS (Completely Fair Scheduler)** / **EEVDF** dùng cây Đỏ-Đen theo dõi thời gian chạy ảo `vruntime` để chia CPU công bằng tới từng micro-giây."
      ]
    },
    "sync_busy_waiting": {
      "title": "Đồng bộ Tiến trình: Vùng găng, Lệnh Nguyên tử Phần cứng & Đảo ngược Ưu tiên",
      "points": [
        "**4 tiêu chuẩn bắt buộc của lời giải Miền găng (Critical Section)**: (1) *Loại trừ tương hỗ* (không quá 1 tiến trình ở trong CS); (2) *Tiến triển / Progress* (tiến trình ngoài vùng găng không được cản trở tiến trình khác vào CS — giải pháp *Luân phiên cứng dùng biến `turn`* vi phạm điều kiện này!); (3) *Chờ đợi hữu hạn / Bounded waiting* (chống đói); (4) *Không giả thiết tốc độ CPU*.",
        "**Tại sao cần lệnh nguyên tử phần cứng (`TSL`, `XCHG`, `CMPXCHG`)?**: Giải pháp phần mềm thuần túy (như Peterson) có thể chạy sai trên CPU hiện đại do *Out-of-order execution* và bộ đệm ghi (*Store buffer*) nếu thiếu *Memory Barrier*. Các lệnh phần cứng như `TSL` / `LOCK CMPXCHG` khóa dòng cache/bus để đọc-sửa-ghi trong **1 thao tác nguyên tử không thể bị xen giữa**.",
        "**Bẫy kinh điển của Busy Waiting — Priority Inversion (Đảo ngược ưu tiên)**: Khi tiến trình ưu tiên thấp `L` đang giữ khóa spinlock mà bị tiến trình ưu tiên cao `H` chiếm CPU và quay vòng chờ tích cực (`while(lock)`), `L` không bao giờ có CPU để nhả khóa → cả `H` và `L` treo cứng! (Sự cố nổi tiếng của tàu *Mars Pathfinder* năm 1997, được khắc phục bằng giao thức **Kế thừa độ ưu tiên — Priority Inheritance**)."
      ]
    },
    "semaphore_ipc": {
      "title": "Semaphore, Mutex, Monitor & Các cơ chế Giao tiếp Liên tiến trình (IPC)",
      "points": [
        "**Phân biệt Mutex vs Binary Semaphore**: **Mutex** có khái niệm *chủ sở hữu (ownership)* — chỉ đúng tiến trình/luồng đã `lock` mới có quyền `unlock` (chuyên dùng bảo vệ vùng găng). Còn **Semaphore** dùng cặp thao tác nguyên tử `P()/down()/wait()` và `V()/up()/signal()` không gắn chủ sở hữu — luồng A có thể `wait()` và luồng B gọi `signal()` để **đồng bộ thứ tự sự kiện** (VD: Producer-Consumer).",
        "**Thực tế Linux Futex (Fast Userspace Mutex)**: Thay vì lần nào khóa cũng gọi system call tốn kém, `futex` kiểm tra biến nguyên tử ngay ở User space (chỉ mất vài nano-giây nếu không có tranh chấp); chỉ khi xảy ra đụng độ thực sự mới gọi xuống kernel để `sleep` / `wakeup`!",
        "**So sánh tốc độ & Phạm vi các cơ chế IPC**: **Shared Memory (Vùng nhớ chia sẻ)** là **nhanh nhất** vì sau khi ánh xạ vào không gian địa chỉ, các tiến trình đọc/ghi thẳng tốc độ RAM mà không cần chép dữ liệu qua nhân (nhưng tự phải đồng bộ bằng Semaphore/Mutex); **Pipe** truyền dòng byte một chiều trên cùng máy; **Message Passing / Socket / RPC** chậm hơn do đóng gói và copy qua kernel/mạng nhưng hoạt động tốt trên **hệ thống phân tán**."
      ]
    },
    "deadlock_core": {
      "title": "Bản chất Bế tắc (Deadlock), Đồ thị Cấp phát RAG & Phân biệt Livelock / Starvation",
      "points": [
        "**Quy tắc chu trình trên Đồ thị Cấp phát Tài nguyên (RAG)**: Tiến trình vẽ bằng **hình tròn**, loại tài nguyên vẽ bằng **hình vuông** (các chấm bên trong là số thực thể). Mũi tên `P → R` là *đang yêu cầu*, `R → P` là *đã cấp phát*. Lưu ý bẫy đề thi: Nếu mỗi tài nguyên chỉ có **1 thực thể**, *có chu trình ⇔ chắc chắn Deadlock*; nếu tài nguyên có **nhiều thực thể**, *có chu trình chỉ là điều kiện cần* (chưa chắc đã Deadlock!).",
        "**Phân biệt Deadlock vs Livelock vs Starvation**: **Deadlock** là tất cả tiến trình trong chu trình đều bị chặn (`Blocked`) chờ nhau vĩnh viễn; **Livelock** là các tiến trình vẫn chạy (`Running`), liên tục thay đổi trạng thái để \"nhường\" nhau nhưng không ai đi tiếp được; **Starvation (Đói)** là tiến trình ở trạng thái sẵn sàng/chờ nhưng liên tục bị các tiến trình độ ưu tiên cao hơn qua mặt.",
        "**Công thức tính nhanh số tài nguyên an toàn tuyệt đối**: Nếu có `N` tiến trình cùng dùng một loại tài nguyên mà mỗi tiến trình cần tối đa `K` đơn vị, thì chỉ cần tổng số đơn vị tài nguyên đạt **`R ≥ N × (K − 1) + 1`** (theo nguyên lý Dirichlet) thì hệ thống **chắc chắn không bao giờ xảy ra Deadlock**!"
      ]
    },
    "deadlock_handling": {
      "title": "4 Chiến lược Chống Bế tắc & Cách Linux / Windows Xử lý Thực tế",
      "points": [
        "**So sánh ngữ cảnh áp dụng 4 chiến lược**: (1) **Ostrich (Đà điểu — Bỏ qua)** khi xác suất cực hiếm và chi phí phòng tránh quá đắt; (2) **Phòng ngừa (Prevention)** phá cứng ít nhất 1 trong 4 điều kiện Coffman (áp dụng khi hệ thống dễ bế tắc); (3) **Dự báo & Tránh (Avoidance — Thuật toán Banker)** kiểm tra *Safe State* trước mỗi lần cấp (dùng khi xác suất nhỏ nhưng hậu quả/tổn thất lớn, phải biết trước nhu cầu tối đa `Max`); (4) **Phát hiện & Khắc phục** (cho phép xảy ra rồi quét đồ thị tìm chu trình để thu hồi/kill tiến trình).",
        "**4 cách phá điều kiện Coffman trong Phòng ngừa**: Phá *Mutual Exclusion* bằng **SPOOLing** (ảo hóa máy in thành hàng đợi file); phá *Hold & Wait* bằng cách bắt xin **toàn bộ tài nguyên một lần** hoặc trả hết lớp cũ trước khi xin lớp mới; phá *No Preemption* (áp dụng được cho CPU/RAM có thể lưu trạng thái, khó áp dụng cho máy in/ổ ghi); phá *Circular Wait* bằng **đánh số thứ tự toàn cục cho mọi tài nguyên** và bắt buộc mọi tiến trình xin theo chiều tăng dần!",
        "**Thực tế trong nhân Linux / Windows**: Không HĐH đa năng nào chạy Banker cho mọi tài nguyên vì không thể biết trước `Max` của ứng dụng. Thay vào đó, nhân dùng **Lock Ordering** nghiêm ngặt (Linux có công cụ `lockdep` tự động phát hiện vi phạm thứ tự khóa ngay lúc chạy) còn ứng dụng user-space áp dụng chiến lược Đà điểu."
      ]
    },
    "memory_allocation_fit": {
      "title": "Quản lý Bộ nhớ Liên tục, Phân mảnh & Cấp phát Thực tế (Buddy / Slab)",
      "points": [
        "**Thời điểm gắn địa chỉ (Address Binding) & Tái định vị động**: Nếu gắn địa chỉ lúc *biên dịch (compile time)* hoặc *nạp (load time)*, tiến trình không thể di chuyển trong RAM. Phải nhờ phần cứng **cặp thanh ghi `Base` (tái định vị) và `Limit` (giới hạn bảo vệ)** gắn địa chỉ lúc *thực thi (execution time)*: mọi địa chỉ logic đều được cộng `Base` và kiểm tra `< Limit`, cho phép HĐH **nén bộ nhớ (Compaction)** dồn các mảnh trống rời rạc thành vùng lớn.",
        "**So sánh sâu First / Best / Worst Fit**: **First Fit** thực tế thường **nhanh nhất và hiệu quả hàng đầu**; **Best Fit** tưởng tiết kiệm nhất nhưng lại quét chậm và đẻ ra vô số *mảnh vụn cực nhỏ không ai dùng được*; **Worst Fit** cắt vào vùng lớn nhất nhưng làm mất nhanh các vùng nhớ lớn. Theo *Quy tắc 50% của Knuth*, với First Fit cứ có `N` khối đã cấp thì trung bình mất thêm `0.5 N` khối cho phân mảnh ngoài (tức lãng phí ~1/3 RAM!).",
        "**Thực tế nhân Linux dùng gì?**: Nhân Linux kết hợp **Buddy System** (chia bộ nhớ theo lũy thừa `2^k` khung trang để chống phân mảnh ngoài và gộp khối trống siêu tốc bằng phép `XOR` địa chỉ) với **SLUB/Slab Allocator** (chia sẵn từng trang thành các ô cố định cho `task_struct`, `inode`... để triệt tiêu phân mảnh nội!)."
      ]
    },
    "paging_multilevel_tlb": {
      "title": "Phân trang Đa cấp, Bảng trang Ngược & Tăng tốc Ánh xạ bằng TLB",
      "points": [
        "**Tại sao bắt buộc phải dùng Bảng trang Đa cấp hoặc Bảng trang Ngược?**: Với địa chỉ ảo 32-bit (trang 4KB → `2^20` trang), bảng trang 1 cấp tốn `4MB` *cho mỗi tiến trình*; còn ở 64-bit (48-bit ảo → `2^36` trang), bảng trang 1 cấp sẽ ngốn **hàng trăm GB RAM**! **Phân trang nhiều cấp** (x86-64 dùng 4 cấp `PML4 → PDPT → PD → PT`, hoặc 5 cấp) giúp không cần cấp phát bảng trang cho những vùng địa chỉ trống; còn **Bảng trang ngược (Inverted Page Table)** chỉ dùng đúng **1 bảng duy nhất cho toàn máy** có số dòng bằng số khung RAM vật lý (tra bằng bảng băm).",
        "**Tác động sống còn của TLB đến số lần truy cập RAM**: Với bảng trang `k` cấp, nếu **không trúng TLB (TLB miss)** CPU phải đọc RAM `k` lần để duyệt bảng trang cộng `1` lần đọc dữ liệu = **`k + 1` lần truy cập bộ nhớ** (ví dụ phân trang 1 cấp là 2 lần; phân đoạn kết hợp phân trang 1 cấp là 3 lần). Khi **TLB hit** (tỷ lệ `α` thường đạt > 98%), địa chỉ khung trang có ngay lập tức nên chỉ mất **1 lần đọc RAM**! Công thức: `EAT = α·(ε + ma) + (1 − α)·(ε + (k + 1)·ma)`."
      ]
    },
    "page_fault_thrashing": {
      "title": "Các Bit Bảng trang (P/A, R, M, Prot), Quy trình Page Fault & Thrashing",
      "points": [
        "**Phân biệt Page Fault vs Protection Fault (Segmentation Fault)**: Khi bit **`Present/Absent = 0`**, trang hợp lệ đang nằm trên đĩa (hoặc chưa cấp khung) → MMU phát trap **Page Fault** để HĐH nạp trang vào RAM rồi chạy lại lệnh vừa lỗi. Nhưng khi `Present = 1` mà CPU cố `write` vào trang có quyền **`R-X` (Read/Execute, như Text segment)** → MMU phát **Protection Fault** (Linux gửi tín hiệu `SIGSEGV` dừng chương trình nếu vi phạm quyền!).",
        "**Major vs Minor Page Fault**: **Minor (Soft) fault** xảy ra khi trang thực chất đã nằm sẵn trong RAM (như trang chia sẻ thư viện `.so`, Page Cache hoặc Copy-on-Write) — chỉ cần nối lại PTE, không đụng tới ổ đĩa. **Major (Hard) fault** phải đọc từ ổ đĩa/swap mất hàng mili-giây (chậm gấp hàng chục nghìn lần RAM, nên trong công thức `EAT = (1 − p)·ma + p·T_fault`, xác suất lỗi trang `p` phải cực nhỏ `< 10^-6` mới không làm chậm máy).",
        "**Hiện tượng Thrashing (Trì trệ toàn cục) & Mô hình Working Set**: Khi tổng số trang đang hoạt động tích cực (**Working Set**) của các tiến trình vượt quá số khung RAM vật lý, các tiến trình liên tục cướp khung trang của nhau gây bão lỗi trang, sử dụng CPU lao dốc về 0%. Cách giải quyết chuẩn là **tạm dừng / swap hẳn một số tiến trình ra đĩa** (giảm bậc đa chương) và đảm bảo mỗi tiến trình còn lại đủ khung trang cho Working Set của nó."
      ]
    },
    "page_replacement": {
      "title": "So sánh Chuyên sâu các Thuật toán Thay thế Trang & Nghịch lý Belady",
      "points": [
        "**Nghịch lý Belady & Thuật toán Ngăn xếp (Stack Algorithms)**: Với **FIFO**, cấp *nhiều khung trang RAM hơn* đôi khi lại gây *nhiều lỗi trang hơn* (ví dụ kinh điển chuỗi `1,2,3,4,1,2,5,1,2,3,4,5` chạy 3 khung bị 9 lỗi nhưng 4 khung bị **10 lỗi**!). Ngược lại, **LRU** và **Optimal** thuộc lớp *Stack Algorithms* (tập trang trong `k` khung luôn là tập con của `k+1` khung tại cùng thời điểm) nên **không bao giờ mắc nghịch lý Belady**.",
        "**Tại sao phần cứng không cài đặt LRU thuần túy mà dùng Clock / Aging?**: LRU chuẩn đòi hỏi cập nhật dấu thời gian hoặc đảo danh sách liên kết ở *mọi lệnh đọc/ghi bộ nhớ* — quá đắt cho phần cứng! Do đó phần cứng chỉ cung cấp 2 bit `R` (Referenced) và `M` (Modified), còn HĐH xấp xỉ LRU bằng **Second Chance / Clock** (kim đồng hồ quét vòng hạ `R: 1 → 0`), **Enhanced Second Chance / NRU** (xét cặp `(R, M)` ưu tiên đuổi `(0,0)` sạch trước `(0,1)` bẩn để khỏi tốn I/O ghi đĩa!), hoặc **Aging** (dịch phải thanh ghi tuổi cộng bit `R` ở đầu).",
        "**Thực tế nhân Linux**: Linux không dùng FIFO hay Clock đơn lẻ mà duy trì **2 danh sách LRU xấp xỉ (`Active List` và `Inactive List`)** để vừa giữ lại các trang nóng vừa chống hiện tượng quét file tuần tự một lần (*scan resistance*) đẩy mất các trang quan trọng khỏi RAM."
      ]
    },
    "segmentation_program_struct": {
      "title": "Cấu trúc Chương trình (Tuyến tính / Overlay / Động / Module) & Phân đoạn x86",
      "points": [
        "**Tiến hóa tổ chức chương trình**: **Tuyến tính** (nạp nguyên khối liên tục → chạy nhanh nhất nhưng tốn RAM, không chia sẻ được module) → **Overlay** (lập trình viên tự chia lớp phủ tĩnh cho máy ít RAM; bộ nhớ cần = tổng module lớn nhất mỗi lớp) → **Cấu trúc động** (chỉ nạp module gốc trước, gọi tới đâu nạp tới đó) → **Phân đoạn (Segmentation)** (ánh xạ theo từng module logic `Code, Data, Stack...` bằng cặp `<s, d>`).",
        "**So sánh trực diện Phân trang (Paging) vs Phân đoạn (Segmentation)**: **Paging** chia khối kích thước bằng nhau hoàn toàn trong suốt với người lập trình, *triệt tiêu phân mảnh ngoài nhưng bị phân mảnh nội*, khó bảo vệ/chia sẻ rạch ròi từng hàm/module; **Segmentation** chia theo cấu trúc logic của chương trình với độ dài biến thiên, *rất dễ chia sẻ & phân quyền `R/W/X` theo module, không phân mảnh nội nhưng bị phân mảnh ngoài*.",
        "**Phân đoạn kết hợp Phân trang & 4 vòng bảo vệ IBM PC / x86**: Kiến trúc Intel x86 Protected Mode có **4 mức đặc quyền Ring 0 (cao nhất — Kernel) → Ring 1, 2 → Ring 3 (thấp nhất — User)**, dùng bảng mô tả đoạn (`GDT/LDT`, mỗi descriptor dài **8 bytes**) đổi địa chỉ logic sang địa chỉ tuyến tính, rồi mới đi qua **Bảng trang** ra địa chỉ vật lý (kết hợp ưu điểm bảo vệ/chia sẻ của phân đoạn với chống phân mảnh ngoài của phân trang!)."
      ]
    },
    "io_software_spool_buffer": {
      "title": "Kiến trúc 4 Lớp Phần mềm Vào/Ra, Phòng đệm (Buffering) & SPOOLing",
      "points": [
        "**Mẹo nhớ ranh giới 4 lớp phần mềm I/O (từ phần cứng lên người dùng)**: (1) **Interrupt Handlers** (đánh thức driver khi I/O xong) → (2) **Device Drivers** (lớp *duy nhất* biết chi tiết thanh ghi điều khiển của từng hãng phần cứng cụ thể) → (3) **Device-Independent I/O Software** (đặt tên thiết bị `/dev/sda`, **kiểm tra quyền truy cập của user**, cấp đệm buffering, định kích thước khối chung, báo lỗi chuẩn) → (4) **User-Space I/O Software** (thư viện `stdio` như `printf`, và daemon **SPOOLing**).",
        "**Phân biệt Buffering vs Caching vs SPOOLing**: **Buffering (Phòng đệm)** là vùng nhớ trung gian điều hòa chênh lệch tốc độ và kích thước gói dữ liệu giữa bên gửi và bên nhận (dùng *Double/Circular Buffer* để CPU tính toán song song với truyền I/O); **Caching** giữ bản sao dữ liệu trên bộ nhớ nhanh hơn để lần đọc sau không phải xuống đĩa; **SPOOLing** (*Simultaneous Peripheral Operations On-Line*) xếp các tác vụ vào hàng đợi file trên đĩa để biến thiết bị độc quyền (như máy in) thành thiết bị chia sẻ ảo cho nhiều tiến trình."
      ]
    },
    "dma_interrupt_polling": {
      "title": "Ba Cơ chế Điều khiển Vào/Ra: Programmed I/O (Polling), Ngắt & DMA",
      "points": [
        "**So sánh sự can thiệp của CPU**: (1) **Programmed I/O (Polling / Quét dò)**: CPU tự hỏi trạng thái thiết bị liên tục và tự chép từng từ dữ liệu → khóa chặt 100% CPU; (2) **Interrupt-driven I/O**: CPU phát lệnh rồi làm việc khác, nhưng mỗi byte/word truyền xong thiết bị lại ngắt CPU để chép vào RAM → vẫn tốn hàng nghìn ngắt cho 1 khối đĩa; (3) **DMA (Direct Memory Access)**: CPU chỉ lập trình địa chỉ RAM, số byte và lệnh đọc/ghi cho chip DMA rồi rảnh tay hoàn toàn — chip DMA tự truyền cả khối lớn thẳng với RAM và **chỉ phát đúng 1 ngắt duy nhất** khi hoàn tất!",
        "**Cycle Stealing & Khi nào Polling lại thắng Interrupt?**: Khi chip DMA và CPU cùng cần bus bộ nhớ, DMA dùng cơ chế **Cycle Stealing (ăn cắp chu kỳ bus)** nhường ưu tiên truyền I/O mà chỉ làm CPU trễ nhẹ vài chu kỳ. Ngược lại, trên phần cứng siêu tốc ngày nay (card mạng `100Gbps`, ổ cứng `NVMe` hàng triệu IOPS), nếu dùng ngắt sẽ bị *bão ngắt (interrupt livelock)* nên Linux dùng chế độ lai **NAPI / io_uring polling**: có gói đầu tiên thì ngắt, sau đó chuyển sang quét dò hàng loạt!"
      ]
    },
    "disk_geometry_ssd": {
      "title": "Hình học Đĩa từ HDD (CHS/LBA, Skew, Format) & Đối chiếu với SSD Hiện đại",
      "points": [
        "**3 thành phần thời gian đọc/ghi 1 khối HDD**: `T_access = T_seek + T_rotational_latency + T_transfer`. Trong đó **Seek time** (di chuyển cần đầu từ tới đúng track/cylinder, ~3–10ms) là **lớn nhất và quyết định các thuật toán lập lịch đĩa**; tiếp đến là **Rotational latency** (độ trễ chờ đĩa quay đúng sector tới dưới đầu đọc, trung bình bằng *nửa vòng quay* `= 0.5 × 60 / RPM`); nhỏ nhất là **Transfer time**. Khi chuyển giữa 2 track kế tiếp cần đặt độ lệch **Cylinder/Track Skew** để đĩa không quay lố qua sector 0 trong lúc đầu từ đang dịch chuyển.",
        "**Format mức thấp vs Phân vùng vs Format mức cao**: **Low-level format** (tại nhà máy) kẻ khung vật lý các sector trên mặt từ, mã ECC và chừa ~20% vùng sector dự phòng (*spare sectors*) thay thế bad sector; **Partitioning** chia đĩa thành các phân vùng logic trong MBR/GPT; **High-level format** (`mkfs`, `format C:`) tạo cấu trúc hệ thống file (Boot block, bảng FAT/Inode, Bitmap, thư mục gốc) lên từng phân vùng.",
        "**Tại sao SSD (NAND Flash) thay đổi hoàn toàn cuộc chơi?**: SSD không có bộ phận cơ học nên **Seek time & Độ trễ quay = 0** (truy cập ngẫu nhiên nhanh gần bằng tuần tự, **không nên chạy chống phân mảnh Defragmentation** vì làm mòn ô nhớ vô ích!). Đổi lại, Flash không cho ghi đè trực tiếp mà phải xóa theo khối lớn (*Erase Block*), cần tầng **FTL (Flash Translation Layer)**, dàn đều độ mòn **Wear Leveling** và lệnh **TRIM**."
      ]
    },
    "disk_scheduling": {
      "title": "So sánh các Thuật toán Lập lịch Đĩa: FCFS, SSTF, SCAN/Elevator, C-SCAN & LOOK",
      "points": [
        "**Phân biệt chính xác SCAN vs LOOK và C-SCAN vs C-LOOK**: **SCAN (Thang máy chuẩn)** cho đầu từ chạy tới tận **cylinder biên vật lý của đĩa** (`0` hoặc `Max − 1`, ví dụ `199`) rồi mới quay đầu; còn **LOOK** thông minh hơn — chỉ đi tới **yêu cầu xa nhất hiện có ở chiều đó** rồi đảo chiều ngay! Tương tự, **C-SCAN** quét một chiều tới biên `Max − 1`, nhảy thẳng về `0` (không phục vụ lúc nhảy về) rồi quét tiếp; còn **C-LOOK** nhảy từ yêu cầu lớn nhất về thẳng yêu cầu nhỏ nhất. *(Mẹo thi: một số đề tiếng Việt gọi chung biến thể dừng ở yêu cầu biên là SCAN/Elevator — hãy nhìn các đáp án xem có đi qua `0`/`199` không để chọn khớp đề!).*",
        "**Khi nào chọn thuật toán nào?**: **FCFS** công bằng nhưng quãng đường zích-zắc rất dài (chỉ tối ưu khi truy cập các khối liên tục hoặc hàng đợi rất thưa); **SSTF** tổng quãng đường ngắn nhưng dễ **bỏ đói (starvation)** các yêu cầu ở rìa xa; **SCAN / C-SCAN** loại bỏ nạn đói và rất hiệu quả khi **tải truy xuất lớn** (trong đó **C-SCAN** cho phương sai thời gian chờ đồng đều hơn SCAN)."
      ]
    },
    "fs_concepts_open": {
      "title": "Tổ chức Hệ thống Tập tin, Magic Number & Cơ chế Mở File (VFS Open-File Table)",
      "points": [
        "**Hai tầng bảng quản lý khi gọi `OPEN` trong HĐH**: Để không phải đọc lại đĩa tìm đường dẫn mỗi lần `read()`/`write()`, lời gọi `open()` duyệt thư mục một lần rồi nạp thuộc tính + vị trí khối đĩa vào RAM qua 2 bảng: (1) **Bảng File mở cục bộ của từng tiến trình** (chứa chỉ số *File Descriptor `fd`* `0, 1, 2...` và quyền mở) trỏ sang → (2) **Bảng File mở toàn hệ thống (System-wide Open-File Table)** lưu con trỏ vị trí đọc/ghi hiện hành (`file offset`) và số tiến trình đang cùng mở file đó.",
        "**Nhận diện kiểu File — Phần mở rộng vs Magic Number**: Windows dựa nhiều vào phần mở rộng (`.exe`, `.bat`), trong khi UNIX/Linux coi phần mở rộng chỉ là tên gợi nhớ và kiểm tra **Magic Number** ở những byte đầu tiên của header file (ví dụ `0x7F 'E' 'L' 'F'` cho file thực thi nhị phân ELF, `#!` `0x23 0x21` *shebang* cho script) để ngăn thực thi nhầm dữ liệu không hợp lệ và chọn đúng trình nạp (loader)."
      ]
    },
    "fs_allocation_methods": {
      "title": "Đối chiếu 4 Kỹ thuật Cấp phát File: Liên tục, Danh sách Liên kết, FAT & I-node / NTFS",
      "points": [
        "**Bảng cân đối Ưu & Nhược điểm cốt lõi**: **Cấp phát liên tục** đọc tuần tự lẫn ngẫu nhiên nhanh số 1 (rất hợp cho CD-ROM/DVD ghi 1 lần) nhưng khó mở rộng kích thước file và bị **phân mảnh ngoài**; **Danh sách liên kết (trên từng block)** xóa sạch phân mảnh ngoài nhưng đọc ngẫu nhiên khối thứ `k` phải duyệt tuần tự từ đầu, tốn vài byte mỗi block làm con trỏ và dễ đứt chuỗi nếu hỏng 1 sector.",
        "**Tại sao I-node (UNIX/ext4) và MFT (NTFS) vượt trội hơn FAT trên ổ đĩa lớn?**: **FAT** gom toàn bộ con trỏ liên kết vào 1 bảng đặt trong RAM nên truy cập ngẫu nhiên nhanh hơn DSLK thường, nhưng kích thước bảng FAT phình to tỷ lệ thuận với **dung lượng toàn ổ đĩa**! Ngược lại, **I-node (Bảng chỉ mục phân cấp)** chỉ cần nạp vào RAM i-node của *những file đang thực sự mở* (gồm 12 con trỏ trực tiếp + con trỏ gián tiếp đơn, kép, ba — hoặc cây **Extents** trên `ext4`).",
        "**Đặc sản của Windows NTFS**: Mọi thứ trên phân vùng NTFS (kể cả chính bảng quản trị và bitmap) đều được lưu như tập tin trong **MFT (Master File Table)** kèm nhật ký giao dịch (**Journaling**) chống hỏng file khi mất điện; với file rất nhỏ, toàn bộ nội dung file nằm gọn ngay trong bản ghi MFT 1KB!"
      ]
    },
    "fat_system_details": {
      "title": "Kiến trúc Sâu Hệ thống FAT12 / FAT16 / FAT32: Vùng Hệ thống, Cờ Trạng thái & Giới hạn",
      "points": [
        "**Sự thay đổi cấu trúc Vùng Hệ Thống từ FAT16 lên FAT32**: Trên đĩa cứng, sau **Master Boot (MBR)** ở đầu đĩa, mỗi phân vùng FAT bắt đầu bằng **Boot Sector (BS)** → **FAT1** → **FAT2** (bản sao dự phòng). Ở **FAT12/FAT16**, ngay sau `FAT2` là vùng thư mục gốc **`ROOT` có kích thước cố định** (nên lưu được giới hạn số file ở thư mục gốc, thông số lưu tại BS; offset kích thước FAT16 là `16h`). Lên **FAT32**, `ROOT` không còn cố định nữa mà được cấp phát động như một chuỗi cluster trong vùng Data (offset kích thước FAT32 ở BS chuyển sang `24h`), nên vùng hệ thống FAT32 chỉ gồm **`MB, BS, FAT1, FAT2`**!",
        "**Ý nghĩa các giá trị đặc biệt trong bảng FAT**: Phần tử `FAT[0]` lưu mã nhận diện loại đĩa (*Media Descriptor*, VD `F8h` cho đĩa cứng), `FAT[1]` lưu cờ trạng thái (ở FAT16 `xyztFF8`: bit cao nhất `x = BitShutdown = 1` nếu tắt máy sạch, bit kế `y = BitDiskError = 1` nếu lần chạy trước không lỗi đọc/ghi đĩa). Từ **`FAT[2]` trở đi** mới ánh xạ 1–1 với các cluster vùng Data! Giá trị `0` = cluster trống; `FF7h / FFF7h / 0FFFFFF7h` = **Bad cluster**; `FF8..FFFh / FFF8..FFFFh / 0FFFFFF8..0FFFFFFFh` = **Kết thúc file (EOC)**.",
        "**Hai giới hạn hay hỏi thi của FAT32**: Trường kích thước file trong phần tử thư mục dài đúng **32-bit (4 byte)** nên **1 file đơn lẻ trên FAT32 không thể vượt quá `4 GB − 1 byte`** (dù ổ đĩa còn trống hàng TB — muốn chép file `.iso` > 4GB phải dùng `exFAT`, `NTFS` hoặc `ext4`!)."
      ]
    },
    "root_hex_decode": {
      "title": "Cẩm nang Giải mã Hex Phần tử Root (32B), Bảng Phân vùng (16B) & Chuỗi FAT12",
      "points": [
        "**Quy tắc sống còn số 1 — Little-Endian trên x86/FAT**: Mọi trường số nhiều byte trong Root entry và Partition Table đều lưu **byte thấp đứng trước, byte cao đứng sau**! Ví dụ thấy 4 byte kích thước cuối dòng là `BD 0A 00 00` thì **phải viết ngược từng cặp byte** thành `0x00000ABD` rồi mới đổi sang thập phân (`2749B`); chỉ riêng **chuỗi ký tự ASCII tên file** (`11 byte đầu`: 8 tên + 3 đuôi) là đọc xuôi bình thường từ trái sang phải (`0x20` là dấu cách, `0xE5` ở byte đầu nghĩa là file đã bị xóa).",
        "**Sơ đồ offset nhanh 32 byte của Phần tử Root**: `[0..7]` Tên chính • `[8..10]` Phần mở rộng • `[11]` Thuộc tính (`01h` Read-only, `02h` Hidden, `04h` System, `08h` Volume label, `10h` Subdirectory, `20h` Archive, `0Fh` tên file dài LFN) • `[14..15]` Giờ tạo • `[16..17]` Ngày tạo • `[18..19]` Ngày truy cập cuối • `[20..21]` 2 byte cao cluster đầu (FAT32) • `[22..23]` Giờ sửa cuối • `[24..25]` Ngày sửa cuối • `[26..27]` 2 byte thấp cluster đầu • `[28..31]` Kích thước file (bytes).",
        "**Mẹo tách bit Giờ/Ngày & Đọc FAT12**: Sau khi đảo Little-Endian 2 byte thành số 16-bit nhị phân: **Giờ = `5-6-5`** (`Giờ [0..23] | Phút [0..59] | Giây/2 [0..29]` → **luôn nhớ nhân 2 số giây**!); **Ngày = `7-4-5`** (`Năm − 1980 | Tháng [1..12] | Ngày [1..31]`). Khi lần bảng **FAT12**, nếu đề đã tách sẵn thành từng cụm 3 chữ số hex (`FF0 FFF 006...`), chỉ việc đánh chỉ số `0, 1, 2...` từ trái qua phải rồi nhảy `i → FAT[i]` cho tới khi gặp `FF8..FFF`."
      ]
    },
    "freespace_bitmap_linux": {
      "title": "Quản lý Khối Trống (Bitmap / DSLK), Đường dẫn Linux, Hard/Soft Link & Phân quyền",
      "points": [
        "**So sánh Bitmap (Vector bit) vs Danh sách Liên kết Quản lý Khối trống**: **Bitmap** dùng đúng `1 bit/khối` nên cực gọn, dễ tìm **cụm `k` khối trống liên tiếp** (chỉ cần tìm chuỗi từ `0` trên thanh ghi CPU), nhược điểm là phải giữ bitmap trong RAM (đĩa `D` bytes, khối `B` bytes → bitmap chiếm `D / (8 × B)` bytes). **Danh sách liên kết khối trống (Grouping)** tận dụng ngay các khối đang trống trên đĩa để chứa danh sách số hiệu khối trống khác nên gần như không tốn RAM, nhưng khó tìm vùng trống liền kề và khi đĩa gần đầy hay trống đều phải đọc/ghi khối chỉ mục.",
        "**Mở rộng Cây Thư mục UNIX/Linux — Hard Link vs Symbolic Link**: Tên file trong UNIX không nằm trong `inode` mà nằm ở **mục thư mục (` tên_file → số_inode `)**! Nhờ đó một `inode` có thể có nhiều tên gọi (**Hard Link** — xóa 1 tên thì dữ liệu vẫn còn nguyên tới khi `link_count = 0`, tạo đồ thị thư mục phi chu trình *DAG*). Còn **Symbolic/Soft Link (`ln -s`)** là một file đặc biệt chỉ lưu chuỗi đường dẫn trỏ sang tên file đích (xuyên qua được ổ đĩa/phân vùng khác, nhưng nếu xóa file gốc thì link bị gãy).",
        "**Bảng mã nhanh Quyền UNIX & Tín hiệu Tiến trình Linux**: Quyền `r=4, w=2, x=1` ghép cho 3 nhóm `User - Group - Others` (VD: `rwxr-xr--` = `754`). Với thư mục, quyền **`x` (execute)** có nghĩa là *được phép `cd` đi xuyên qua thư mục đó*! Với lệnh `kill`, nhớ các tín hiệu chuẩn: `kill -KILL` (`-9`: buộc dừng tức khắc), `kill` mặc định gửi `-TERM` (`-15`: yêu cầu đóng sạch), `kill -TSTP` / `-STOP` (tạm ngưng tiến trình), và `kill -CONT` (cho chạy tiếp)."
      ]
    }
  },
  "examSets": [
    {
      "id": "thick",
      "name": "Đề Thi Cuối Kỳ (Có giải thích chuẩn)",
      "durationMin": 30,
      "badge": "Chuẩn CK",
      "count": 22
    },
    {
      "id": "de_lh_cki1",
      "name": "Đề Cuối Kỳ HK1 (Bộ đầy đủ)",
      "durationMin": 60,
      "badge": "58 câu",
      "count": 58
    },
    {
      "id": "gg_form",
      "name": "Đề Thực hành Google Form",
      "durationMin": 50,
      "badge": "50 câu",
      "count": 50
    },
    {
      "id": "midterm_k22_k23",
      "name": "Đề Tổng hợp K22–K23",
      "durationMin": 50,
      "badge": "Đa dạng",
      "count": 47
    },
    {
      "id": "de_q",
      "name": "Đề Ôn Cuối Kỳ (Bộ Q)",
      "durationMin": 40,
      "badge": "34 câu",
      "count": 34
    },
    {
      "id": "chi_thao",
      "name": "Đề Chị Thảo",
      "durationMin": 25,
      "badge": "21 câu",
      "count": 21
    },
    {
      "id": "de_album",
      "name": "Đề Tổng hợp Ảnh (Album)",
      "durationMin": 20,
      "badge": "Thực chiến",
      "count": 15
    }
  ],
  "questions": [
    {
      "question": "Lớp driver của phần mềm Vào/Ra thực hiện các chức năng:",
      "options": [
        {
          "key": "A",
          "text": "Thiết lập các thanh ghi, kiểm tra trạng thái của thiết bị, kiểm tra kết quả."
        },
        {
          "key": "B",
          "text": "Tất cả đều đúng."
        },
        {
          "key": "C",
          "text": "Thực hiện các lời gọi Vào/Ra."
        },
        {
          "key": "D",
          "text": "Định khối, định bộ đệm, đặt tên, bảo vệ."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Driver làm việc sát phần cứng: nạp/thiết lập thanh ghi điều khiển, kiểm tra trạng thái, xử lý kết quả. “Định khối/đệm/đặt tên/bảo vệ” thuộc lớp độc lập thiết bị; “thực hiện lời gọi I/O” thường là mức user (API/thư viện) hoặc lớp trên gọi xuống driver.",
      "examSets": [
        "thick",
        "gg_form"
      ],
      "sources": [
        "ThiCK.txt",
        "GG_Form (1).txt"
      ],
      "id": "Q0001",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Lớp nào trong 4 lớp của phần mềm Vào/Ra thực hiện “Kiểm tra user có được phép sử dụng thiết bị”?",
      "options": [
        {
          "key": "A",
          "text": "Điều khiển ngắt."
        },
        {
          "key": "B",
          "text": "Driver của thiết bị."
        },
        {
          "key": "C",
          "text": "Phần mềm độc lập với thiết bị."
        },
        {
          "key": "D",
          "text": "Phần mềm ở mức người dùng."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Kiểm tra quyền/ bảo vệ, đặt tên, buffering… thường do lớp “device-independent I/O software” xử lý (độc lập thiết bị). User-level chủ yếu gọi API; driver lo phần cứng; interrupt handler xử lý ngắt.",
      "examSets": [
        "thick",
        "gg_form"
      ],
      "sources": [
        "ThiCK.txt",
        "GG_Form (1).txt"
      ],
      "id": "Q0002",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Giả sử cây thư mục:\n/\n|-- home\n|   |-- userx\n|       |-- Pictures\n|           |-- Dog\n|           |-- Cat\n|       |-- Documents\n|-- var\nNếu hiện tại thư mục là /home/userx/Pictures/Cat, muốn sang Dog thì câu lệnh nào sau đây là SAI?",
      "options": [
        {
          "key": "A",
          "text": "cd /Pictures/Dog"
        },
        {
          "key": "B",
          "text": "cd /home/userx/Pictures/Dog"
        },
        {
          "key": "C",
          "text": "cd ../Dog"
        },
        {
          "key": "D",
          "text": "cd ~/Pictures/Dog"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "“/Pictures/Dog” là đường dẫn tuyệt đối từ root (/). Trong cây đã cho không có /Pictures ở root, Pictures nằm dưới /home/userx nên A sai. B/C/D đều trỏ đúng tới Dog.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0003",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Các lệnh của hệ điều hành Linux được thông dịch bởi ________.",
      "options": [
        {
          "key": "A",
          "text": "command"
        },
        {
          "key": "B",
          "text": "prompt"
        },
        {
          "key": "C",
          "text": "compiler"
        },
        {
          "key": "D",
          "text": "shell"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Shell (như bash, sh, zsh) là bộ thông dịch lệnh (command interpreter) nhận lệnh từ người dùng, phân tích cú pháp và gọi các lời gọi hệ thống (fork/exec) để thực thi chương trình tương ứng.\n📌 **Kiến thức liên quan:** Trong Tanenbaum Ch1, Shell chạy ở user mode (không thuộc nhân kernel) và đóng vai trò giao diện dòng lệnh (CLI) giữa người dùng với HĐH.",
      "examSets": [
        "thick",
        "midterm_k22_k23"
      ],
      "sources": [
        "ThiCK.txt",
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0004",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Trong Linux/UNIX, chương trình giao diện dòng lệnh nhận và thông dịch lệnh người dùng gửi cho kernel thực thi được gọi là gì?",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Giả sử một máy tính có địa chỉ ảo 48 bits và địa chỉ vật lý 32 bits. Nếu kích thước 1 trang là 8KB thì số trang ảo sẽ là ________.",
      "options": [
        {
          "key": "A",
          "text": "2^33"
        },
        {
          "key": "B",
          "text": "2^34"
        },
        {
          "key": "C",
          "text": "2^35"
        },
        {
          "key": "D",
          "text": "2^32"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Không gian địa chỉ ảo = 2^48 byte. Kích thước trang = 8KB = 2^13 byte ⇒ số trang ảo = 2^(48−13) = 2^35.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0005",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi kích thước 1 trang về lũy thừa của 2 (số bit offset = log2(kích thước trang)). Số trang ảo = 2^(số bit địa chỉ ảo − số bit offset).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Process Control Block (PCB) không chứa ________.",
      "options": [
        {
          "key": "A",
          "text": "Data"
        },
        {
          "key": "B",
          "text": "Code"
        },
        {
          "key": "C",
          "text": "Stack"
        },
        {
          "key": "D",
          "text": "Bootstrap program"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "PCB (Process Control Block) là cấu trúc dữ liệu trong nhân HĐH lưu thông tin quản lý của từng tiến trình (PID, trạng thái, thanh ghi, PC, thông tin lập lịch và con trỏ/thông tin quản lý các phân đoạn bộ nhớ Code, Data, Stack...). Ngược lại, **Bootstrap program** là chương trình mồi lưu trong ROM/BIOS/UEFI dùng để khởi động phần cứng và nạp nhân HĐH khi bật máy, hoàn toàn không nằm trong PCB.\n📌 **Kiến thức liên quan:** Một tiến trình trong bộ nhớ gồm không gian địa chỉ (Text/Code, Data, Heap, Stack) và một bản ghi PCB tương ứng trong Process Table của kernel.",
      "examSets": [
        "thick",
        "de_lh_cki1",
        "gg_form",
        "de_album"
      ],
      "sources": [
        "ThiCK.txt",
        "All_DeLH_HDHcki1.txt",
        "GG_Form (1).txt",
        "All_DeAlbum.txt"
      ],
      "id": "Q0006",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "PCB là cấu trúc dữ liệu quản lý tiến trình (PID, trạng thái, thanh ghi, con trỏ file, lập lịch...), không chứa mã khởi động (Bootstrap) hay dữ liệu bên ngoài tiến trình.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Chống phân mảnh (defragmentation) là gì?",
      "options": [
        {
          "key": "A",
          "text": "Sắp xếp lại dữ liệu trong bộ nhớ RAM."
        },
        {
          "key": "B",
          "text": "Tăng tốc độ xử lý."
        },
        {
          "key": "C",
          "text": "Sắp xếp các tập tin trong ổ đĩa lại để chúng chiếm không gian lưu trữ liền kề."
        },
        {
          "key": "D",
          "text": "Sắp xếp lại các tiến trình trong hàng đợi để được xử lý."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Defragmentation gom các mảnh rời rạc của file trên đĩa về gần nhau/liền kề để giảm seek và tăng hiệu năng truy xuất đĩa (đặc biệt HDD).",
      "examSets": [
        "thick",
        "de_lh_cki1"
      ],
      "sources": [
        "ThiCK.txt",
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0007",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Chống phân mảnh đĩa (Defragmentation) sắp xếp lại các mảnh của file nằm rải rác trên ổ đĩa về liền kề nhau (khác với nén RAM).",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Bit Modified (M) được thiết kế trong Bảng trang nhằm:",
      "options": [
        {
          "key": "A",
          "text": "Làm giảm thời gian thay thế trang khi lỗi trang xảy ra."
        },
        {
          "key": "B",
          "text": "Cấp phát động bộ nhớ."
        },
        {
          "key": "C",
          "text": "Đánh dấu trang khi có bất kỳ thao tác tham chiếu đến trang."
        },
        {
          "key": "D",
          "text": "Thực thi thuật toán thay thế trang FIFO."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Bit M (dirty bit) cho biết trang có bị ghi sửa không. Khi thay trang: nếu M=0 thì không cần ghi ra đĩa ⇒ nhanh hơn; nếu M=1 thì phải ghi trang “bẩn” ra đĩa.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0008",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Để thực thi một system call ở chế độ user, thứ tự đúng là:\n(1) System call được xác định và thực hiện\n(2) Ngắt/trap xảy ra để chuyển từ user mode sang kernel mode\n(3) Đưa tham số của system call vào stack (hoặc thanh ghi theo quy ước)\n(4) Sau khi hoàn tất, quay về user mode\n(5) Điều khiển quay lại chương trình sau lời gọi system call",
      "options": [
        {
          "key": "A",
          "text": "3, 2, 1, 4, 5"
        },
        {
          "key": "B",
          "text": "2, 3, 1, 5, 4"
        },
        {
          "key": "C",
          "text": "3, 2, 1, 5, 4"
        },
        {
          "key": "D",
          "text": "1, 2, 3, 4, 5"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi tiến trình user gọi system call, thư viện chuẩn phải đưa tham số vào stack/thanh ghi trước (3), sau đó phát lệnh TRAP để chuyển sang kernel mode (2), kernel tra bảng system call để xác định và thực thi (1), trả CPU về user mode (4), rồi trả điều khiển về lệnh kế tiếp trong chương trình (5).\n📌 **Kiến thức liên quan:** Cơ chế bảo vệ Dual-Mode (User/Kernel) giúp ngăn tiến trình người dùng truy cập trực tiếp phần cứng.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0009",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Phát biểu nào sau đây về BIOS là đúng? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "BIOS không được lưu giữ trong flash ROM/RAM."
        },
        {
          "key": "B",
          "text": "BIOS xác định thiết bị boot bằng cách tham chiếu danh sách thiết bị lưu trong CMOS."
        },
        {
          "key": "C",
          "text": "BIOS chứa các phần mềm I/O mức thấp (đọc bàn phím, ghi màn hình, I/O đĩa…)."
        },
        {
          "key": "D",
          "text": "BIOS không thể được update khi phát hiện lỗi."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "BIOS dùng cấu hình (thường lưu trong CMOS/NVRAM) để chọn thiết bị boot; và cung cấp các dịch vụ I/O mức thấp. BIOS thường lưu trong flash ROM và có thể cập nhật (flash/update) ⇒ A, D sai.",
      "examSets": [
        "thick",
        "de_lh_cki1"
      ],
      "sources": [
        "ThiCK.txt",
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0010",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": true,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Khi chuyển đổi giữa các tiến trình, phần nào sau đây không cần lưu lại?",
      "options": [
        {
          "key": "A",
          "text": "Bộ đếm chương trình (Program counter)."
        },
        {
          "key": "B",
          "text": "Các thanh ghi."
        },
        {
          "key": "C",
          "text": "Tất cả các ý trên."
        },
        {
          "key": "D",
          "text": "Bộ đệm TLB (Translation Lookaside Buffer)."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Khi context switch cần lưu PC và thanh ghi. TLB thường bị flush/invalidated khi đổi không gian địa chỉ (hoặc dùng ASID), không “lưu lại như trạng thái tiến trình” theo kiểu PC/regs.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0011",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Khi chuyển ngữ cảnh (Context Switch) giữa hai tiến trình, HĐH phải lưu trạng thái thanh ghi CPU (PC, SP, PSW...), còn TLB/bộ đệm hay dữ liệu không cần lưu vào PCB.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Khi sử dụng kỹ thuật bộ nhớ ảo, nếu tăng dung lượng RAM cho máy tính thường cải thiện hiệu suất của chương trình vì ________.",
      "options": [
        {
          "key": "A",
          "text": "Ít xảy ra lỗi trang (page fault) hơn."
        },
        {
          "key": "B",
          "text": "Ít xảy ra lỗi phân đoạn (segmentation fault) hơn."
        },
        {
          "key": "C",
          "text": "RAM có dung lượng lớn hơn sẽ cho tốc độ nhanh hơn."
        },
        {
          "key": "D",
          "text": "Bộ nhớ ảo tăng."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "RAM lớn hơn ⇒ chứa được nhiều trang hơn ⇒ giảm page fault ⇒ giảm thời gian chờ I/O swap.",
      "examSets": [
        "thick",
        "gg_form"
      ],
      "sources": [
        "ThiCK.txt",
        "GG_Form (1).txt"
      ],
      "id": "Q0012",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Trong Bash, sử dụng câu lệnh nào sau đây để xoá thư mục tên “Operating System”?",
      "options": [
        {
          "key": "A",
          "text": "rm -r \"Operating System\""
        },
        {
          "key": "B",
          "text": "rm -r Operating System"
        },
        {
          "key": "C",
          "text": "rm Operating System"
        },
        {
          "key": "D",
          "text": "rm -r Operating\\ System"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Trong Bash, tên thư mục có dấu cách bắt buộc phải bọc trong ngoặc kép (`\"Operating System\"`) hoặc escape dấu cách bằng dấu gạch chéo ngược (`Operating\\ System`). Cả A và D đều hợp lệ.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0013",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": true,
      "hint": "Trong Bash: xóa thư mục cần cờ đệ quy `-r` và phải bọc ngoặc kép hoặc escape `\\ ` nếu tên có dấu cách; xem cả file ẩn (`.`) dùng `ls -a` kết hợp `-l`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Phát biểu nào sau đây về thiết bị character là đúng? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Không có bất cứ thao tác tìm kiếm (seek) nào."
        },
        {
          "key": "B",
          "text": "Các thao tác trên thiết bị character là read, write, seek."
        },
        {
          "key": "C",
          "text": "Lưu giữ thông tin theo dãy các ký tự liên tiếp."
        },
        {
          "key": "D",
          "text": "Tất cả đều đúng."
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Character device truyền dữ liệu tuần tự theo dòng ký tự/byte, thường không seek như block device (đĩa). Read/write là chính; “seek” thường gắn với block device.",
      "examSets": [
        "thick",
        "de_lh_cki1"
      ],
      "sources": [
        "ThiCK.txt",
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0014",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Sector 0 của đĩa cứng được gọi là _____. Nó dùng để boot máy tính.",
      "options": [
        {
          "key": "A",
          "text": "Master Boot Record"
        },
        {
          "key": "B",
          "text": "Boot block"
        },
        {
          "key": "C",
          "text": "Free block"
        },
        {
          "key": "D",
          "text": "Super block"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Master Boot Record (MBR) nằm ở Sector 0 (512 byte đầu tiên) của toàn bộ đĩa cứng, chứa mã bootstrap ngắn và bảng phân vùng (partition table) dùng để khởi động máy tính. Khác với Boot block (nằm ở đầu mỗi phân vùng/hệ thống file).\n📌 **Kiến thức liên quan:** Quy trình khởi động chuẩn BIOS → POST → đọc MBR (Sector 0) → tìm phân vùng Active → nạp Boot Sector của HĐH.",
      "examSets": [
        "thick",
        "gg_form",
        "de_album"
      ],
      "sources": [
        "ThiCK.txt",
        "GG_Form (1).txt",
        "All_DeAlbum.txt"
      ],
      "id": "Q0015",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "(Mutual exclusion – biến turn) Với int turn = 1. P0 chờ: while(turn != 0); P1 chờ: while(turn != 1);\nTiến trình nào sẽ vào CS trước?",
      "options": [
        {
          "key": "A",
          "text": "P0 và P1 chờ mãi mãi bên ngoài CS"
        },
        {
          "key": "B",
          "text": "P0"
        },
        {
          "key": "C",
          "text": "Cả P0 và P1 đều vào CS"
        },
        {
          "key": "D",
          "text": "P1"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "turn = 1 ⇒ điều kiện của P1 (turn != 1) sai ⇒ P1 vào CS ngay; P0 phải đợi turn chuyển về 0.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0016",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "ISR (Interrupt Service Routine)… CPU thường thực thi tiến trình dịch vụ ngắt _________.",
      "options": [
        {
          "key": "A",
          "text": "bằng cách kiểm tra thanh ghi ngắt ở cuối chu kỳ tìm nạp"
        },
        {
          "key": "B",
          "text": "bằng cách kiểm tra thanh ghi ngắt tại các khoảng thời gian cố định"
        },
        {
          "key": "C",
          "text": "ngay khi một ngắt được đưa ra (raise)"
        },
        {
          "key": "D",
          "text": "bằng cách kiểm tra thanh ghi ngắt sau khi kết thúc việc thực hiện câu lệnh hiện tại"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong chu kỳ lệnh (Fetch → Decode → Execute → Check Interrupt), CPU kiểm tra tín hiệu/thanh ghi ngắt ngay sau khi hoàn tất thực thi câu lệnh hiện tại để đảm bảo tính nguyên tử của lệnh và lưu ngữ cảnh (PC, PSW) sạch sẽ trước khi nhảy sang ISR.\n📌 **Kiến thức liên quan:** Sau khi ISR xử lý xong ngắt, lệnh IRET khôi phục ngữ cảnh để chương trình bị gián đoạn tiếp tục chạy.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0017",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Thực thi đoạn code sau hệ điều hành sẽ tạo ra bao nhiêu tiến trình?\n#include <sys/types.h>\n#include <unistd.h>\nint main(){\n    fork();\n    fork();\n    return 0;\n}",
      "options": [
        {
          "key": "A",
          "text": "4"
        },
        {
          "key": "B",
          "text": "3"
        },
        {
          "key": "C",
          "text": "2"
        },
        {
          "key": "D",
          "text": "1"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Mỗi fork nhân đôi số tiến trình: 1 → 2 → 4. (Nếu hỏi “tạo thêm bao nhiêu” thì là 3, nhưng đề kiểu này thường tính tổng là 4.)",
      "examSets": [
        "thick",
        "de_lh_cki1"
      ],
      "sources": [
        "ThiCK.txt",
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0018",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Phát biểu nào sau đây về BIOS là đúng? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "BIOS chứa phần mềm I/O mức thấp, bao gồm các procedure I/O (màn hình, và thực hiện I/O disk…)"
        },
        {
          "key": "B",
          "text": "BIOS không thể được update bởi Hệ điều hành khi bugs được tìm thấy"
        },
        {
          "key": "C",
          "text": "BIOS không được lưu giữ trong flash RAM"
        },
        {
          "key": "D",
          "text": "BIOS xác định thiết bị boot bằng cách tham chiếu danh sách thiết bị trong bộ nhớ CMOS"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "BIOS có dịch vụ I/O mức thấp và dùng thông tin cấu hình boot trong CMOS/NVRAM. BIOS thường nằm trong flash ROM và có thể cập nhật ⇒ B/C sai.",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0019",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": true,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Giả sử trong hệ thống file của Linux… nếu hiện tại thư mục là /home/userx/Pictures/Cat, muốn đổi sang Dog thì câu lệnh nào sau đây là sai?",
      "options": [
        {
          "key": "A",
          "text": "cd ~/Pictures/Dog"
        },
        {
          "key": "B",
          "text": "cd /Pictures/Dog"
        },
        {
          "key": "C",
          "text": "cd /home/userx/Pictures/Dog"
        },
        {
          "key": "D",
          "text": "cd ../Dog"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "`/Pictures/Dog` là đường dẫn tuyệt đối bắt đầu từ thư mục gốc (`/`), nhưng trong cây thư mục đã cho `Pictures` nằm dưới `/home/userx` chứ không nằm ở `/`, nên lệnh **B sai**. Các lệnh `cd ~/Pictures/Dog` (`~` = `/home/userx`), `cd /home/userx/Pictures/Dog` và `cd ../Dog` (`..` = thư mục cha `Pictures`) đều chuyển đúng sang `Dog`.\n📌 **Kiến thức liên quan:** Đường dẫn tuyệt đối bắt đầu bằng `/`; đường dẫn tương đối dựa trên thư mục hiện hành (`.` là hiện tại, `..` là thư mục cha, `~` là thư mục home của người dùng).",
      "examSets": [
        "thick"
      ],
      "sources": [
        "ThiCK.txt"
      ],
      "id": "Q0020",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Để thực thi một system call ở chế độ user, các bước thực hiện theo thứ tự như thế nào?\n1. System call được xác định và thực hiện.\n2. Put các tham số của system call vào stack.\n3. Ngắt xảy ra để chuyển từ chế độ user sang chế độ kernel.\n4. Sau khi hoàn tất, ngắt xảy ra lần nữa để chuyển sang chế độ user.\n5. Điều khiển được quay lại system call.",
      "options": [
        {
          "key": "A",
          "text": "3, 2, 1, 4, 5"
        },
        {
          "key": "B",
          "text": "1, 2, 3, 4, 5"
        },
        {
          "key": "C",
          "text": "2, 3, 1, 5, 4"
        },
        {
          "key": "D",
          "text": "2, 3, 1, 4, 5"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thứ tự chuẩn của một system call: đẩy tham số vào stack (2) → phát lệnh trap/ngắt chuyển sang kernel mode (3) → kernel xác định mã system call và thực thi dịch vụ (1) → chuyển ngược lại user mode (4) → trả quyền điều khiển về ngay sau lời gọi system call (5).\n📌 **Kiến thức liên quan:** Ví dụ lệnh read(fd, buffer, nbytes) trong POSIX (Tanenbaum Ch1) trải qua 11 bước chi tiết xoay quanh 5 giai đoạn cốt lõi này.",
      "examSets": [
        "thick",
        "midterm_k22_k23"
      ],
      "sources": [
        "ThiCK.txt",
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0021",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Trong Bash, sử dụng câu lệnh nào sau đây để xoá thư mục tên \"Operating System\"?",
      "options": [
        {
          "key": "A",
          "text": "rm -r Operating System"
        },
        {
          "key": "B",
          "text": "rm -r Operating\\ System"
        },
        {
          "key": "C",
          "text": "rm Operating System"
        },
        {
          "key": "D",
          "text": "rm Operating\\ System"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Tên có khoảng trắng cần escape hoặc đặt trong dấu nháy. Ngoài ra xoá thư mục cần -r (hoặc -d nếu thư mục rỗng).",
      "examSets": [
        "thick",
        "gg_form"
      ],
      "sources": [
        "ThiCK.txt",
        "GG_Form (1).txt"
      ],
      "id": "Q0022",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Trong Bash: xóa thư mục cần cờ đệ quy `-r` và phải bọc ngoặc kép hoặc escape `\\ ` nếu tên có dấu cách; xem cả file ẩn (`.`) dùng `ls -a` kết hợp `-l`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Sau khi phân vùng đĩa được định dạng lần đầu tiên, bitmap sẽ như sau: 1000 0000 0000 0000 0000 (block đầu tiên được dùng cho root directory). Hệ thống file sử dụng kỹ thuật cấp phát liên tục và luôn luôn tìm block xuất phát free có số nhỏ nhất, sau đó lần lượt: Ghi file A - kích thước 6 block; ghi file B - kích thước 5 block; xóa file A; ghi file C - kích thước 8 block; xóa file B. Hỏi bitmap bây giờ có nội dung?",
      "options": [
        {
          "key": "A",
          "text": "1111 1110 0000 1100 0000"
        },
        {
          "key": "B",
          "text": "1111 1110 0000 1111 1111"
        },
        {
          "key": "C",
          "text": "1111 1100 0000 1111 1111"
        },
        {
          "key": "D",
          "text": "1000 0000 0000 1111 1111"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ban đầu: `1` + 19 số `0`. Ghi A(6) → bit 1..6; ghi B(5) → bit 7..11; xóa A → bit 1..6 trống (chỉ 6 ô, không đủ cho C=8!); ghi C(8) → bit 12..19; xóa B → bit 7..11 về 0. Kết quả: **1000 0000 0000 1111 1111**.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0023",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Vẽ 20 bit (bit 0 = `1` cho Root). Khi ghi file liên tục, tìm cụm bit `0` liên tiếp **đầu tiên** đủ độ dài; khi xóa file, trả các bit của file đó về `0`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Kỹ thuật DMA (Direct Memory Access) được phát minh và áp dụng trong bộ điều khiển Đĩa, nhằm:",
      "options": [
        {
          "key": "A",
          "text": "Giảm tải cho CPU khi gặp yêu cầu Vào/Ra."
        },
        {
          "key": "B",
          "text": "Tất cả đều đúng."
        },
        {
          "key": "C",
          "text": "Tăng tốc độ tính toán cho CPU khi gặp yêu cầu Vào/Ra."
        },
        {
          "key": "D",
          "text": "Tăng tốc độ truy cập bộ nhớ."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Kỹ thuật DMA (Direct Memory Access) cho phép bộ điều khiển DMA truyền trực tiếp cả khối dữ liệu giữa thiết bị I/O và RAM mà không cần CPU sao chép từng byte, chỉ gửi 1 ngắt khi truyền xong → giúp **giảm tải cho CPU** để CPU làm việc khác. DMA không làm tăng tốc độ tính toán của CPU hay tốc độ truy cập RAM (thậm chí cơ chế cycle stealing còn chiếm chu kỳ bus bộ nhớ của CPU).\n📌 **Kiến thức liên quan:** 3 kỹ thuật thực hiện I/O trong HĐH: (1) Programmed I/O (Polling — CPU bận chờ), (2) Interrupt-driven I/O (ngắt mỗi byte/word), (3) DMA (ngắt mỗi block, giảm tải CPU tối đa).",
      "examSets": [
        "de_q",
        "de_lh_cki1",
        "gg_form"
      ],
      "sources": [
        "All_DeQ.txt",
        "All_DeLH_HDHcki1.txt",
        "GG_Form (1).txt",
        "HN14.docx"
      ],
      "id": "Q0024",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "dma_interrupt_polling"
    },
    {
      "question": "Giả sử không gian địa chỉ ảo 2^32 bytes, kích thước trang là 2^12 bytes và sử dụng bảng trang 2 mức theo cấu trúc 10 bits cho PT1, 10 bits cho PT2. Nếu địa chỉ ảo là 0x00C01005, thì giá trị của PT1, PT2, offset là bao nhiêu trong hệ 10?",
      "options": [
        {
          "key": "A",
          "text": "PT1=3, PT2=1, offset=5."
        },
        {
          "key": "B",
          "text": "PT1=11, PT2=1, offset=5."
        },
        {
          "key": "C",
          "text": "PT1=10, PT2=8, offset=5."
        },
        {
          "key": "D",
          "text": "PT1=2, PT2=1, offset=5."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "offset: 12 bits\nđịa chỉ ảo: 0x00C01005 (hệ 16) = 0000 0000 1100 0000 0001 0000 0000 0101(hệ 2)\n10 bits đầu là PT1: 0000 0000 11 = 3\n10 bits tiếp theo là PT2: 00 0000 0001 = 1\n12 bits cuối cùng là offset: 0000 0000 0101= 5",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0025",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi địa chỉ hex thành chuỗi nhị phân 32 bit, rồi tách từ trái sang phải theo đúng số bit của PT1, PT2 và offset (offset = log2(kích thước trang)). Mẹo: 1 chữ số hex = 4 bit!",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Nếu có 4096 pages và mỗi page có kích thước 4096 bytes. Độ dài của địa chỉ ảo là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "24 bits."
        },
        {
          "key": "B",
          "text": "26 bits."
        },
        {
          "key": "C",
          "text": "22 bits."
        },
        {
          "key": "D",
          "text": "20 bits."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Số trang ảo = 4096 = 2^12 (cần 12 bit cho số hiệu trang); kích thước mỗi trang = 4096 byte = 2^12 byte (cần 12 bit cho offset). Tổng không gian địa chỉ ảo = 2^12 × 2^12 = 2^24 byte ⇒ độ dài địa chỉ ảo là **24 bits**.\n📌 **Kiến thức liên quan:** Độ dài địa chỉ ảo = log2(số trang ảo) + log2(kích thước trang).",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0026",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Độ dài địa chỉ ảo = `log2(Số trang ảo) + log2(Kích thước 1 trang)`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Các yêu cầu truy xuất được gửi đến hàng đợi của đĩa theo thứ tự: 151, 47, 126, 4, 111, 23, 500, và 76. Giả sử rằng đầu từ đang xuất phát ở cylinder 50, hướng di chuyển UP. Thứ tự thực hiện sẽ như thế nào nếu sử dụng thuật toán Elevator?",
      "options": [
        {
          "key": "A",
          "text": "50, 76, 111, 126, 151, 500, 47, 23, 4."
        },
        {
          "key": "B",
          "text": "50, 47, 76, 23, 4, 111, 126, 151, 500."
        },
        {
          "key": "C",
          "text": "50, 47, 23, 76, 111, 126, 151, 4, 500."
        },
        {
          "key": "D",
          "text": "50, 47, 23, 4, 76, 111, 126, 151, 500."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Sắp xếp các yêu cầu: `4, 23, 47, [50], 76, 111, 126, 151, 500`. Với thuật toán **Elevator (SCAN/LOOK)** xuất phát ở `50` theo hướng **UP** (tăng dần cylinder):\n- Chiều UP: `50 → 76 → 111 → 126 → 151 → 500`.\n- Đảo chiều DOWN: `500 → 47 → 23 → 4`.\n⇒ Thứ tự phục vụ: **50, 76, 111, 126, 151, 500, 47, 23, 4** (chọn A).\n📌 **Kiến thức liên quan:** Thuật toán Elevator giữ nguyên một hướng di chuyển (UP hoặc DOWN) cho đến khi hết yêu cầu theo hướng đó mới đảo chiều, giúp tránh tình trạng bỏ đói (starvation) của SSTF.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt"
      ],
      "id": "Q0027",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Bit thông tin nào sau đây trong entry của Bảng Trang được sử dụng để xác định lỗi trang?",
      "options": [
        {
          "key": "A",
          "text": "Protection bit."
        },
        {
          "key": "B",
          "text": "Modified bit."
        },
        {
          "key": "C",
          "text": "Present/Absent bit."
        },
        {
          "key": "D",
          "text": "Referenced bit."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bit **Present/Absent** (hay Valid/Invalid) trong Page Table Entry cho biết trang ảo đó hiện có đang nằm trong RAM hay không. Nếu bit này bằng 0 khi CPU truy cập, MMU sẽ phát sinh ngắt **lỗi trang (Page Fault)** để HĐH nạp trang từ đĩa vào RAM.\n📌 **Kiến thức liên quan:** Các bit trong PTE: Present/Absent (phát hiện page fault), Protection (kiểm tra quyền R/W/X), Referenced R và Modified M (hỗ trợ thay thế trang).",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt"
      ],
      "id": "Q0028",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "________ là thời gian cần thiết để di chuyển cánh tay đĩa (disk arm) đến rãnh yêu cầu.",
      "options": [
        {
          "key": "A",
          "text": "Thời gian tìm kiếm (Seek time)."
        },
        {
          "key": "B",
          "text": "Thời gian trễ (Latency time)."
        },
        {
          "key": "C",
          "text": "Thời gian truy cập (Access time)."
        },
        {
          "key": "D",
          "text": "Độ trễ quay (Rotational delay)."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thời gian tìm kiếm (Seek time) là thời gian cơ học để di chuyển cánh tay đĩa (disk arm) đưa đầu đọc/ghi đến đúng rãnh (track/cylinder) chứa dữ liệu. Sau đó mới đến độ trễ quay (Rotational delay) để đĩa quay đúng sector và thời gian truyền (Transfer time).\n📌 **Kiến thức liên quan:** Tổng thời gian truy cập đĩa (Access time) = Seek time + Rotational delay + Transfer time, trong đó Seek time thường chiếm tỷ trọng lớn nhất.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0029",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Một máy tính với 32 bits địa chỉ ảo (virtual address) sử dụng bảng trang 2 mức. Địa chỉ ảo sẽ được chia thành 9 bits cho mức 1 và 10 bits cho mức 2 và còn lại cho offset. Vậy kích thước của 1 trang sẽ là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "2 KB."
        },
        {
          "key": "B",
          "text": "16 KB."
        },
        {
          "key": "C",
          "text": "8 KB."
        },
        {
          "key": "D",
          "text": "4 KB."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Ghi chú: Offset = 32 - 9 - 10 = 13 bits => kích thước trang = 2^13 bytes = 8 KB.",
      "examSets": [
        "de_q",
        "chi_thao",
        "gg_form"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "GG_Form (1).txt",
        "HN14.docx"
      ],
      "id": "Q0030",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Giả sử một máy tính với 4 page frame (0-3). Thời gian nạp (Loaded), thời gian truy cập sau cùng (Last Ref), giá trị của bit R, M của mỗi trang được cho như hình (thời gian được tính là clock ticks). Hỏi trang nào sẽ được thay thế khi lỗi trang xảy ra nếu sử dụng thuật toán thay thế trang NRU?\nBảng dữ liệu:\nPage | Loaded | Last Ref. | R | M\n0    | 230    | 285       | 1 | 0\n1    | 120    | 265       | 0 | 0\n2    | 140    | 270       | 0 | 1\n3    | 110    | 280       | 1 | 1",
      "options": [
        {
          "key": "A",
          "text": "Trang 1."
        },
        {
          "key": "B",
          "text": "Trang 0."
        },
        {
          "key": "C",
          "text": "Trang 2."
        },
        {
          "key": "D",
          "text": "Trang 3."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán **NRU (Not Recently Used)** phân các trang thành 4 lớp theo cặp (R, M) và ưu tiên thay thế trang ở lớp nhỏ nhất khác rỗng:\n- Lớp 0 (R=0, M=0): **Trang 1**\n- Lớp 1 (R=0, M=1): Trang 2\n- Lớp 2 (R=1, M=0): Trang 0\n- Lớp 3 (R=1, M=1): Trang 3\nVậy **Trang 1** (thuộc Lớp 0) sẽ bị thay thế.\n📌 **Kiến thức liên quan:** NRU chỉ dùng 2 bit R và M (không dùng Loaded hay Last Ref); ưu tiên đuổi trang chưa tham chiếu và chưa bị sửa (để không tốn I/O ghi ra đĩa).",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0031",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Sử dụng giải pháp sleep và wakeup trong giao tiếp liên tiến trình sẽ ______ và ______.",
      "options": [
        {
          "key": "A",
          "text": "gây ra vấn đề đảo ngược quyền ưu tiên"
        },
        {
          "key": "B",
          "text": "không lãng phí thời gian của CPU"
        },
        {
          "key": "C",
          "text": "làm cho tiến trình bị chờ lại khi không thể vào CS cho đến khi tiến trình khác thức nó dậy"
        },
        {
          "key": "D",
          "text": "gây ra những hiệu quả không mong muốn"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Cơ chế **Sleep và Wakeup** giải quyết nhược điểm chờ tích cực (busy waiting): khi tiến trình không thể vào vùng găng (CS), nó gọi `sleep()` để chuyển sang trạng thái Blocked và nhường CPU (không lãng phí CPU — **B**), rồi chờ đến khi tiến trình khác gọi `wakeup()` để đánh thức (**C**). Phương án A là nhược điểm của busy waiting (Priority Inversion Problem), không phải của sleep/wakeup.\n📌 **Kiến thức liên quan:** Sleep/Wakeup sơ khai trong bài toán Producer–Consumer có thể gặp lỗi **Lost Wakeup** (tín hiệu đánh thức bị mất do race condition), từ đó Dijkstra đề xuất **Semaphore** để khắc phục.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0032",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": true,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Thông thường dung lượng của đĩa sau khi format ở mức thấp sẽ thấp hơn 20% dung lượng đĩa so với chưa format. Lý do là gì?",
      "options": [
        {
          "key": "A",
          "text": "Số sector dự phòng lớn hơn số sector bị đánh dấu bad."
        },
        {
          "key": "B",
          "text": "Số sector dự phòng nhỏ hơn số sector bị đánh dấu bad."
        },
        {
          "key": "C",
          "text": "Xuất hiện các sector bị đánh dấu bad."
        },
        {
          "key": "D",
          "text": "Các sector dự phòng không được tính vào dung lượng được định dạng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Khi format mức thấp (low-level format), mỗi sector phải chứa thêm các trường điều khiển (Preamble, ECC, khoảng trống giữa các sector) và một số **sector dự phòng (spare sectors)** để thay thế các sector hỏng (bad sectors). Theo Tanenbaum (MOS Ch.5), các sector dự phòng này **không được tính vào dung lượng đã định dạng** nhằm đảm bảo mọi ổ đĩa cùng loại có dung lượng xuất xưởng giống hệt nhau → dung lượng sau format thường giảm khoảng 20%.\n📌 **Kiến thức liên quan:** Cấu trúc sector vật lý gồm: `Preamble | Data (512B/4KB) | ECC`, ngăn cách nhau bởi intersector gap; kỹ thuật cylinder skew dùng để bù thời gian nhảy track.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt"
      ],
      "id": "Q0033",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Phát biểu nào sau đây là đúng về text segment?",
      "options": [
        {
          "key": "A",
          "text": "Text segment chứa các chỉ lệnh dưới dạng mã thực thi của chương trình."
        },
        {
          "key": "B",
          "text": "Text segment được tạo ra bởi compiler và assembler bằng cách dịch các chương trình được viết bằng ngôn ngữ C, C++ hoặc các chương trình khác sang mã máy."
        },
        {
          "key": "C",
          "text": "Text segment thường là read-only."
        },
        {
          "key": "D",
          "text": "Text segment có thể tăng kích thước."
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Text segment (code segment) lưu mã máy thực thi của chương trình do trình biên dịch (compiler) và hợp dịch (assembler) tạo ra; vùng này có kích thước cố định và thường đặt ở chế độ chỉ đọc (read-only) để tránh chương trình tự ghi đè mã lệnh và cho phép nhiều tiến trình dùng chung. Do đó A, B, C đúng; D sai vì text segment không tăng kích thước khi chạy.\n📌 **Kiến thức liên quan:** Bố cục bộ nhớ tiến trình gồm Text (cố định), Data/BSS, Heap (tăng lên) và Stack (tăng xuống).",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0034",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": true,
      "hint": "Phân biệt vùng nhớ tiến trình: Text segment chứa mã lệnh thực thi (read-only, kích thước cố định); Data segment chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể tăng/swap).",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Thuật toán thay thế trang second-chance ______ , ______.",
      "options": [
        {
          "key": "A",
          "text": "di chuyển các trang đầu FIFO queue có bit Reference bằng 1 vào cuối hàng đợi để tránh thay thế chúng"
        },
        {
          "key": "B",
          "text": "tìm qua danh sách liên kết vòng và thay thế khi gặp trang đầu tiên có bit Reference bằng 0"
        },
        {
          "key": "C",
          "text": "dựa vào bit Modified để xác định trang nào cần thay"
        },
        {
          "key": "D",
          "text": "dựa vào bit Reference để xác định trang nào cần thay"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Thuật toán **Second-Chance** (Tanenbaum Ch. 3.4.4) là cải tiến của FIFO: dùng hàng đợi FIFO và kiểm tra **bit Reference (R)** của trang đầu hàng đợi. Nếu R = 0 thì thay thế ngay; nếu R = 1 thì đặt lại R = 0 và **di chuyển trang đó xuống cuối hàng đợi FIFO** để cho cơ hội thứ hai.\n📌 **Kiến thức liên quan:** Biến thể dùng danh sách liên kết vòng (circular list) và kim đồng hồ để tránh di chuyển node là thuật toán **Clock** (mục 3.4.5).",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0035",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": true,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Một đĩa cứng HDD vật lý của máy IBM PC có 65536 cylinders, 16 heads, 128 sectors/1track, và 512 bytes/1sector. Kích thước của đĩa là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "33.5 GB."
        },
        {
          "key": "B",
          "text": "67 GB."
        },
        {
          "key": "C",
          "text": "64 GB."
        },
        {
          "key": "D",
          "text": "31.5 GB."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Áp dụng công thức dung lượng đĩa `C × H × S × kích thước sector`:\n- `65,536 × 16 × 128 × 512 bytes = 2^16 × 2^4 × 2^7 × 2^9 = 2^36 bytes`.\n- Đổi sang GB (`1 GB = 2^30 bytes`): `2^36 / 2^30 = 2^6 = 64 GB` (chọn C).\n📌 **Kiến thức liên quan:** Công thức chuẩn tính dung lượng HDD theo hình học CHS: `Dung lượng = Cylinders × Heads × Sectors/Track × Bytes/Sector` (1 KB = 2^10, 1 MB = 2^20, 1 GB = 2^30 bytes).",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0036",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Công thức tính dung lượng đĩa CHS: Dung lượng = Cylinders × Heads × (Sectors/track) × (Bytes/sector), rồi chia cho 2^30 (1024^3) để đổi sang GB.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trong một hệ thống sử dụng lược đồ phân trang để quản lý bộ nhớ, không gian bị lãng phí là do",
      "options": [
        {
          "key": "A",
          "text": "External fragmentation."
        },
        {
          "key": "B",
          "text": "Kích thước của page và frame lớn."
        },
        {
          "key": "C",
          "text": "Internal fragmentation."
        },
        {
          "key": "D",
          "text": "Kích thước của page và frame khác nhau."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Phân trang (Paging) chia bộ nhớ thành các khung kích thước cố định nên loại bỏ hoàn toàn phân mảnh ngoài (external fragmentation), nhưng gây ra **phân mảnh nội (internal fragmentation)** do trang cuối cùng của tiến trình thường không được dùng hết (lãng phí trung bình 1/2 kích thước trang cho mỗi tiến trình).\n📌 **Kiến thức liên quan:** Phân mảnh ngoài xuất hiện ở cấp phát liên tục động (First/Best/Worst Fit) và Phân đoạn (Segmentation).",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0037",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Bit Modified (M) được sử dụng nhằm mục đích:",
      "options": [
        {
          "key": "A",
          "text": "Làm giảm thời gian thay thế trang khi lỗi trang xảy ra."
        },
        {
          "key": "B",
          "text": "Cấp phát động bộ nhớ."
        },
        {
          "key": "C",
          "text": "Thực thi thuật toán thay thế trang FIFO."
        },
        {
          "key": "D",
          "text": "Tất cả đều sai."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Bit **Modified (M / Dirty bit)** đánh dấu trang đã bị ghi sửa kể từ khi nạp vào RAM. Khi cần thay thế trang: nếu M = 0 thì có thể ghi đè trực tiếp mà không cần ghi ngược ra đĩa; nếu M = 1 mới phải ghi ra đĩa — giúp **giảm thời gian xử lý lỗi trang**.\n📌 **Kiến thức liên quan:** Bit R (Referenced) đánh dấu mọi thao tác đọc/ghi; bit P/A xác định page fault.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0038",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Với kích thước 1 trang là 8KB và không gian địa chỉ ảo 48 bits. Vậy số trang ảo sẽ là:",
      "options": [
        {
          "key": "A",
          "text": "2^32"
        },
        {
          "key": "B",
          "text": "2^34"
        },
        {
          "key": "C",
          "text": "2^35"
        },
        {
          "key": "D",
          "text": "2^33"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Không gian địa chỉ ảo = 2^48 byte. Kích thước 1 trang = 8 KB = 2^3 × 2^10 = 2^13 byte (13 bit offset). Do đó số trang ảo = 2^48 / 2^13 = 2^(48−13) = **2^35** trang.\n📌 **Kiến thức liên quan:** Số trang ảo chỉ phụ thuộc vào độ dài địa chỉ ảo và kích thước trang, không phụ thuộc kích thước RAM vật lý.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0039",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi kích thước 1 trang về lũy thừa của 2 (số bit offset = log2(kích thước trang)). Số trang ảo = 2^(số bit địa chỉ ảo − số bit offset).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Giả sử rằng có các trang lần lượt nạp vào bộ nhớ theo thứ tự ABCDEFGH, bit R của các trang từ A đến H theo thứ tự như sau: 11110011. Trang nào sẽ được thay thế nếu sử dụng thuật toán Second chance?",
      "options": [
        {
          "key": "A",
          "text": "E"
        },
        {
          "key": "B",
          "text": "F"
        },
        {
          "key": "C",
          "text": "Không có trang nào được thay."
        },
        {
          "key": "D",
          "text": "A"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Dãy trang trong hàng đợi FIFO kèm bit R là: A(1), B(1), C(1), D(1), E(0), F(0), G(1), H(1).\nTheo thuật toán **Second-Chance**, duyệt từ đầu hàng đợi:\n- A, B, C, D đều có R = 1 ⇒ lần lượt đặt R = 0 và đưa xuống cuối hàng đợi.\n- Gặp **E** có R = 0 đầu tiên ⇒ **E bị thay thế**.\n📌 **Kiến thức liên quan:** Nếu tất cả các trang đều có R = 1, thuật toán sẽ quét hết một vòng (đặt tất cả về 0) rồi thay trang đầu tiên A (suy biến thành FIFO).",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0040",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Duyệt lần lượt từ trang đầu hàng đợi FIFO: nếu `R = 1` thì đặt lại `R = 0` và chuyển xuống cuối hàng đợi (tha mạng); trang **đầu tiên** gặp có `R = 0` sẽ bị thay thế.",
      "extId": "page_replacement"
    },
    {
      "question": "Cho các vùng nhớ trống (free memory) lần lượt là 100KB, 500KB, 200KB, 300KB và 600KB nằm theo thứ tự trên bộ nhớ. Các tiến trình có kích thước theo lần lượt là 212KB, 417KB, 112KB và 426KB nạp vào bộ nhớ thì thuật toán nào sau đây cho hiệu quả tốt nhất?",
      "options": [
        {
          "key": "A",
          "text": "Worst Fit"
        },
        {
          "key": "B",
          "text": "First Fit"
        },
        {
          "key": "C",
          "text": "Cả 3 thuật toán tốt như nhau."
        },
        {
          "key": "D",
          "text": "Best Fit"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Các vùng trống ban đầu: `[100, 500, 200, 300, 600]` KB. Các tiến trình: `212, 417, 112, 426` KB.\n- **First Fit**: 212→500 (dư 288), 417→600 (dư 183), 112→288 (dư 176), 426→**không nạp được** (vùng lớn nhất còn lại là 300KB) ⇒ chỉ nạp được 3 tiến trình.\n- **Best Fit**: 212→300 (dư 88), 417→500 (dư 83), 112→200 (dư 88), 426→600 (dư 174) ⇒ **nạp được cả 4 tiến trình!**\n- **Worst Fit**: 212→600 (dư 388), 417→500 (dư 83), 112→388 (dư 276), 426→**không nạp được** ⇒ chỉ nạp được 3 tiến trình.\nVậy **Best Fit** hiệu quả nhất trong trường hợp này.\n📌 **Kiến thức liên quan:** Đây là ví dụ kinh điển (Silberschatz) cho thấy Best Fit vượt trội hơn First/Worst Fit với bộ dữ liệu cụ thể này, dù trên thực tế Best Fit thường chậm hơn và dễ tạo nhiều mảnh vụn nhỏ.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0041",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kỹ thuật bộ nhớ ảo, để thay thế trang, bit Reference (R) được sử dụng trong thuật toán:",
      "options": [
        {
          "key": "A",
          "text": "Aging."
        },
        {
          "key": "B",
          "text": "FIFO."
        },
        {
          "key": "C",
          "text": "Optimal."
        },
        {
          "key": "D",
          "text": "Second chance."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Bit **Reference (R)** được dùng trong:\n- **Aging**: sau mỗi nhịp đồng hồ, dịch phải bộ đếm của mỗi trang và chèn bit R vào bit cao nhất (xấp xỉ LRU).\n- **Second-Chance**: kiểm tra R = 1 để cho trang cơ hội thứ hai (đưa về cuối hàng đợi FIFO).\nNgược lại, FIFO chỉ dựa vào thứ tự nạp, còn Optimal dựa vào chuỗi tham chiếu tương lai.\n📌 **Kiến thức liên quan:** Các thuật toán dùng bit R phổ biến trong Tanenbaum Ch. 3: NRU, Second-Chance, Clock, Aging, WSClock.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0042",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": true,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Phát biểu nào sau đây về thiết bị character là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Có thể tìm kiếm đến ký tự bất kỳ."
        },
        {
          "key": "B",
          "text": "Các thao tác trên thiết bị character là put, get."
        },
        {
          "key": "C",
          "text": "Lưu giữ thông tin theo dãy các ký tự liên tiếp."
        },
        {
          "key": "D",
          "text": "Tất cả đều đúng."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Thiết bị **character** (bàn phím, chuột, máy in, card mạng) truyền/nhận dữ liệu tuần tự theo dòng các ký tự liên tiếp (C đúng) với các thao tác cơ bản là `get`/`put` (hoặc `read`/`write`) (B đúng). Thiết bị character không đánh địa chỉ từng khối và **không có thao tác tìm kiếm (seek)** ngẫu nhiên → A, D sai.\n📌 **Kiến thức liên quan:** Phân loại thiết bị I/O: (1) **Block device** (đĩa cứng, SSD, USB): khối cố định 512B–64KB, đọc/ghi độc lập, có `seek`; (2) **Character device**: luồng ký tự tuần tự, không `seek`.",
      "examSets": [
        "de_q",
        "chi_thao"
      ],
      "sources": [
        "All_DeQ.txt",
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0043",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Trong kỹ thuật phân trang, khối dữ liệu có kích thước cố định của bộ nhớ vật lý được gọi là:",
      "options": [
        {
          "key": "A",
          "text": "Page"
        },
        {
          "key": "B",
          "text": "Segment"
        },
        {
          "key": "C",
          "text": "Page frame"
        },
        {
          "key": "D",
          "text": "Block"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong kỹ thuật phân trang, bộ nhớ vật lý được chia thành các khối cố định gọi là **Page frame (khung trang)** có cùng kích thước với Page của bộ nhớ logic.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0044",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt trong Paging: không gian địa chỉ ảo chia thành **Page (trang)**, còn bộ nhớ vật lý (RAM) chia thành các khung kích thước tương ứng.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Xác định số lần xảy ra lỗi trang (page fault) biết thuật toán thay thế trang được sử dụng là LRU và các page tham chiếu theo thứ tự 1, 2, 4, 5, 2, 1, 2, 4. Giả sử rằng bộ nhớ vật lý chỉ có 3 frame và page 1, 2 theo thứ tự đã được nạp vào bộ nhớ vật lý.",
      "options": [
        {
          "key": "A",
          "text": "3"
        },
        {
          "key": "B",
          "text": "4"
        },
        {
          "key": "C",
          "text": "5"
        },
        {
          "key": "D",
          "text": "6"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Ban đầu 3 khung đã nạp sẵn `[1, 2, _]` (1 cũ hơn 2). Mô phỏng **LRU** với chuỗi `1, 2, 4, 5, 2, 1, 2, 4` (xếp theo thứ tự cũ → mới):\n1. `1`: Hit → `[2, 1]`\n2. `2`: Hit → `[1, 2]`\n3. `4`: **Lỗi 1** → `[1, 2, 4]`\n4. `5`: **Lỗi 2** (thay 1) → `[2, 4, 5]`\n5. `2`: Hit → `[4, 5, 2]`\n6. `1`: **Lỗi 3** (thay 4) → `[5, 2, 1]`\n7. `2`: Hit → `[5, 1, 2]`\n8. `4`: **Lỗi 4** (thay 5) → `[1, 2, 4]`\nTổng cộng có **4 lỗi trang**.\n📌 **Kiến thức liên quan:** LRU (Least Recently Used) luôn thay thế trang có lần truy cập gần nhất nằm xa nhất trong quá khứ.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0045",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Theo dõi 3 frame ban đầu đã có `[1, 2, _]`: mỗi lần trang chưa có trong RAM gây 1 page fault; khi đầy thì đuổi trang lâu chưa dùng nhất.",
      "extId": "page_replacement"
    },
    {
      "question": "Sự nén dữ liệu (compaction/defrag) đề cập đến:",
      "options": [
        {
          "key": "A",
          "text": "Một kỹ thuật khắc phục sự phân mảnh trong (internal fragmentation)."
        },
        {
          "key": "B",
          "text": "Một kỹ thuật phân trang (paging)."
        },
        {
          "key": "C",
          "text": "Một kỹ thuật khắc phục phân mảnh ngoài (external fragmentation)."
        },
        {
          "key": "D",
          "text": "Không có ý nào đúng."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Nén bộ nhớ (Memory Compaction)** là kỹ thuật dồn các tiến trình đang nằm rải rác về một phía của RAM để gom các lỗ trống nhỏ rời rạc thành một vùng trống lớn liên tục — nhằm khắc phục **phân mảnh ngoài (external fragmentation)**.\n📌 **Kiến thức liên quan:** Compaction đòi hỏi cơ chế tái định vị động (dynamic relocation, ví dụ thanh ghi Base-Limit) và tốn nhiều thời gian CPU sao chép dữ liệu.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt",
        "HN14.docx"
      ],
      "id": "Q0046",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Vấn đề với Test-and-Set khi nhiều tiến trình đang chờ để vào Critical Section. ______ có thể xảy ra vì các tiến trình chờ đợi việc truy cập vào tập tài nguyên.",
      "options": [
        {
          "key": "A",
          "text": "deadlock"
        },
        {
          "key": "B",
          "text": "starvation"
        },
        {
          "key": "C",
          "text": "error"
        },
        {
          "key": "D",
          "text": "synchronization"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Lệnh phần cứng **Test-and-Set (TSL)** là thao tác nguyên tử giúp đảm bảo Mutual Exclusion và Progress, nhưng bản thân nó không có hàng đợi công bằng (không đảm bảo Bounded Waiting). Khi nhiều tiến trình cùng tranh chấp vào Critical Section, một tiến trình kém may mắn có thể bị trì hoãn vô hạn — gọi là **starvation** (đói tài nguyên).\n📌 **Kiến thức liên quan:** TSL vừa gây busy waiting (lãng phí CPU) vừa có nguy cơ starvation; để khắc phục cần kết hợp hàng đợi FIFO hoặc dùng Semaphore/Mutex ngủ chờ.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0047",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Phát biểu nào sau đây không đúng về cấp phát liên tục (contiguous allocation) của file?",
      "options": [
        {
          "key": "A",
          "text": "Được sử dụng rộng rãi bên CD-ROM."
        },
        {
          "key": "B",
          "text": "Đơn giản dễ thực hiện."
        },
        {
          "key": "C",
          "text": "Là nguyên nhân gây ra phân mảnh đĩa."
        },
        {
          "key": "D",
          "text": "Hiệu quả đọc file tuyệt vời."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo bộ đề ôn thi (All_DeQ, HN14, Hn33), đáp án được chọn là C (trong ngữ cảnh CD-ROM chỉ đọc, chiều dài cố định nên không bị phân mảnh). Lưu ý lý thuyết tổng quát: trên ổ đĩa ghi/xóa nhiều lần, cấp phát liên tục CÓ thể gây phân mảnh ngoài khi tạo/xóa file.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0048",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Lời gọi hệ thống nào sau cho phép hệ điều hành nhận biết file đang đến và thiết lập thuộc tính cho file?",
      "options": [
        {
          "key": "A",
          "text": "OPEN"
        },
        {
          "key": "B",
          "text": "RENAME"
        },
        {
          "key": "C",
          "text": "CLOSED"
        },
        {
          "key": "D",
          "text": "CREATE"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "`CREATE` dùng để khai báo tạo tập tin mới và gắn thuộc tính; còn `OPEN` tìm file và nạp thuộc tính + bảng địa chỉ khối đĩa vào bộ nhớ chính (bảng open-file) giúp các lệnh đọc/ghi kế tiếp không phải tra lại thư mục trên đĩa.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0049",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Phân biệt: `CREATE` báo hệ thống tạo file mới & thiết lập thuộc tính ban đầu; `OPEN` nạp thuộc tính và danh sách địa chỉ đĩa của file vào RAM để truy cập nhanh.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "(MMU/Bảng trang) Địa chỉ vật lý nào sau được MMU ánh xạ nếu địa chỉ ảo vào là 1001 0000 0000 0100? (bảng trang như hình)\n\nBảng trang một mức (16 bit địa chỉ ảo → 15 bit địa chỉ vật lý):\nVirtual page | Page frame number | P/A\n0            | 010               | 1\n1            | 011               | 1\n2            | 100               | 1\n3..14        | 000               | 0\n15           | 111               | 1",
      "options": [
        {
          "key": "A",
          "text": "101 0000 0000 0100"
        },
        {
          "key": "B",
          "text": "100 0000 0000 0100"
        },
        {
          "key": "C",
          "text": "Lỗi trang."
        },
        {
          "key": "D",
          "text": "000 0000 0000 0100"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Giải thích (đã check): Có 16 page ảo -> VPN = 4 bit đầu = 1001 (=9), offset = 0000 0000 0100. Tra bảng: page 9 ánh xạ frame 000 nhưng P/A = 0 (chưa có trong RAM) -> page fault.\n(Nếu giả sử P/A=1 thì PA = 000 0000 0000 0100.)",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0050",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Giả sử TLB (Translation Lookaside Buffer) được cho như hình. CPU cố gắng thực hiện lệnh write lên trang ảo thứ 25? (hình QN31)\n\nTLB (Translation Lookaside Buffer):\nValid | Virtual page | Modified | Protection | Page frame number\n1     | 144          | 1        | RW         | 35\n1     | 25           | 0        | R X        | 45\n1     | 130          | 1        | RW         | 52\n1     | 129          | 1        | RW         | 55",
      "options": [
        {
          "key": "A",
          "text": "Lệnh bảo vệ trang sinh ra."
        },
        {
          "key": "B",
          "text": "Khung trang thứ 45 sẽ được làm chủ."
        },
        {
          "key": "C",
          "text": "Lỗi trang xảy ra."
        },
        {
          "key": "D",
          "text": "Khung trang thứ 45 sẽ được chỉnh sửa."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Virtual page = 25 có VALID=1 và Protection = R-X (không có quyền ghi). Vì CPU “write” nên phát sinh lỗi bảo vệ (protection fault), KHÔNG phải lỗi trang (page fault) và frame 45 không được sửa.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0051",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Trong quản lý tiến trình, vai trò của semaphore là gì?",
      "options": [
        {
          "key": "A",
          "text": "Đồng bộ truy cập của nhiều tiến trình tới tài nguyên dùng chung"
        },
        {
          "key": "B",
          "text": "Cấp phát bộ nhớ"
        },
        {
          "key": "C",
          "text": "Quản lý thiết bị I/O"
        },
        {
          "key": "D",
          "text": "Tạo các tiến trình mới"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Semaphore** là cơ chế đồng bộ do Dijkstra đề xuất (gồm một biến số nguyên và hai phép toán nguyên tử `down`/`wait`/`P` và `up`/`signal`/`V`), dùng để điều phối và đồng bộ quyền truy cập của nhiều tiến trình/luồng tới tài nguyên dùng chung hoặc vùng găng.\n📌 **Kiến thức liên quan:** Có 2 loại là Binary Semaphore (0/1, dùng cho mutual exclusion) và Counting Semaphore (quản lý nhiều bản sao tài nguyên hữu hạn).",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt",
        "HN14.docx"
      ],
      "id": "Q0052",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Sau khi phân vùng đĩa được định dạng lần đầu tiên, bitmap số như sau: 1000 0000 0000 0000 0000 (block đầu tiên được dùng cho root directory). Hệ thống file sử dụng kỹ thuật cấp phát liên tục và luôn luôn tìm block xuất phát free có số nhỏ nhất, sau đó lần lượt: Ghi file A (6 block); ghi file B (5 block); xóa file A; ghi file C (8 block); xóa file B. Hỏi bitmap bây giờ có nội dung?",
      "options": [
        {
          "key": "A",
          "text": "1111 1110 0000 1100 0000"
        },
        {
          "key": "B",
          "text": "1111 1110 0000 1111 1111"
        },
        {
          "key": "C",
          "text": "1111 1100 0000 1111 1111"
        },
        {
          "key": "D",
          "text": "1000 0000 0000 1111 1111"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ban đầu bitmap 20 bit (chỉ số 0..19): `1000 0000 0000 0000 0000` (block 0 dùng cho Root). Thực hiện tuần tự theo cấp phát liên tục (chọn block trống nhỏ nhất đủ chỗ): (1) Ghi A (6 block) → chiếm 1..6 (`1111 1110 0000 0000 0000`); (2) Ghi B (5 block) → chiếm 7..11 (`1111 1111 1111 0000 0000`); (3) Xóa A → giải phóng 1..6 (`1000 0001 1111 0000 0000`); (4) Ghi C (8 block) → khoảng trống 1..6 chỉ có 6 block < 8 nên không đủ, C phải chiếm 12..19 (`1000 0001 1111 1111 1111`); (5) Xóa B → giải phóng 7..11. Kết quả cuối cùng: **`1000 0000 0000 1111 1111`** (D).\n📌 **Kiến thức liên quan:** Cấp phát liên tục đòi hỏi một vùng block liên tiếp đủ lớn, nên dễ gây phân mảnh ngoài (khoảng trống 6 block ở 1..6 bị bỏ trống dù tổng số block trống đủ).",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0053",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Vẽ 20 bit (bit 0 = `1` cho Root). Khi ghi file liên tục, tìm cụm bit `0` liên tiếp **đầu tiên** đủ độ dài; khi xóa file, trả các bit của file đó về `0`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Nối cột A và cột B với nhau:\nCột A:\n(1) Swapping\n(2) Thrashing\n(3) Disk scheduling\n(4) Buddy system\nCột B:\n(a) Giảm hiệu suất\n(b) C-SCAN/ Elevator\n(c) Quản lý bộ nhớ\n(d) Chuyển dữ liệu đến/đi ở đĩa",
      "options": [
        {
          "key": "A",
          "text": "1-d, 2-c, 3-a, 4-b"
        },
        {
          "key": "B",
          "text": "1-d, 2-a, 3-b, 4-c"
        },
        {
          "key": "C",
          "text": "1-c, 2-a, 3-b, 4-d"
        },
        {
          "key": "D",
          "text": "1-d, 2-b, 3-a, 4-d"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "`(1) Swapping` → `(d)` chuyển dữ liệu đến/đi ở đĩa; `(2) Thrashing` → `(a)` giảm hiệu suất nghiêm trọng; `(3) Disk scheduling` → `(b)` C-SCAN/Elevator; `(4) Buddy system` → `(c)` quản lý bộ nhớ.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0054",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "Ghép từng khái niệm: Swapping hoán đổi tiến trình với đĩa; Thrashing làm tụt hiệu suất do lỗi trang liên tục; C-SCAN/Elevator là lập lịch đĩa; Buddy system cấp phát bộ nhớ.",
      "extId": "disk_scheduling"
    },
    {
      "question": "File system management của Hệ điều hành sẽ làm gì khi lời gọi hệ thống OPEN được gọi?",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống write file."
        },
        {
          "key": "B",
          "text": "Hệ thống read file."
        },
        {
          "key": "C",
          "text": "Hệ thống seek file."
        },
        {
          "key": "D",
          "text": "Hệ thống nạp thuộc tính và danh sách địa chỉ đĩa của file vào bộ nhớ chính giúp dễ truy cập nhanh chóng sau lời gọi."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "`CREATE` dùng để khai báo tạo tập tin mới và gắn thuộc tính; còn `OPEN` tìm file và nạp thuộc tính + bảng địa chỉ khối đĩa vào bộ nhớ chính (bảng open-file) giúp các lệnh đọc/ghi kế tiếp không phải tra lại thư mục trên đĩa.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0055",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Phân biệt: `CREATE` báo hệ thống tạo file mới & thiết lập thuộc tính ban đầu; `OPEN` nạp thuộc tính và danh sách địa chỉ đĩa của file vào RAM để truy cập nhanh.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Đối với các thread cùng thuộc chung 1 tiến trình thì tài nguyên nào sau đây không được chia sẻ giữa các thread?",
      "options": [
        {
          "key": "A",
          "text": "Ngăn xếp (Stack)"
        },
        {
          "key": "B",
          "text": "Code"
        },
        {
          "key": "C",
          "text": "Dữ liệu (data)"
        },
        {
          "key": "D",
          "text": "Quản lý file"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Các thread trong cùng một tiến trình chia sẻ chung không gian địa chỉ (vùng **Code/Text**, vùng **Data/Heap**, và bảng **tệp đang mở**), nhưng mỗi thread bắt buộc phải có **Ngăn xếp (Stack)**, con trỏ lệnh (PC) và tập thanh ghi riêng để theo dõi lời gọi hàm và biến cục bộ độc lập.\n📌 **Kiến thức liên quan:** Theo Tanenbaum (MOS Ch.2), tài nguyên riêng của mỗi thread gồm: PC, Registers, Stack, State; tài nguyên dùng chung của tiến trình gồm: Address space, Global variables, Open files, Child processes, Signals.",
      "examSets": [
        "de_q"
      ],
      "sources": [
        "All_DeQ.txt"
      ],
      "id": "Q0056",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Giả sử rằng một đĩa cứng với 32 head, 65536 sector/side. Hỏi đĩa này có dung lượng bao nhiêu? (Mỗi sector = 512 byte)",
      "options": [
        {
          "key": "A",
          "text": "2GB"
        },
        {
          "key": "B",
          "text": "512MB"
        },
        {
          "key": "C",
          "text": "1GB"
        },
        {
          "key": "D",
          "text": "4GB"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mỗi head đọc/ghi trên 1 mặt đĩa (side), nên tổng số sector = `32 × 65,536`. Dung lượng đĩa:\n- `32 × 65,536 × 512 = 2^5 × 2^16 × 2^9 = 2^30 bytes = 1 GB` (chọn C).\n📌 **Kiến thức liên quan:** Cần phân biệt rõ đơn vị đề bài cho là `sector/track`, `sector/side` hay `sector/toàn bộ đĩa` để tránh nhân thừa hoặc thiếu số head/cylinder.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0057",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Mỗi head ứng với 1 mặt đĩa. Dung lượng = Số head × Số sector/mặt × 512 bytes (1 GB = 2^30 bytes, 1 MB = 2^20 bytes).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Giả sử trong hệ thống file của Linux, ta có cây thư mục sau:\n/\n|-- home\n|   |-- userx\n|       |-- Pictures\n|           |-- Dog\n|           |-- Cat\n|       |-- Documents\n|-- var\nNếu hiện tại thư mục hiện hành là /home/userx/Pictures/Cat, muốn đổi sang thư mục Dog thì câu lệnh nào sau đây là SAI?",
      "options": [
        {
          "key": "A",
          "text": "cd ~/Pictures/Dog"
        },
        {
          "key": "B",
          "text": "cd /Pictures/Dog"
        },
        {
          "key": "C",
          "text": "cd ../Dog"
        },
        {
          "key": "D",
          "text": "cd /home/userx/Pictures/Dog"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "`cd /Pictures/Dog` là **SAI** vì dấu `/` ở đầu chỉ đường dẫn tuyệt đối từ root (`/`), trong khi cây thư mục chỉ có `/home` và `/var` ở root (`Pictures` nằm trong `/home/userx`). Ba lệnh còn lại đều đúng: `cd ~/Pictures/Dog` (`~` trỏ về `/home/userx`), `cd ../Dog` (lên thư mục cha `Pictures` rồi vào `Dog`), và `cd /home/userx/Pictures/Dog` (đường dẫn tuyệt đối đúng).\n📌 **Kiến thức liên quan:** Phân biệt đường dẫn tuyệt đối (bắt đầu bằng `/`) và tương đối (`.`, `..`, `~`) trong Linux.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0058",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Giải pháp mutual-exclusion cho 2 tiến trình P0 và P1 dùng biến turn: P0 vào CS khi turn=0, P1 vào CS khi turn=1. Với đoạn mã của P1:\nwhile (turn != 1);  // chờ nếu không phải lượt của P1\nCS;                // vào CS\nturn = 0;          // chuyển lượt cho P0\nTiến trình nào sẽ vào CS trước (giả sử turn khởi tạo = 1)?",
      "options": [
        {
          "key": "A",
          "text": "P0 và P1 chờ mãi mãi bên ngoài CS"
        },
        {
          "key": "B",
          "text": "P0"
        },
        {
          "key": "C",
          "text": "Cả P0 và P1 đều vào CS"
        },
        {
          "key": "D",
          "text": "P1"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Với biến `turn` khởi tạo bằng `1`: điều kiện chờ của P1 là `while (turn != 1);` lập tức sai nên **P1** vượt qua vòng lặp và vào CS ngay lập tức. Trong khi đó, P0 bị kẹt ở `while (turn != 0);` cho đến khi P1 ra khỏi CS và gán `turn = 0`.\n📌 **Kiến thức liên quan:** Đây là giải pháp **Strict Alternation (luân phiên chặt)** — đảm bảo loại trừ tương hỗ nhưng vi phạm điều kiện Progress vì một tiến trình ngoài CS có thể chặn tiến trình kia.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0059",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Nhận xét nào sau đây là đúng?\nI. SRTF có thể dẫn tới starvation CPU\nII. Lập lịch preemptive có thể dẫn tới starvation CPU\nIII. RR cho thời gian phản hồi tốt hơn FCFS",
      "options": [
        {
          "key": "A",
          "text": "I, II và III"
        },
        {
          "key": "B",
          "text": "II và III"
        },
        {
          "key": "C",
          "text": "I"
        },
        {
          "key": "D",
          "text": "I và III"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cả 3 nhận xét đều đúng:\n- **I đúng**: SRTF luôn ưu tiên tiến trình có thời gian còn lại ngắn nhất nên tiến trình dài có thể bị đói CPU (starvation) nếu các tiến trình ngắn liên tục đến.\n- **II đúng**: Các thuật toán lập lịch preemptive (như SRTF, Preemptive Priority) có thể gây starvation cho tiến trình ưu tiên thấp hoặc dài.\n- **III đúng**: Round Robin chia sẻ CPU theo lượng tử thời gian nên mọi tiến trình đều sớm được phục vụ, cho thời gian phản hồi (response time) tốt hơn FCFS (vốn dễ bị hiệu ứng đoàn tàu — convoy effect).\n📌 **Kiến thức liên quan:** Kỹ thuật **Aging** (tăng dần độ ưu tiên theo thời gian chờ) được dùng để khắc phục starvation.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0060",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Khi kích thước trang (page) tăng thì vấn đề phân mảnh nội (internal fragmentation) sẽ:",
      "options": [
        {
          "key": "A",
          "text": "Không có đáp án phù hợp"
        },
        {
          "key": "B",
          "text": "Không thay đổi"
        },
        {
          "key": "C",
          "text": "Tăng"
        },
        {
          "key": "D",
          "text": "Giảm"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong phân trang, mỗi tiến trình lãng phí trung bình **1/2 kích thước trang** ở trang cuối cùng (phân mảnh nội). Do đó khi kích thước trang tăng, mức lãng phí trung bình này cũng **tăng** tỷ lệ thuận.\n📌 **Kiến thức liên quan:** Chọn kích thước trang là sự đánh đổi: trang nhỏ giảm phân mảnh nội nhưng làm bảng trang lớn hơn; trang lớn giảm kích thước bảng trang và tăng tỷ lệ TLB hit nhưng tăng phân mảnh nội.",
      "examSets": [
        "de_lh_cki1",
        "gg_form"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt",
        "GG_Form (1).txt"
      ],
      "id": "Q0061",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Một máy tính cung cấp 4 khung trang cho một chương trình. Chuỗi tham chiếu trang:\n0 2 1 3 2 0 1 3 4\nKhi tham chiếu trang 4 gây lỗi trang, trang nào sẽ bị thay thế nếu dùng LRU?",
      "options": [
        {
          "key": "A",
          "text": "Trang 2"
        },
        {
          "key": "B",
          "text": "Trang 0"
        },
        {
          "key": "C",
          "text": "Trang 3"
        },
        {
          "key": "D",
          "text": "Trang 1"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Xét 4 trang đang nằm trong khung trước khi lỗi trang (`... 2, 0, 1, 3`): trang `3` vừa dùng gần nhất, tiếp theo là `1`, `0`, còn **Trang 2** lâu chưa được truy cập nhất nên bị thay thế.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0062",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "LRU (Least Recently Used) thay thế trang có lần tham chiếu gần nhất nằm xa hiện tại nhất (lâu chưa được dùng nhất).",
      "extId": "page_replacement"
    },
    {
      "question": "Một máy tính có 65536 khung trang, kích thước mỗi khung là 4096 byte. Nếu đánh địa chỉ theo từ nhớ (1 từ = 8 byte) thì địa chỉ vật lý có bao nhiêu bit?",
      "options": [
        {
          "key": "A",
          "text": "25 bits"
        },
        {
          "key": "B",
          "text": "26 bits"
        },
        {
          "key": "C",
          "text": "27 bits"
        },
        {
          "key": "D",
          "text": "28 bits"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Có `65536 = 2^16` khung trang; mỗi khung `4096 B / 8 B = 512 = 2^9` từ nhớ. Tổng không gian vật lý = `2^16 × 2^9 = 2^25` từ nhớ → cần **25 bits** địa chỉ vật lý.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0063",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi tổng số đơn vị đánh địa chỉ (từ nhớ) ra lũy thừa của 2: `Số khung × (Kích thước khung ÷ Kích thước 1 từ)`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Sector 0 của đĩa cứng được gọi là ______. Nó dùng để boot máy tính.",
      "options": [
        {
          "key": "A",
          "text": "Boot block"
        },
        {
          "key": "B",
          "text": "Super block"
        },
        {
          "key": "C",
          "text": "Free block"
        },
        {
          "key": "D",
          "text": "Master Boot Record (MBR)"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Sector 0 của đĩa cứng là Master Boot Record (MBR, kích thước 512B, kết thúc bằng chữ ký 55AA), chứa đoạn mã khởi động (bootstrap) và bảng phân vùng (4 mục × 16B). Boot block là khối đầu của một phân vùng; Super block lưu siêu dữ liệu hệ thống file (như ext2/3/4).\n📌 **Kiến thức liên quan:** Khi bật nguồn, BIOS nạp MBR vào RAM và chuyển quyền điều khiển để tìm phân vùng Active.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0064",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Khi chuyển đổi giữa các tiến trình, phần nào sau đây KHÔNG cần lưu lại?",
      "options": [
        {
          "key": "A",
          "text": "Bộ đếm chương trình (Program counter)"
        },
        {
          "key": "B",
          "text": "Các thanh ghi"
        },
        {
          "key": "C",
          "text": "Bộ đệm TLB (Translation Lookaside Buffer)"
        },
        {
          "key": "D",
          "text": "Tất cả các ý kiến trên"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi chuyển đổi ngữ cảnh (context switch) giữa các tiến trình, HĐH phải lưu **Program Counter (PC)** và **các thanh ghi CPU** vào PCB để sau này khôi phục chạy tiếp. Riêng **TLB (Translation Lookaside Buffer)** là bộ đệm dịch địa chỉ phần cứng nên sẽ bị xóa/vô hiệu hóa (flush) hoặc phân biệt bằng thẻ ASID/PCID, không cần lưu lại vào PCB.\n📌 **Kiến thức liên quan:** Context switch là chi phí thuần túy (overhead); chuyển đổi giữa các thread cùng tiến trình nhanh hơn vì không cần đổi bảng trang hay flush TLB.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0065",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Khi chuyển ngữ cảnh (Context Switch) giữa hai tiến trình, HĐH phải lưu trạng thái thanh ghi CPU (PC, SP, PSW...), còn TLB/bộ đệm hay dữ liệu không cần lưu vào PCB.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Khi dùng bộ nhớ ảo, tăng dung lượng RAM thường cải thiện hiệu suất vì:",
      "options": [
        {
          "key": "A",
          "text": "RAM có dung lượng lớn hơn sẽ cho tốc độ nhanh hơn"
        },
        {
          "key": "B",
          "text": "Ít xảy ra lỗi trang (page fault) hơn"
        },
        {
          "key": "C",
          "text": "Ít xảy ra lỗi phân đoạn (segmentation fault) hơn"
        },
        {
          "key": "D",
          "text": "Bộ nhớ ảo tăng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Tăng dung lượng RAM đồng nghĩa với tăng số khung trang (page frame) vật lý có sẵn, giúp tiến trình giữ được nhiều trang hơn trong bộ nhớ chính ⇒ **giảm tần suất lỗi trang (page fault)** ⇒ giảm mạnh thời gian chờ đọc/ghi đĩa (swap I/O).\n📌 **Kiến thức liên quan:** Tốc độ truy xuất đĩa chậm hơn RAM hàng chục nghìn lần, nên giảm tỷ lệ page fault `p` làm giảm mạnh thời gian truy xuất hiệu dụng (EAT).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0066",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Để thực thi một system call ở chế độ user, các bước thực hiện theo thứ tự như thế nào?\n(1) System call được xác định và thực hiện\n(2) Put các tham số của system call vào stack\n(3) Trap/Ngắt xảy ra để chuyển từ chế độ user sang chế độ kernel\n(4) Sau khi hoàn tất, trở về user mode\n(5) Điều khiển được quay lại chương trình sau lời gọi system call",
      "options": [
        {
          "key": "A",
          "text": "2, 3, 1, 5, 4"
        },
        {
          "key": "B",
          "text": "3, 2, 1, 4, 5"
        },
        {
          "key": "C",
          "text": "2, 3, 1, 4, 5"
        },
        {
          "key": "D",
          "text": "1, 2, 3, 4, 5"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trình tự thực thi system call phải chuẩn bị tham số trước khi vào nhân: đẩy tham số vào stack (2) → trap chuyển từ user mode sang kernel mode (3) → kernel tra bảng và thực thi dịch vụ (1) → trở về user mode (4) → trả điều khiển cho tiến trình gọi (5).\n📌 **Kiến thức liên quan:** Mọi thao tác đặc quyền (đọc/ghi file, tạo tiến trình, cấp phát bộ nhớ) đều phải đi qua giao diện System Call.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0067",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Các yêu cầu truy xuất đĩa theo thứ tự 71, 147, 30, 4, 124, 23, 200, 76. Ban đầu ở cylinder 60. Theo SSTF (SSF), thứ tự phục vụ là:",
      "options": [
        {
          "key": "A",
          "text": "60, 71, 76, 30, 23, 4, 124, 147, 200"
        },
        {
          "key": "B",
          "text": "60, 30, 23, 4, 71, 76, 124, 147, 200"
        },
        {
          "key": "C",
          "text": "60, 71, 76, 124, 147, 200, 30, 23, 4"
        },
        {
          "key": "D",
          "text": "60, 71, 76, 124, 23, 4, 30, 147, 200"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán **SSTF / SSF** (Shortest Seek First) luôn chọn yêu cầu có khoảng cách cylinder gần vị trí đầu từ hiện tại nhất:\n- Từ `60`: gần nhất là `71` (|71−60|=11 < |30−60|=30) → **71**.\n- Từ `71`: gần nhất là `76` (5) → **76**.\n- Từ `76`: so sánh `30` (|30−76|=46) và `124` (|124−76|=48) → chọn **30**.\n- Từ `30` → **23** (7) → **4** (19) → **124** (120) → **147** (23) → **200** (53).\n⇒ Thứ tự: **60, 71, 76, 30, 23, 4, 124, 147, 200** (chọn A).\n📌 **Kiến thức liên quan:** SSTF giảm đáng kể tổng quãng đường di chuyển so với FCFS nhưng có nhược điểm là có thể gây bỏ đói (starvation) cho các yêu cầu ở xa.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0068",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SSTF: Ở mỗi bước, tính khoảng cách `|vị trí hiện tại − ứng viên|` và luôn chọn yêu cầu gần đầu từ nhất.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Phát biểu nào sau đây về thiết bị block là SAI? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Lưu trữ thông tin theo dãy các ký tự"
        },
        {
          "key": "B",
          "text": "Kích thước các block trong phạm vi từ 512 byte đến 64KB"
        },
        {
          "key": "C",
          "text": "Lệnh mức thấp thường là get, put"
        },
        {
          "key": "D",
          "text": "Có thể đọc/ghi trên từng block riêng biệt"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Đề hỏi phát biểu **SAI** về thiết bị **block**:\n- **A (Sai → Chọn)** & **C (Sai → Chọn):** Lưu trữ theo dãy ký tự liên tiếp và lệnh mức thấp `get`, `put` là đặc trưng của thiết bị **character**.\n- **B (Đúng)** & **D (Đúng):** Thiết bị block lưu thông tin theo khối kích thước cố định (512B – 64KB) và cho phép đọc/ghi độc lập từng block.\n📌 **Kiến thức liên quan:** Phân biệt Block device (đĩa cứng, USB: fixed-size block 512B–64KB, địa chỉ hóa, có `seek`) vs Character device (bàn phím, máy in: stream ký tự, `get`/`put`, không `seek`).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0069",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "CPU thường kiểm tra và phục vụ ngắt bằng cách:",
      "options": [
        {
          "key": "A",
          "text": "kiểm tra thanh ghi ngắt tại các khoảng thời gian cố định"
        },
        {
          "key": "B",
          "text": "kiểm tra sau khi kết thúc việc thực hiện câu lệnh hiện tại"
        },
        {
          "key": "C",
          "text": "kiểm tra ở cuối chu kỳ tìm nạp"
        },
        {
          "key": "D",
          "text": "ngay khi ngắt được đưa ra (ngay lập tức giữa chừng một lệnh)"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "CPU không ngắt ngang giữa chừng một câu lệnh máy mà kiểm tra cờ/thanh ghi ngắt ngay sau khi hoàn tất bước Execute của câu lệnh hiện tại, rồi mới lưu trạng thái (PC, PSW) để gọi trình phục vụ ngắt (ISR).\n📌 **Kiến thức liên quan:** Cơ chế này đảm bảo trạng thái thanh ghi và bộ nhớ luôn nhất quán trong mô hình xử lý ngắt (Interrupt-driven I/O).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0070",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Trong Bash, lệnh nào sau đây xóa được thư mục tên “Operating System”?",
      "options": [
        {
          "key": "A",
          "text": "rm -r \"Operating System\""
        },
        {
          "key": "B",
          "text": "rm -r Operating System"
        },
        {
          "key": "C",
          "text": "rm Operating System"
        },
        {
          "key": "D",
          "text": "rm -r Operating\\System"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Lệnh đúng là **`rm -r \"Operating System\"`** (A): cờ `-r` (recursive) bắt buộc để xóa thư mục cùng nội dung bên trong, và dấu ngoặc kép `\"...\"` giúp Bash hiểu khoảng trắng là một phần của tên thư mục. Phương án B/C tách thành 2 đối số `Operating` và `System`; phương án D (`Operating\\System`) thiếu dấu cách sau `\\` nên bị hiểu thành `OperatingSystem`.\n📌 **Kiến thức liên quan:** Trong Bash, tên file/thư mục có khoảng trắng phải đặt trong ngoặc kép `\"...\"`, ngoặc đơn `'...'` hoặc escape bằng `\\ ` (dấu gạch chéo ngược kèm khoảng trắng).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0071",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Cho 3 tiến trình: P1(AT=0,BT=5), P2(AT=1,BT=7), P3(AT=3,BT=4).\nThứ tự kết thúc theo FCFS và RR (q=2) là:",
      "options": [
        {
          "key": "A",
          "text": "FCFS: P1, P3, P2;   RR: P1, P3, P2"
        },
        {
          "key": "B",
          "text": "FCFS: P1, P2, P3;   RR: P1, P2, P3"
        },
        {
          "key": "C",
          "text": "FCFS: P1, P3, P2;   RR: P1, P2, P3"
        },
        {
          "key": "D",
          "text": "FCFS: P1, P2, P3;   RR: P1, P3, P2"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Tính từng thuật toán với `P1(AT=0, BT=5)`, `P2(AT=1, BT=7)`, `P3(AT=3, BT=4)`:\n- **FCFS**: `P1[0..5]` (xong ở 5) → `P2[5..12]` (xong ở 12) → `P3[12..16]` (xong ở 16). Thứ tự kết thúc: **P1, P2, P3**.\n- **RR (q=2)**: `P1[0..2]` (còn 3; P2 đến ở 1) → `P2[2..4]` (còn 5; P3 đến ở 3) → `P1[4..6]` (còn 1) → `P3[6..8]` (còn 2) → `P2[8..10]` (còn 3) → `P1[10..11]` (**P1 xong ở 11**) → `P3[11..13]` (**P3 xong ở 13**) → `P2[13..16]` (**P2 xong ở 16**). Thứ tự kết thúc: **P1, P3, P2**.\n📌 **Kiến thức liên quan:** Trong RR, tiến trình mới đến ở thời điểm `t` được xếp vào cuối hàng đợi Ready trước khi tiến trình hết quantum tại cùng thời điểm (hoặc ngay trong lát cắt đó) quay lại hàng đợi.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0072",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Thiết bị nào sau đây yêu cầu device driver như một “translator” giữa phần cứng và ứng dụng/HĐH?",
      "options": [
        {
          "key": "A",
          "text": "Register"
        },
        {
          "key": "B",
          "text": "Cache"
        },
        {
          "key": "C",
          "text": "RAM"
        },
        {
          "key": "D",
          "text": "Disk"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "**Disk (Đĩa cứng)** là thiết bị ngoại vi I/O nên cần **device driver** đóng vai trò bộ phiên dịch (translator) giữa các lệnh chuẩn của HĐH và các thanh ghi/tín hiệu đặc thù của phần cứng điều khiển đĩa. Ngược lại, **Register, Cache và RAM** được CPU truy cập trực tiếp qua bus bộ nhớ/nội bộ mà không cần device driver.\n📌 **Kiến thức liên quan:** Device driver nằm ở tầng thứ 2 trong 4 lớp phần mềm I/O (ngay trên Interrupt Handler), là nơi duy nhất trong HĐH hiểu chi tiết thanh ghi phần cứng của từng thiết bị.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0073",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Lớp nào trong 4 lớp phần mềm Vào/Ra thực hiện “Kiểm tra user có được phép sử dụng thiết bị”?",
      "options": [
        {
          "key": "A",
          "text": "Phần mềm mức người dùng"
        },
        {
          "key": "B",
          "text": "Điều khiển ngắt (interrupt handler)"
        },
        {
          "key": "C",
          "text": "Driver thiết bị"
        },
        {
          "key": "D",
          "text": "Phần mềm độc lập với thiết bị (device-independent I/O software)"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Việc kiểm tra quyền truy cập (bảo vệ — protection), đặt tên thiết bị thống nhất, định kích thước khối, quản lý bộ đệm (buffering) và cấp phát thiết bị thuộc trách nhiệm của lớp **Phần mềm độc lập với thiết bị (Device-Independent I/O Software)** (chọn D).\n📌 **Kiến thức liên quan:** 4 lớp phần mềm I/O (từ thấp lên cao): (1) Interrupt handlers → (2) Device drivers → (3) Device-independent I/O software (naming, protection, buffering, error reporting) → (4) User-space I/O software (thư viện C, spooling).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0074",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Lớp driver của phần mềm Vào/Ra thực hiện các chức năng:",
      "options": [
        {
          "key": "A",
          "text": "Định khối, định bộ đệm, đặt tên, bảo vệ"
        },
        {
          "key": "B",
          "text": "Thiết lập các thanh ghi điều khiển, kiểm tra trạng thái thiết bị, kiểm tra kết quả"
        },
        {
          "key": "C",
          "text": "Thực hiện các lời gọi Vào/Ra ở mức người dùng"
        },
        {
          "key": "D",
          "text": "Tất cả đều đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Device driver** làm việc trực tiếp với bộ điều khiển phần cứng: chuyển yêu cầu trừu tượng thành lệnh cụ thể, **thiết lập các thanh ghi điều khiển**, kiểm tra trạng thái thiết bị và kiểm tra kết quả sau khi thực hiện (chọn B). Định khối/bộ đệm/đặt tên/bảo vệ thuộc lớp độc lập thiết bị; lời gọi I/O mức người dùng thuộc lớp user-space.\n📌 **Kiến thức liên quan:** 4 lớp phần mềm I/O: Interrupt handlers ↔ Device drivers (thanh ghi phần cứng) ↔ Device-independent I/O software ↔ User-space I/O software.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0075",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Bit Modified (M) trong bảng trang nhằm mục đích:",
      "options": [
        {
          "key": "A",
          "text": "Cấp phát động bộ nhớ"
        },
        {
          "key": "B",
          "text": "Giảm thời gian thay thế trang khi lỗi trang xảy ra (biết trang “bẩn” cần ghi ra đĩa)"
        },
        {
          "key": "C",
          "text": "Thực thi thuật toán thay thế trang FIFO"
        },
        {
          "key": "D",
          "text": "Đánh dấu trang khi có bất kì thao tác tham chiếu đến trang"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Bit **Modified (M / Dirty bit)** cho biết trang đã bị ghi sửa hay chưa. Khi lỗi trang cần thay trang, nếu M = 0 (trang sạch) thì HĐH bỏ qua bước ghi ngược trang ra đĩa, giúp **giảm đáng kể thời gian thay thế trang**.\n📌 **Kiến thức liên quan:** Bit R đánh dấu mọi lần tham chiếu; bit P/A xác định trang có trong RAM hay không.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0076",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Các trang nạp vào bộ nhớ theo thứ tự A B C D E F G H, bit R lần lượt: 1 1 0 1 1 0 1 1.\nNếu lỗi trang xảy ra, trang nào bị thay thế theo Second Chance?",
      "options": [
        {
          "key": "A",
          "text": "Trang D"
        },
        {
          "key": "B",
          "text": "Trang B"
        },
        {
          "key": "C",
          "text": "Trang C"
        },
        {
          "key": "D",
          "text": "Trang A"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Dãy bit R theo thứ tự nạp là `11011011`: các trang đầu có `R = 1` lần lượt được hạ xuống `R = 0` và đưa về cuối hàng đợi; trang đầu tiên có `R = 0` ngay khi xét tới là vị trí thứ 3 (`C`) → Đáp án: **Trang C**.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0077",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Duyệt lần lượt từ trang đầu hàng đợi FIFO: nếu `R = 1` thì đặt lại `R = 0` và chuyển xuống cuối hàng đợi (tha mạng); trang **đầu tiên** gặp có `R = 0` sẽ bị thay thế.",
      "extId": "page_replacement"
    },
    {
      "question": "Một tiến trình đang chạy ở user mode và gọi dịch vụ HĐH cần thực thi ______ để chuyển điều khiển sang HĐH.",
      "options": [
        {
          "key": "A",
          "text": "Chuyển đổi (switching)"
        },
        {
          "key": "B",
          "text": "Một system call"
        },
        {
          "key": "C",
          "text": "Một lệnh trap (software interrupt)"
        },
        {
          "key": "D",
          "text": "Một ngắt hoặc một lệnh trap"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi tiến trình ở User mode chủ động gọi dịch vụ của HĐH (system call), CPU phải thực thi lệnh `trap` (ngắt mềm / software interrupt) để chuyển sang Kernel mode một cách đồng bộ. (Ngắt cứng `interrupt` phát sinh bất đồng bộ từ thiết bị I/O hoặc timer, không phải lệnh do tiến trình gọi dịch vụ thực thi).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0078",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "HĐH dùng FAT32 để quản lý file trên đĩa. Nếu kích thước block là 4KB, dung lượng đĩa (theo giả thiết 2^32 block) có thể lên đến:",
      "options": [
        {
          "key": "A",
          "text": "16TB"
        },
        {
          "key": "B",
          "text": "32TB"
        },
        {
          "key": "C",
          "text": "8TB"
        },
        {
          "key": "D",
          "text": "4TB"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo công thức đề thi: 2^32 cluster × 4KB (2^12 B) = 2^44 bytes = 16 TB. (Lưu ý thực tế FAT32 dùng 28 bit hiệu dụng nên ~1 TB).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0079",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Trong các đề thi học phần, công thức quy ước tính theo số phần tử tối đa của 32 bit địa chỉ cluster: 2^32 × kích thước 1 block (2^40 = 1TB).",
      "extId": "fat_system_details"
    },
    {
      "question": "Trong bộ nhớ ảo, bit Reference (R) được sử dụng trong thuật toán thay thế trang nào? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Optimal"
        },
        {
          "key": "B",
          "text": "NRU (Second Chance mở rộng)"
        },
        {
          "key": "C",
          "text": "FIFO"
        },
        {
          "key": "D",
          "text": "Second Chance"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Bit **Reference (R)** được dùng trong **NRU** (phân 4 lớp theo R và M) và **Second Chance** (cho cơ hội thứ hai khi R = 1). FIFO chỉ dùng thời điểm nạp, Optimal dùng thông tin tương lai.\n📌 **Kiến thức liên quan:** Ngoài NRU và Second Chance, bit R còn được dùng trong Clock, Aging và WSClock.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0080",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": true,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Tiến trình A có 4 threads, tiến trình B có 3 threads; local scheduling; quantum=50ms; mỗi thread chạy 10ms/CPU burst.\nThứ tự lập lịch threads ở mức user đúng là (chọn đáp án đúng nhất):",
      "options": [
        {
          "key": "A",
          "text": "A1, A2, A3, A4, A1, B1, B2, B3, B1, B2, A1, A2, …"
        },
        {
          "key": "B",
          "text": "B1, A1, B2, A2, B3, A3, B1, A4, B2, A2, …"
        },
        {
          "key": "C",
          "text": "A1, B1, A2, B2, A3, B3, A4, B1, A2, B2, …"
        },
        {
          "key": "D",
          "text": "B1, B2, B3, B1, B2, A1, A2, A3, A4, A1, …"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Với **Local scheduling** (lập lịch cục bộ cho user-level threads), kernel cấp cả lượng tử `50ms` cho một tiến trình; thư viện thread bên trong tiến trình đó mới chia tiếp mỗi đợt `10ms/CPU burst` (tức **5 lượt thread liên tiếp thuộc cùng 1 tiến trình** trước khi chuyển sang tiến trình kia, loại bỏ B và C vốn đan xen kiểu Global scheduling). Nếu A được cấp CPU trước thì chạy `A1, A2, A3, A4, A1` rồi đến B chạy `B1, B2, B3, B1, B2` (chọn A). *(Lưu ý thêm: ở bản câu hỏi chọn nhiều đáp án trên LMS thì cả A và D [trường hợp B chạy trước] đều hợp lệ; mặt khác về lý thuyết chặt chẽ, ở chu kỳ 50ms thứ hai của A, bộ lập lịch vòng tròn của A sẽ tiếp tục từ `A2, A3...`)*.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0081",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Phát biểu nào về data segment là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Data segment đơn thuần chỉ là read-only"
        },
        {
          "key": "B",
          "text": "Data segment không thể swap ra đĩa"
        },
        {
          "key": "C",
          "text": "Data segment không thể tăng kích thước"
        },
        {
          "key": "D",
          "text": "Data segment chứa các biến toàn cục/tĩnh, string, array và các dữ liệu khác của chương trình"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Data segment dùng để lưu các biến toàn cục, biến tĩnh (static), chuỗi hằng, mảng và dữ liệu của chương trình; nó cho phép đọc/ghi, có thể mở rộng (qua sbrk/brk ở phần heap liền kề) và có thể bị swap ra đĩa khi thiếu RAM. Các ý A, B, C đều sai.\n📌 **Kiến thức liên quan:** Trong không gian địa chỉ tiến trình, Text segment là read-only còn Data/Heap/Stack là read-write.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0082",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vùng nhớ tiến trình: Text segment chứa mã lệnh thực thi (read-only, kích thước cố định); Data segment chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể tăng/swap).",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Magic number trong header của file thực thi nhằm để ____ và ____ (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Xác định file có thể thực thi / đúng định dạng"
        },
        {
          "key": "B",
          "text": "Kiểm tra các thuộc tính của file"
        },
        {
          "key": "C",
          "text": "Ngăn chặn việc thực thi ngẫu nhiên tệp không đúng định dạng"
        },
        {
          "key": "D",
          "text": "Cung cấp phương thức truy cập file"
        }
      ],
      "correct": [
        "A",
        "C"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch. 4), phần đầu (header) của tập tin thực thi (như ELF trên Linux, PE trên Windows) bắt đầu bằng **magic number** gồm hai mục đích: **(A) xác định file là file thực thi đúng định dạng** và **(C) ngăn chặn việc thực thi ngẫu nhiên một file không đúng định dạng**.\n📌 **Kiến thức liên quan:** Các hệ điều hành UNIX/Linux nhận diện loại file thực thi dựa vào magic number ở đầu file (ví dụ `0x7F 'E' 'L' 'F'` cho ELF, `#!` cho script) chứ không chỉ dựa vào phần mở rộng tên file.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0083",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": true,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Máy tính có địa chỉ ảo 48 bits, kích thước trang 8KB. Số trang ảo là:",
      "options": [
        {
          "key": "A",
          "text": "2^35"
        },
        {
          "key": "B",
          "text": "2^32"
        },
        {
          "key": "C",
          "text": "2^13"
        },
        {
          "key": "D",
          "text": "2^48"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Không gian địa chỉ ảo = 2^48. Kích thước 1 trang = 8KB = 2^13 B (offset = 13 bit). Vậy số trang ảo = 2^48 / 2^13 = 2^35.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0084",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi kích thước 1 trang về lũy thừa của 2 (số bit offset = log2(kích thước trang)). Số trang ảo = 2^(số bit địa chỉ ảo − số bit offset).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Bitmap ban đầu: 1000 0000 0000 0000 0000 (block 0 dùng cho root directory). Cấp phát liên tục, luôn chọn block bắt đầu free nhỏ nhất.\nLần lượt: ghi file A (6 block), ghi file B (5 block), xóa file A, ghi file C (8 block), xóa file B.\nBitmap cuối cùng là:",
      "options": [
        {
          "key": "A",
          "text": "1111 1110 0000 1111 1111"
        },
        {
          "key": "B",
          "text": "1111 1110 0000 1100 0000"
        },
        {
          "key": "C",
          "text": "1111 1100 0000 1111 1111"
        },
        {
          "key": "D",
          "text": "1000 0000 0000 1111 1111"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ban đầu: `1` + 19 số `0`. Ghi A(6) → bit 1..6; ghi B(5) → bit 7..11; xóa A → bit 1..6 trống (chỉ 6 ô, không đủ cho C=8!); ghi C(8) → bit 12..19; xóa B → bit 7..11 về 0. Kết quả: **1000 0000 0000 1111 1111**.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0085",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Vẽ 20 bit (bit 0 = `1` cho Root). Khi ghi file liên tục, tìm cụm bit `0` liên tiếp **đầu tiên** đủ độ dài; khi xóa file, trả các bit của file đó về `0`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Allocation unit = 4 byte, bộ nhớ 32n bits. Mỗi unit cần 1 bit trong bitmap. Bitmap cần bao nhiêu bộ nhớ (tính theo n)?",
      "options": [
        {
          "key": "A",
          "text": "n"
        },
        {
          "key": "B",
          "text": "1/32 n"
        },
        {
          "key": "C",
          "text": "8n"
        },
        {
          "key": "D",
          "text": "1/8 n"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "1 allocation unit = 4 byte = 32 bit được đại diện bởi 1 bit trong bitmap → kích thước bitmap chiếm 1/32 tổng bộ nhớ. (Nếu bộ nhớ 32n bit thì có n đơn vị cấp phát nên bitmap dài n bit = 1/32 bộ nhớ; phương án B '1/32 n' trong đề gốc là cách viết rút gọn '1/32 bộ nhớ').",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0086",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Lệnh format mức cao (high-level format) trên mỗi partition nhằm mục đích:",
      "options": [
        {
          "key": "A",
          "text": "Tạo cấu trúc hệ thống file (boot block, root directory, free-space structure…)"
        },
        {
          "key": "B",
          "text": "Định dạng track/sector vật lý (low-level format)"
        },
        {
          "key": "C",
          "text": "Đọc boot sector từ partition và chạy nó"
        },
        {
          "key": "D",
          "text": "Định dạng số cylinder và số sector"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Format mức cao (high-level format)** được thực hiện trên từng partition để khởi tạo cấu trúc logic của hệ thống tập tin: ghi boot block, cấu trúc quản lý không gian trống (FAT/bitmap), thư mục gốc (root directory) và hệ thống tập tin trống. (B và D là format mức thấp — low-level format; C là thao tác nạp hệ điều hành của MBR).\n📌 **Kiến thức liên quan:** Quy trình chuẩn bị đĩa cứng gồm 3 bước theo thứ tự: Low-level format (tạo track/sector) → Partitioning (chia phân vùng, ghi MBR) → High-level format (tạo File System trên từng phân vùng).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0087",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Không gian địa chỉ ảo 2^32 byte, trang 4KB, bảng trang 2 mức: 10 bit mức 1, 10 bit mức 2, 12 bit offset.\nVới địa chỉ ảo 0x00804005 (hệ 16), PT1, PT2, offset (hệ 10) là:",
      "options": [
        {
          "key": "A",
          "text": "PT1=2; PT2=4; offset=5"
        },
        {
          "key": "B",
          "text": "PT1=10; PT2=8; offset=5"
        },
        {
          "key": "C",
          "text": "PT1=2; PT2=8; offset=5"
        },
        {
          "key": "D",
          "text": "PT1=8; PT2=4; offset=5"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đổi `0x00804005` sang nhị phân 32 bit và tách `[10 bit PT1 | 10 bit PT2 | 12 bit offset]`:\n`0000 0000 10 | 00 0000 0100 | 0000 0000 0101`\n- PT1 = `0000000010`₂ = **2**\n- PT2 = `0000000100`₂ = **4**\n- offset = `000000000101`₂ = **5**\n📌 **Kiến thức liên quan:** Bảng trang 2 mức giúp tiết kiệm RAM vì không cần cấp phát bảng trang mức 2 cho các vùng địa chỉ ảo chưa sử dụng.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0088",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Đổi địa chỉ hex thành chuỗi nhị phân 32 bit, rồi tách từ trái sang phải theo đúng số bit của PT1, PT2 và offset (offset = log2(kích thước trang)). Mẹo: 1 chữ số hex = 4 bit!",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Máy tính có địa chỉ ảo 16 bits, dùng bảng trang; địa chỉ ảo vào: 1001 0000 0000 0100.\nKết quả sẽ là:\n\nBảng trang một mức (16 bit địa chỉ ảo → 15 bit địa chỉ vật lý):\nVirtual page | Page frame number | P/A\n0            | 010               | 1\n1            | 011               | 1\n2            | 100               | 1\n3..14        | 000               | 0\n15           | 111               | 1",
      "options": [
        {
          "key": "A",
          "text": "110 0000 0000 0100"
        },
        {
          "key": "B",
          "text": "011 0000 0000 0100"
        },
        {
          "key": "C",
          "text": "001 0000 0000 0100"
        },
        {
          "key": "D",
          "text": "Lỗi trang (page fault)"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Bảng trang có 16 trang ảo (0..15) ⇒ 4 bit đầu là số hiệu trang ảo (VPN), 12 bit sau là offset. Địa chỉ ảo `1001 0000 0000 0100` có VPN = `1001`₂ = **9**. Tra bảng: trang 9 có bit `P/A = 0` (vắng mặt trong RAM) ⇒ phát sinh **Lỗi trang (page fault)**.\n📌 **Kiến thức liên quan:** Chỉ khi `P/A = 1`, MMU mới ghép `Page frame number` (3 bit) với `offset` (12 bit) để tạo địa chỉ vật lý 15 bit.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0089",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Cho bảng trang, nếu CPU cố write lên trang ảo 25 (protection = R X) thì:",
      "options": [
        {
          "key": "A",
          "text": "Khung trang 45 sẽ được tham chiếu"
        },
        {
          "key": "B",
          "text": "Khung trang 45 sẽ được chỉnh sửa"
        },
        {
          "key": "C",
          "text": "Lệnh bảo vệ trang sinh ra (protection fault)"
        },
        {
          "key": "D",
          "text": "Lỗi trang xảy ra"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trang ảo 25 đang hợp lệ trong bộ nhớ nhưng chỉ có quyền `R X` (Read & Execute — chỉ đọc và thực thi, không có quyền Write). Khi CPU thực hiện lệnh ghi (`write`), MMU phát sinh **lỗi bảo vệ trang (protection fault)**.\n📌 **Kiến thức liên quan:** Phân biệt Protection Fault (vi phạm quyền R/W/X) với Page Fault (trang có bit P/A = 0, chưa nạp vào RAM).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0090",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Phương pháp nào được sử dụng để quản lý các block free trên đĩa?",
      "options": [
        {
          "key": "A",
          "text": "Danh sách liên kết"
        },
        {
          "key": "B",
          "text": "Bitmap"
        },
        {
          "key": "C",
          "text": "Danh sách liên kết và bitmap"
        },
        {
          "key": "D",
          "text": "Tất cả đều sai"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch. 4.4.2), hai phương pháp phổ biến để quản lý các khối đĩa trống (free blocks) là **Danh sách liên kết (Linked list of disk blocks)** và **Bitmap (Bit vector)** → chọn **C**.\n📌 **Kiến thức liên quan:** Bitmap dùng 1 bit/block (tốn không gian cố định tỉ lệ với dung lượng đĩa, tìm chuỗi block liên tiếp nhanh); Linked list lưu địa chỉ các block trống ngay trong các block trống (không tốn thêm không gian khi đĩa đầy).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0091",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Đĩa cứng có 16 head, 16384 sector/toàn bộ đĩa, mỗi sector 512 byte. Dung lượng đĩa là:",
      "options": [
        {
          "key": "A",
          "text": "32MB"
        },
        {
          "key": "B",
          "text": "128MB"
        },
        {
          "key": "C",
          "text": "64MB"
        },
        {
          "key": "D",
          "text": "8MB"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đề bài ghi rõ 16384 sector trên *toàn bộ đĩa* (không phải mỗi head/side). Do đó dung lượng = 16384 × 512 byte = 8,388,608 byte = 8 MB.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0092",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Chú ý đề đã cho tổng số sector trên *toàn bộ đĩa* (không nhân thêm số head). Dung lượng = Tổng sector × Bytes/sector.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Có 32 khung trang, mỗi khung = 2048 words. Địa chỉ vật lý có bao nhiêu bit?",
      "options": [
        {
          "key": "A",
          "text": "14 bits"
        },
        {
          "key": "B",
          "text": "15 bits"
        },
        {
          "key": "C",
          "text": "16 bits"
        },
        {
          "key": "D",
          "text": "17 bits"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Có `32 = 2^5` khung trang, mỗi khung `2048 = 2^11` words → tổng `2^5 × 2^11 = 2^16` words → địa chỉ vật lý cần **16 bits**.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0093",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Số bit địa chỉ vật lý (theo word) = `log2(Số khung trang) + log2(Số word mỗi khung)`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Đồng bộ hóa giữa các tiến trình nhằm mục đích: (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Đảm bảo quyền truy xuất độc lập tới đoạn chương trình/vùng nhớ dùng chung (mutual exclusion)"
        },
        {
          "key": "B",
          "text": "Phối hợp giữa các tiến trình để hoàn tất tác vụ"
        },
        {
          "key": "C",
          "text": "Chia sẻ tài nguyên phần cứng một cách đúng đắn"
        },
        {
          "key": "D",
          "text": "Tất cả đều sai"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Đồng bộ hóa tiến trình (Process Synchronization) nhằm cả 3 mục đích: đảm bảo truy xuất độc quyền vào vùng găng/vùng nhớ dùng chung (**A** — mutual exclusion), phối hợp thứ tự thực thi giữa các tiến trình hợp tác để hoàn tất tác vụ (**B**), và chia sẻ tài nguyên phần cứng/phần mềm an toàn, tránh race condition (**C**).\n📌 **Kiến thức liên quan:** Đồng bộ tiến trình giải quyết 2 bài toán cốt lõi: loại trừ tương hỗ (Mutual Exclusion) và phối hợp thứ tự (Ordering/Coordination).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0094",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Có 5 tiến trình có thời gian CPU burst lần lượt: 10, 6, 5, 8, 15 (ms). Thứ tự nào cho thời gian chờ trung bình nhỏ nhất?",
      "options": [
        {
          "key": "A",
          "text": "10, 6, 5, 8, 15"
        },
        {
          "key": "B",
          "text": "10, 8, 5, 6, 15"
        },
        {
          "key": "C",
          "text": "15, 8, 5, 6, 10"
        },
        {
          "key": "D",
          "text": "5, 6, 8, 10, 15"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo định lý tối ưu của **Shortest Job First (SJF)**, khi các tiến trình sẵn sàng cùng lúc, xếp theo thứ tự CPU burst tăng dần `5, 6, 8, 10, 15` cho thời gian chờ trung bình nhỏ nhất: `(0 + 5 + 11 + 19 + 29) / 5 = 64 / 5 = 12.8 ms`.\n📌 **Kiến thức liên quan:** SJF (non-preemptive) và SRTF (preemptive) là hai thuật toán cho thời gian chờ trung bình tối ưu nhất.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0095",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Định lý SJF (Shortest Job First): Sắp xếp các tiến trình theo thời gian CPU burst **tăng dần** luôn cho thời gian chờ trung bình nhỏ nhất.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Để đọc file, MS-DOS trước tiên cần mở ____ để lần theo đường dẫn và tìm file.",
      "options": [
        {
          "key": "A",
          "text": "Thư mục (directory)"
        },
        {
          "key": "B",
          "text": "System program"
        },
        {
          "key": "C",
          "text": "System environment"
        },
        {
          "key": "D",
          "text": "Tất cả đều sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Để đọc một tập tin, hệ điều hành (như MS-DOS) trước tiên phải mở **thư mục (directory)** để lần theo đường dẫn, tra cứu tên tập tin và lấy thông tin ánh xạ sang vị trí lưu trữ trên đĩa (như cluster đầu tiên trong FAT).\n📌 **Kiến thức liên quan:** Trình tự truy cập file trong MS-DOS/FAT là: **Thư mục (Root/Subdir) → Bảng FAT → Vùng dữ liệu (Data area)**.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0096",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "____ là các file đặc biệt chứa danh sách tên file và các thuộc tính của nó.",
      "options": [
        {
          "key": "A",
          "text": "Thư mục (directory)"
        },
        {
          "key": "B",
          "text": "File dữ liệu"
        },
        {
          "key": "C",
          "text": "File cơ sở dữ liệu"
        },
        {
          "key": "D",
          "text": "Chương trình"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Thư mục (directory)** bản chất là một loại tập tin đặc biệt chứa danh sách các mục (directory entries) ánh xạ tên tập tin tới thuộc tính và địa chỉ lưu trữ của tập tin đó trên đĩa.\n📌 **Kiến thức liên quan:** Trong UNIX/Linux và nhiều HĐH, có 4 loại tập tin chính: tập tin thường (regular), thư mục (directory), tập tin thiết bị ký tự (character special), và tập tin thiết bị khối (block special).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0097",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Phát biểu nào sau đây về tiến trình (process) là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Một chương trình trên đĩa"
        },
        {
          "key": "B",
          "text": "Một chương trình đang thực thi"
        },
        {
          "key": "C",
          "text": "Một chương trình trên đĩa và trong bộ nhớ"
        },
        {
          "key": "D",
          "text": "Một đoạn mã nguồn"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Tiến trình (Process)** là một **chương trình đang thực thi** (thực thể động), bao gồm mã lệnh, dữ liệu, stack, heap, con trỏ lệnh PC, thanh ghi và PCB. Ngược lại, một chương trình lưu trên đĩa hay mã nguồn chỉ là thực thể tĩnh.\n📌 **Kiến thức liên quan:** Nhiều tiến trình có thể cùng chạy từ một chương trình duy nhất trên đĩa nhưng có không gian dữ liệu và trạng thái thực thi riêng biệt.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0098",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Thuật toán nào là thuật toán lập lịch preemptive?",
      "options": [
        {
          "key": "A",
          "text": "Round Robin"
        },
        {
          "key": "B",
          "text": "Khác"
        },
        {
          "key": "C",
          "text": "Shortest Job First (non-preemptive)"
        },
        {
          "key": "D",
          "text": "FCFS (non-preemptive)"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Round Robin (RR)** là thuật toán lập lịch **preemptive** (không độc quyền / có trưng dụng): khi tiến trình đang chạy dùng hết lượng tử thời gian (time quantum), ngắt đồng hồ sẽ thu hồi CPU để chuyển cho tiến trình tiếp theo. FCFS và SJF bản chuẩn là non-preemptive.\n📌 **Kiến thức liên quan:** Các thuật toán preemptive phổ biến gồm Round Robin, SRTF (SJF preemptive), Preemptive Priority và Multilevel Feedback Queue.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0099",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Hệ điều hành trên các máy tính mainframe có 3 loại dịch vụ:",
      "options": [
        {
          "key": "A",
          "text": "Transaction processing, batch, time-sharing"
        },
        {
          "key": "B",
          "text": "Real-time, batch, time-sharing"
        },
        {
          "key": "C",
          "text": "Real-time, time-sharing, protection"
        },
        {
          "key": "D",
          "text": "Batch, time-sharing, scheduler"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo Tanenbaum (Modern Operating Systems, mục 1.4.1), hệ điều hành máy tính lớn (Mainframe OS) cung cấp 3 loại dịch vụ chính: xử lý theo lô (Batch), xử lý giao dịch (Transaction processing) và chia sẻ thời gian (Time-sharing).\n📌 **Kiến thức liên quan:** Mainframe tập trung tối ưu hóa năng lực I/O khổng lồ cho ngân hàng, hàng không và doanh nghiệp lớn, khác với Real-time OS chuyên về ràng buộc thời gian thực.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0100",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Điều kiện deadlock nào tương ứng với mô tả: “một tài nguyên tại một thời điểm chỉ có thể được cấp cho một tiến trình”?",
      "options": [
        {
          "key": "A",
          "text": "Resource holding (hold-and-wait)"
        },
        {
          "key": "B",
          "text": "Mutual exclusion"
        },
        {
          "key": "C",
          "text": "Circular wait"
        },
        {
          "key": "D",
          "text": "No preemption"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Điều kiện loại trừ tương hỗ (Mutual Exclusion) phát biểu rằng mỗi tài nguyên tại một thời điểm chỉ có thể được cấp phát cho đúng một tiến trình (không thể chia sẻ đồng thời). Các điều kiện khác gồm: Hold-and-Wait (giữ và chờ thêm), No Preemption (không thu hồi cưỡng bức) và Circular Wait (chờ đợi vòng tròn).\n📌 **Kiến thức liên quan:** Bế tắc (Deadlock) chỉ xảy ra khi đồng thời thỏa mãn cả 4 điều kiện Coffman.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0101",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_core"
    },
    {
      "question": "Khi nào một tiến trình được tạo lập? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Shutdown hệ thống"
        },
        {
          "key": "B",
          "text": "Một user yêu cầu tạo ra tiến trình mới"
        },
        {
          "key": "C",
          "text": "Hoàn thành công việc xử lý lô / một job mới được nạp"
        },
        {
          "key": "D",
          "text": "Một tiến trình đang chạy tạo tiến trình con (thực hiện system call tạo tiến trình)"
        }
      ],
      "correct": [
        "B",
        "C",
        "D"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch.2), có 4 sự kiện chính tạo lập tiến trình mới: (1) Khởi tạo hệ thống (boot), (2) Một tiến trình đang chạy gọi system call tạo tiến trình con như `fork()` (**D**), (3) Người dùng yêu cầu chạy chương trình/tạo tiến trình mới (**B**), và (4) Khởi tạo một công việc xử lý lô (batch job) mới (**C**). **Shutdown hệ thống** (A) là tắt/kết thúc tiến trình, không phải tạo lập.\n📌 **Kiến thức liên quan:** Trong UNIX/Linux, tiến trình mới được tạo qua `fork()` (tạo bản sao tiến trình cha) thường kết hợp `exec()` để nạp chương trình mới.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0102",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": true,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "Hàng đợi đĩa: 171, 47, 126, 4, 124, 23, 500, 76. Đầu từ bắt đầu ở cylinder 50.\nTheo thuật toán Elevator (SCAN, hướng tăng trước), thứ tự phục vụ là:",
      "options": [
        {
          "key": "A",
          "text": "50, 76, 124, 126, 171, 500, 47, 23, 4"
        },
        {
          "key": "B",
          "text": "50, 47, 23, 4, 76, 124, 126, 171, 500"
        },
        {
          "key": "C",
          "text": "50, 47, 23, 76, 124, 126, 171, 4, 500"
        },
        {
          "key": "D",
          "text": "50, 47, 76, 23, 4, 124, 126, 171, 500"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Sắp xếp hàng đợi: `4, 23, 47, [50], 76, 124, 126, 171, 500`. Với thuật toán **Elevator (SCAN/LOOK)** bắt đầu ở `50`, hướng tăng dần (UP) trước:\n- Chiều UP: `50 → 76 → 124 → 126 → 171 → 500`.\n- Đảo chiều DOWN: `500 → 47 → 23 → 4`.\n⇒ Thứ tự phục vụ: **50, 76, 124, 126, 171, 500, 47, 23, 4** (chọn A).\n📌 **Kiến thức liên quan:** Elevator (SCAN) phục vụ mọi yêu cầu trên đường đi theo một chiều rồi mới đảo chiều, cân bằng tốt giữa thời gian seek và tính công bằng.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0103",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Bộ điều khiển đĩa mềm dùng lệnh RECALIBRATE để:",
      "options": [
        {
          "key": "A",
          "text": "Kiểm tra lỗi"
        },
        {
          "key": "B",
          "text": "Di chuyển đầu đọc/ghi và đặt lại cylinder về số 0"
        },
        {
          "key": "C",
          "text": "Thực thi thuật toán elevator"
        },
        {
          "key": "D",
          "text": "Tất cả đều sai"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi bộ điều khiển đĩa mềm (floppy controller) phát hiện sai lệch vị trí đầu từ (seek error), driver sẽ gửi lệnh **RECALIBRATE** để kéo cánh tay đọc/ghi ra sát biên ngoài cùng và **đặt lại bộ đếm cylinder nội bộ về 0** (chọn B).\n📌 **Kiến thức liên quan:** Trong đĩa cứng/đĩa mềm (Tanenbaum MOS Ch.5.4.3), lỗi phần cứng như sai vị trí đầu từ được xử lý bằng RECALIBRATE; các lỗi sector hỏng được xử lý bằng ECC hoặc thay thế bằng spare sector.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0104",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trên đĩa mềm 1.44MB (2 head, 18 sector/track), sector vật lý (head 0, track 8, sector 5)\ntương ứng sector logic nào (đánh số từ 1)?",
      "options": [
        {
          "key": "A",
          "text": "293"
        },
        {
          "key": "B",
          "text": "294"
        },
        {
          "key": "C",
          "text": "292"
        },
        {
          "key": "D",
          "text": "295"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Áp dụng công thức (đánh số từ 1): `(8 × 2 + 0) × 18 + 5 = 16 × 18 + 5 = 288 + 5 = 293`.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0105",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Công thức sector logic (đánh số từ 1) trên đĩa mềm 1.44MB (`2 heads`, `18 sectors/track`): `(Cylinder × 2 + Head) × 18 + Sector`.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Yếu tố thời gian nào ảnh hưởng lớn nhất đến thời gian đọc/ghi một khối trên đĩa?",
      "options": [
        {
          "key": "A",
          "text": "Thời gian seek (cánh tay tìm đến cylinder phù hợp)"
        },
        {
          "key": "B",
          "text": "Thời gian quay trễ"
        },
        {
          "key": "C",
          "text": "Thời gian truyền dữ liệu"
        },
        {
          "key": "D",
          "text": "Cả 3 phương án trên"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tổng thời gian đọc/ghi một khối trên đĩa HDD gồm 3 thành phần: `T = Seek time + Rotational latency + Transfer time`. Trong đó **Seek time** (thời gian di chuyển cơ học của cánh tay đọc/ghi tới đúng cylinder, thường 5–10 ms) lớn nhất và **ảnh hưởng mạnh nhất** đến hiệu năng đĩa (so với độ trễ quay ~2–4 ms và thời gian truyền <0.1 ms).\n📌 **Kiến thức liên quan:** Vì seek time chiếm ưu thế tuyệt đối, các thuật toán lập lịch đĩa (SSTF, SCAN, C-SCAN, LOOK) đều tập trung tối ưu quãng đường di chuyển đầu từ.",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0106",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Phát biểu nào sau đây về file là đúng? (chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "File là tập hợp các thông tin có liên quan mật thiết với nhau"
        },
        {
          "key": "B",
          "text": "File bao gồm các file đặc biệt liên quan đến thiết bị block và character (device files)"
        },
        {
          "key": "C",
          "text": "File cung cấp một nơi để lưu giữ file hay cách để nhóm các file lại với nhau"
        },
        {
          "key": "D",
          "text": "File là sự lưu trữ dữ liệu tuyệt đối trên ổ cứng"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "- **A (Đúng):** File là một đơn vị lưu trữ logic chứa tập hợp các thông tin có liên quan mật thiết với nhau.\n- **B (Đúng):** Trong UNIX/Linux, mọi thiết bị I/O đều được mô hình hóa như file đặc biệt (**block special files** và **character special files** trong `/dev`).\n- **C (Sai):** Nơi lưu giữ/nhóm các file là định nghĩa của **thư mục (Directory)**.\n- **D (Sai):** File là khái niệm trừu tượng logic, không nhất thiết chỉ nằm tuyệt đối trên ổ cứng (có thể ở RAM, mạng, thiết bị ngoại vi).\n📌 **Kiến thức liên quan:** UNIX thống nhất giao diện truy cập file và thiết bị I/O thông qua các lời gọi hệ thống chung (`open`, `read`, `write`, `close`).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0107",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Phát biểu nào sau đây về bộ nhớ ảo là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Bộ nhớ ảo là “bộ nhớ mở rộng” theo nghĩa thêm không gian địa chỉ bằng đĩa"
        },
        {
          "key": "B",
          "text": "Có thể chạy chương trình có kích thước lớn hơn nhiều so với kích thước bộ nhớ vật lý"
        },
        {
          "key": "C",
          "text": "Bộ nhớ ảo chỉ tồn tại trong RAM"
        },
        {
          "key": "D",
          "text": "Bộ nhớ ảo không liên quan tới paging/swapping"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Ý tưởng cốt lõi của **bộ nhớ ảo (Virtual Memory)** là tách biệt không gian địa chỉ logic của tiến trình khỏi dung lượng RAM vật lý: chỉ các trang đang cần dùng mới phải nằm trong RAM, nhờ đó hệ thống **có thể chạy chương trình lớn hơn nhiều so với kích thước bộ nhớ vật lý**.\n📌 **Kiến thức liên quan:** Bộ nhớ ảo được triển khai thông qua phân trang theo yêu cầu (demand paging) và cơ chế thay thế trang/hoán đổi (swapping).",
      "examSets": [
        "de_lh_cki1"
      ],
      "sources": [
        "All_DeLH_HDHcki1.txt"
      ],
      "id": "Q0108",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Bài toán bữa tối của các triết gia được mô tả gồm:",
      "options": [
        {
          "key": "A",
          "text": "5 ông triết gia và 5 đôi đũa"
        },
        {
          "key": "B",
          "text": "3 ông triết gia và 5 chiếc đũa"
        },
        {
          "key": "C",
          "text": "5 ông triết gia và 5 chiếc đũa"
        },
        {
          "key": "D",
          "text": "6 ông triết gia và 5 chiếc đũa"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bài toán **Bữa tối của các triết gia (Dining Philosophers Problem)** do Dijkstra đặt ra mô tả **5 ông triết gia** ngồi quanh bàn tròn với **5 chiếc đũa (hoặc 5 chiếc nĩa)** đặt xen kẽ; mỗi triết gia cần cầm đồng thời cả 2 chiếc đũa bên trái và bên phải mới có thể ăn.\n📌 **Kiến thức liên quan:** Đây là bài toán kinh điển minh họa cho vấn đề tranh chấp nhiều tài nguyên dùng chung, **deadlock** (nếu cả 5 cùng cầm đũa trái) và **starvation**.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0109",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Superscalar CPU được thiết kế để ________.",
      "options": [
        {
          "key": "A",
          "text": "chia sẻ bộ nhớ"
        },
        {
          "key": "B",
          "text": "interrupt"
        },
        {
          "key": "C",
          "text": "ánh xạ bộ nhớ"
        },
        {
          "key": "D",
          "text": "thực thi nhiều chỉ lệnh trên một chu kỳ clock"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Kiến trúc Superscalar CPU tích hợp nhiều đơn vị thực thi (nhiều ALU, FPU) và cơ chế nạp/giải mã song song để có thể phát hành và thực thi nhiều chỉ lệnh trong cùng một chu kỳ xung nhịp (IPC > 1).\n📌 **Kiến thức liên quan:** Khác với Pipeline thông thường (tối đa 1 lệnh/chu kỳ khi đầy ống), Superscalar kết hợp pipeline với thực thi ngoài thứ tự (out-of-order execution) để tăng thông lượng CPU.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0110",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Phát biểu nào sau đây về hệ điều hành Server là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Hệ điều hành Server chạy trên các Server là các PC, workstation hay thậm chí cả các máy mainframe."
        },
        {
          "key": "B",
          "text": "Các Websites sử dụng Server để lưu các trang Web và xử lý các yêu cầu đến."
        },
        {
          "key": "C",
          "text": "Hệ điều hành Server phục vụ nhiều user cùng một lúc thông qua network và cho phép các user chia sẻ tài nguyên phần cứng và tài nguyên phần mềm."
        },
        {
          "key": "D",
          "text": "Server không thể cung cấp các dịch vụ in, dịch vụ file, hay dịch vụ Web."
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Hệ điều hành Server (như Linux, Windows Server, FreeBSD) có thể chạy trên PC mạnh, workstation hoặc mainframe (A), phục vụ nhiều người dùng qua mạng để chia sẻ tài nguyên phần cứng/phần mềm (C) và lưu trữ/xử lý yêu cầu cho các trang Web (B). Ý D sai vì dịch vụ in, file và Web chính là các dịch vụ cốt lõi của Server.\n📌 **Kiến thức liên quan:** Phân loại HĐH theo Tanenbaum Ch1 gồm Mainframe, Server, Multiprocessor, PC, Handheld, Embedded, Sensor-node, Real-time và Smart Card.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0111",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": true,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Một tiến trình đang chạy ở chế độ user và gọi một system service, nó cần phải thực hiện ________ để chuyển điều khiển sang Hệ điều hành.",
      "options": [
        {
          "key": "A",
          "text": "một ngắt"
        },
        {
          "key": "B",
          "text": "một lời gọi hàm"
        },
        {
          "key": "C",
          "text": "một switching"
        },
        {
          "key": "D",
          "text": "một lệnh trap"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Khi tiến trình ở User mode chủ động gọi dịch vụ của HĐH (system call), CPU phải thực thi lệnh `trap` (ngắt mềm / software interrupt) để chuyển sang Kernel mode một cách đồng bộ. (Ngắt cứng `interrupt` phát sinh bất đồng bộ từ thiết bị I/O hoặc timer, không phải lệnh do tiến trình gọi dịch vụ thực thi).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0112",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "Sau khi một tiến trình được khởi tạo, bắt đầu được lập lịch và thực hiện công việc của nó, ngay sau đó nó sẽ kết thúc. Hầu hết các tiến trình kết thúc vì đã hoàn tất công việc. Nếu một chương trình đang sử dụng compiler, compiler thực hiện xong việc compile, tiếp theo compiler thực hiện một system call để báo cho hệ điều hành biết rằng nó đã thực hiện xong. Trong Linux, system call nào sau sẽ được gọi?",
      "options": [
        {
          "key": "A",
          "text": "kill"
        },
        {
          "key": "B",
          "text": "Error"
        },
        {
          "key": "C",
          "text": "exit"
        },
        {
          "key": "D",
          "text": "ExitProcess"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi tiến trình hoàn tất công việc bình thường trong Linux/UNIX, nó gọi system call `exit` (`_exit` / `exit_group`) để thông báo cho HĐH thu hồi tài nguyên (phân biệt với `ExitProcess` là Win32 API trên Windows, còn `kill` dùng để gửi tín hiệu tới tiến trình).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0113",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Các tiến trình chạy ở chế độ background để điều khiển một số các hoạt động như email, các trang Web, in ấn được gọi là ________.",
      "options": [
        {
          "key": "A",
          "text": "interrupts"
        },
        {
          "key": "B",
          "text": "system calls"
        },
        {
          "key": "C",
          "text": "forks"
        },
        {
          "key": "D",
          "text": "daemon processes"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Các tiến trình chạy nền (background) không gắn với terminal người dùng, chuyên phục vụ các dịch vụ hệ thống như email, web server, in ấn, cron... trong UNIX/Linux được gọi là **daemon processes** (trên Windows gọi là Services).\n📌 **Kiến thức liên quan:** Daemon thường được khởi tạo khi hệ thống boot (System initialization) và tên thường kết thúc bằng chữ `d` (như `sshd`, `httpd`, `cupsd`).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0114",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "Trong cấu trúc Hệ điều hành, mô hình Client-Server giao tiếp giữa các tiến trình Clients và các tiến trình Servers thường bằng ________.",
      "options": [
        {
          "key": "A",
          "text": "mapped memory"
        },
        {
          "key": "B",
          "text": "interrupt"
        },
        {
          "key": "C",
          "text": "shared memory"
        },
        {
          "key": "D",
          "text": "message passing"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong kiến trúc Client-Server (gắn liền với Microkernel), các tiến trình client và server đều chạy trong không gian người dùng tách biệt và giao tiếp với nhau bằng cơ chế truyền thông điệp (message passing) thông qua nhân kernel.\n📌 **Kiến thức liên quan:** Nhờ dùng message passing thay vì dùng chung bộ nhớ trực tiếp, mô hình Client-Server dễ mở rộng sang hệ thống phân tán qua mạng.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0115",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu nào sau đây về BIOS là đúng?",
      "options": [
        {
          "key": "A",
          "text": "BIOS không lưu giữ trong flash RAM."
        },
        {
          "key": "B",
          "text": "BIOS chứa phần mềm Vào/Ra ở mức thấp."
        },
        {
          "key": "C",
          "text": "BIOS xác định boot device bằng cách tìm trong danh sách các thiết bị được lưu trong CMOS memory."
        },
        {
          "key": "D",
          "text": "BIOS không thể update bởi hệ điều hành khi BIOS bị lỗi."
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "- **B (Đúng):** BIOS (Basic Input/Output System) chứa các thủ tục phần mềm I/O mức thấp để khởi tạo phần cứng và đọc/ghi cơ bản (bàn phím, màn hình, đĩa) trước khi nạp HĐH.\n- **C (Đúng):** BIOS tham chiếu thứ tự thiết bị khởi động (boot device) lưu trong bộ nhớ CMOS.\n- **A (Sai):** BIOS hiện đại được lưu trong Flash ROM/RAM (không mất dữ liệu khi tắt nguồn).\n- **D (Sai):** BIOS hoàn toàn có thể cập nhật (flash/update) khi phát hiện lỗi.\n📌 **Kiến thức liên quan:** Quy trình khởi động máy tính: `Power On → BIOS (Flash ROM) đọc cấu hình CMOS → POST → Nạp MBR (Sector 0) → Nạp Boot Sector → Khởi chạy Kernel HĐH`.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0116",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Shell là ________.",
      "options": [
        {
          "key": "A",
          "text": "một phần của software cần thiết để cung cấp giao tiếp với các user."
        },
        {
          "key": "B",
          "text": "một phần của hardware cần thiết để cung cấp giao tiếp với các user."
        },
        {
          "key": "C",
          "text": "một phần của Hệ điều hành."
        },
        {
          "key": "D",
          "text": "một phần của firmware cần thiết để cung cấp giao tiếp với các user."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình gốc của câu hỏi này — Tanenbaum (*Modern Operating Systems*, Chương 1, trang 2, đoạn 2): HĐH là phần chạy ở kernel mode, còn **Shell (hay GUI) là phần mềm hệ thống ở user mode cung cấp giao diện cho người dùng** chứ không nằm trong nhân HĐH (*'a piece of software that essentially provides an interface for users'* → chọn đáp án có `software`). (Lưu ý: một số bản chép đề giữa kỳ từng khoanh nhầm 'một phần của HĐH' do Slide tổng hợp liệt kê Hệ vỏ vào các thành phần đi kèm HĐH).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0117",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Trong Linux/UNIX, chương trình giao diện dòng lệnh nhận và thông dịch lệnh người dùng gửi cho kernel thực thi được gọi là gì?",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Trong Linux, sử dụng lệnh nào sau để liệt danh sách các tiến trình đang chạy?",
      "options": [
        {
          "key": "A",
          "text": "list"
        },
        {
          "key": "B",
          "text": "ps"
        },
        {
          "key": "C",
          "text": "pe"
        },
        {
          "key": "D",
          "text": "ls"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong Linux/UNIX, lệnh **`ps`** (viết tắt của *process status*) dùng để liệt kê danh sách các tiến trình đang chạy (ví dụ `ps aux`, `ps -ef`). Lệnh `ls` dùng để liệt kê tập tin/thư mục; `list` và `pe` không phải lệnh chuẩn xem tiến trình.\n📌 **Kiến thức liên quan:** Ngoài `ps` (chụp ảnh tĩnh tại một thời điểm), Linux còn có lệnh `top`/`htop` để theo dõi tiến trình theo thời gian thực.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0118",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Phát biểu nào sau đây về user thread là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Khối điều khiển luồng (TCB) lưu trữ trạng thái của user thread."
        },
        {
          "key": "B",
          "text": "Một thread gồm: text, data, stack."
        },
        {
          "key": "C",
          "text": "Một gói các thread được quản lý bởi Kernel."
        },
        {
          "key": "D",
          "text": "Kernel không biết sự hiện diện của user thread."
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Với **User-level threads (luồng mức người dùng)**: toàn bộ thư viện luồng chạy trong không gian người dùng nên **Kernel không biết sự hiện diện của user thread** (**D**), và hệ thống runtime ở user space tự duy trì bảng luồng / **TCB (Thread Control Block)** để lưu trạng thái từng luồng (**A**). Phương án B sai vì text và data thuộc về tiến trình chứ không riêng từng thread; phương án C mô tả Kernel-level thread.\n📌 **Kiến thức liên quan:** Ưu điểm của user thread là chuyển ngữ cảnh rất nhanh (không cần trap vào kernel); nhược điểm là nếu một thread gọi blocking system call thì toàn bộ tiến trình bị chặn.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0119",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": true,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Lợi ích của multithread trong kernel là:",
      "options": [
        {
          "key": "A",
          "text": "Nếu một thread bị chặn không ảnh hưởng đến các thread khác."
        },
        {
          "key": "B",
          "text": "Phù hợp với kiến trúc nhiều bộ xử lý."
        },
        {
          "key": "C",
          "text": "Multithread quản lý trực tiếp bởi HĐH."
        },
        {
          "key": "D",
          "text": "Tạo và quản lý các thread ở mức thấp."
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Theo Slide 30 Chương 2 (Tiến trình & Luồng): Đa luồng mức kernel do HĐH quản lý trực tiếp (C), tận dụng tốt kiến trúc đa bộ xử lý (B), và khi một luồng bị chặn sẽ không làm các luồng khác bị chặn (A). Việc khởi tạo và quản lý luồng kernel tốn kém/chậm hơn user thread nên D không phải lợi ích.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0120",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": true,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Có 5 tiến trình đang chờ để được chạy thực hiện, giả sử thời gian đốt cháy CPU lần lượt là 10, 6, 5, 8 và 15 mili giây. Giả sử các tiến trình không bị block trong quá trình thực thi. Thứ tự thực hiện sẽ như thế nào để thời gian chờ trung bình là nhỏ nhất?",
      "options": [
        {
          "key": "A",
          "text": "10, 8, 5, 6, 15"
        },
        {
          "key": "B",
          "text": "15, 8, 5, 6, 10"
        },
        {
          "key": "C",
          "text": "10, 6, 5, 8, 15"
        },
        {
          "key": "D",
          "text": "5, 6, 8, 10, 15"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo thuật toán **Shortest Job First (SJF)**, sắp xếp các tiến trình theo thời gian CPU burst tăng dần `5, 6, 8, 10, 15` (ms) cho thời gian chờ trung bình nhỏ nhất: `(0 + 5 + 11 + 19 + 29) / 5 = 12.8 ms`.\n📌 **Kiến thức liên quan:** SJF tối ưu về thời gian chờ trung bình nhưng yêu cầu biết trước (hoặc dự đoán) độ dài CPU burst.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0121",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Định lý SJF (Shortest Job First): Sắp xếp các tiến trình theo thời gian CPU burst **tăng dần** luôn cho thời gian chờ trung bình nhỏ nhất.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Phát biểu nào sau đây về CMOS là không đúng?",
      "options": [
        {
          "key": "A",
          "text": "Bộ nhớ CMOS có thể lưu giữ các tham số cấu hình của máy tính như boot từ đĩa nào."
        },
        {
          "key": "B",
          "text": "Bộ nhớ CMOS có thể lưu giữ các lệnh Assembly."
        },
        {
          "key": "C",
          "text": "Nhiều máy tính sử dụng bộ nhớ CMOS để lưu giữ ngày và giờ hiện hành."
        },
        {
          "key": "D",
          "text": "CMOS có thể thay đổi."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đề hỏi phát biểu **KHÔNG ĐÚNG** về **CMOS**:\n- **B (Sai → Chọn):** CMOS là bộ nhớ RAM dung lượng nhỏ nuôi bằng pin, chỉ dùng để lưu **dữ liệu cấu hình** và **đồng hồ thời gian thực (RTC)**, **không lưu các lệnh Assembly** (mã lệnh khởi động nằm trong BIOS Flash ROM).\n- **A, C, D (Đúng):** CMOS lưu tham số cấu hình (như thứ tự đĩa boot), lưu ngày giờ hiện hành và có thể thay đổi được.\n📌 **Kiến thức liên quan:** Phân biệt **BIOS** (chứa mã chương trình I/O mức thấp & POST, lưu trong Flash ROM) với **CMOS** (chứa dữ liệu cấu hình phần cứng & đồng hồ, lưu trong RAM nuôi bằng pin).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0122",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Vấn đề với Test-and-Set khi nhiều tiến trình đang chờ để vào Critical Section, ________ có thể xảy ra vì các tiến trình chồng lại việc truy cập vào tập tài nguyên.",
      "options": [
        {
          "key": "A",
          "text": "deadlock"
        },
        {
          "key": "B",
          "text": "starvation"
        },
        {
          "key": "C",
          "text": "error"
        },
        {
          "key": "D",
          "text": "synchronization"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Lệnh phần cứng **Test-and-Set (TSL)** đảm bảo loại trừ tương hỗ nhưng không có cơ chế xếp hàng công bằng giữa các tiến trình đang chờ; do đó khi nhiều tiến trình liên tục tranh chấp vào Critical Section, một số tiến trình có thể bị chờ vô hạn dẫn đến **starvation**.\n📌 **Kiến thức liên quan:** Bên cạnh starvation, TSL còn gây **busy waiting** (chờ tích cực, tiêu tốn chu kỳ CPU) và có thể dẫn tới **priority inversion** trên hệ thống ưu tiên.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0123",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Một Hệ điều hành sử dụng thuật toán lập lịch Shortest Remaining Time First (SRTF) cho các Tiến trình theo cơ chế không độc quyền (preemptive). Giả sử tập các Tiến trình với Arrival Time, Burst Time:\nP1: (0, 14), P2: (2, 4), P3: (3, 6), P4: (8, 5).\nHỏi thời gian chờ trung bình của các Tiến trình là ______ (ms).",
      "options": [
        {
          "key": "A",
          "text": "5.25"
        },
        {
          "key": "B",
          "text": "5.5"
        },
        {
          "key": "C",
          "text": "7.25"
        },
        {
          "key": "D",
          "text": "3.25"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Biểu đồ chạy SRTF: `P1[0..2]`(còn 12) → `P2` đến (BT=4 < 12) chiếm CPU `P2[2..6]`(**P2 xong ở 6**, chờ `0ms`) → `P3` (đến ở 3, BT=6 < 12) chạy `P3[6..12]`(**P3 xong ở 12**, chờ `12−3−6 = 3ms`) → `P4` (đến ở 8, BT=5 < 12) chạy `P4[12..17]`(**P4 xong ở 17**, chờ `17−8−5 = 4ms`) → `P1[17..29]`(**P1 xong ở 29**, chờ `29−0−14 = 15ms`). Thời gian chờ trung bình = `(15 + 0 + 3 + 4) / 4 = 22 / 4 = 5.5 ms`.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0124",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "SRTF (Preemptive SJF): Mỗi khi có tiến trình mới đến, so sánh thời gian *còn lại* để nhường CPU cho tiến trình có phần còn lại ngắn nhất.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Đoạn code mà tiến trình có thể thay đổi biến dùng chung, ghi vào tập tin được gọi là ______.",
      "options": [
        {
          "key": "A",
          "text": "Vùng găng (Critical section)"
        },
        {
          "key": "B",
          "text": "Chương trình (program)"
        },
        {
          "key": "C",
          "text": "Tình trạng tương tranh (Race condition)"
        },
        {
          "key": "D",
          "text": "Đồng bộ (synchronizing)"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Vùng găng (Critical Section / Critical Region)** là đoạn mã trong tiến trình nơi tiến trình truy cập hoặc thay đổi tài nguyên dùng chung (biến toàn cục, bảng dữ liệu, tập tin...). Tại một thời điểm chỉ được phép tối đa một tiến trình ở trong vùng găng.\n📌 **Kiến thức liên quan:** Nếu hai hay nhiều tiến trình cùng truy cập vùng găng mà không đồng bộ sẽ xảy ra **Race Condition** (tình trạng tương tranh).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0125",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Dung lượng RAM có giới hạn, làm thế nào hệ điều hành cho phép nhiều chương trình được tải vào bộ nhớ?",
      "options": [
        {
          "key": "A",
          "text": "Cơ chế ưu tiên"
        },
        {
          "key": "B",
          "text": "Cơ chế hoán đổi"
        },
        {
          "key": "C",
          "text": "Để tự nhiên, không sử dụng cơ chế gì"
        },
        {
          "key": "D",
          "text": "Cơ chế nén"
        },
        {
          "key": "E",
          "text": "Bằng cách chạy lạch, ép người dùng mua thêm RAM"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi dung lượng RAM có giới hạn không đủ chứa đồng thời tất cả các tiến trình, HĐH dùng **cơ chế hoán đổi (Swapping)** để đưa tạm các tiến trình đang chờ/chưa chạy ra đĩa (swap out) và nạp tiến trình khác vào RAM (swap in).\n📌 **Kiến thức liên quan:** Swapping là kỹ thuật cơ bản (Tanenbaum Ch. 3.2.1) tiền đề cho bộ nhớ ảo (Demand Paging chỉ hoán đổi từng trang thay vì cả tiến trình).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0126",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Thuật toán lập lịch nào mà CPU cấp phát tài nguyên cho những tiến trình yêu cầu CPU đầu tiên?",
      "options": [
        {
          "key": "A",
          "text": "Không phải những thuật toán này"
        },
        {
          "key": "B",
          "text": "FCFS"
        },
        {
          "key": "C",
          "text": "FIFO"
        },
        {
          "key": "D",
          "text": "SJF"
        },
        {
          "key": "E",
          "text": "RR"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**FCFS (First-Come, First-Served)** là thuật toán lập lịch CPU cấp phát CPU cho tiến trình yêu cầu CPU sớm nhất (đến trước phục vụ trước). Trong lập lịch CPU, tên chuẩn của thuật toán là FCFS (và nó được cài đặt bằng cấu trúc hàng đợi FIFO).\n📌 **Kiến thức liên quan:** FCFS là thuật toán non-preemptive, đơn giản, không gây starvation nhưng dễ gặp **hiệu ứng đoàn tàu (convoy effect)** làm tăng thời gian chờ trung bình.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0127",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "fork(): Trạng thái nào sau đây được chia sẻ giữa tiến trình cha và tiến trình con?",
      "options": [
        {
          "key": "A",
          "text": "Stack"
        },
        {
          "key": "B",
          "text": "Phân đoạn bộ nhớ chia sẻ (dùng chung)"
        },
        {
          "key": "C",
          "text": "Thanh ghi PC"
        },
        {
          "key": "D",
          "text": "Heap"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi gọi `fork()`, tiến trình con được tạo bản sao độc lập (logic, tối ưu bằng Copy-on-Write) của **Stack**, **Heap** và có thanh ghi **PC** riêng. Thành phần thực sự được **chia sẻ** trực tiếp giữa cha và con là các **phân đoạn bộ nhớ chia sẻ (shared memory segments)** (và bảng mô tả tệp đang mở).\n📌 **Kiến thức liên quan:** Vì Stack và Heap độc lập, thay đổi biến thường ở tiến trình con không làm thay đổi giá trị biến tương ứng ở tiến trình cha.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0128",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
      "extId": "fork_exit_zombie"
    },
    {
      "question": "Chạy đoạn code sau trong Ubuntu, kết quả in ra ở /* LINE X */ là gì?\n   (value = 16; fork(); child: value += 4; parent: wait; printf(\"PARENT: value = %d\", value);)",
      "options": [
        {
          "key": "A",
          "text": "PARENT: value = 20"
        },
        {
          "key": "B",
          "text": "PARENT: value = 0"
        },
        {
          "key": "C",
          "text": "PARENT: value = 16"
        },
        {
          "key": "D",
          "text": "PARENT: value = 4"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Sau lệnh `fork()`, tiến trình cha và tiến trình con có **không gian địa chỉ riêng biệt** (sao chép giá trị biến `value = 16`). Tiến trình con tăng `value += 4` thành `20` chỉ trên bản sao của riêng nó; khi cha đợi con kết thúc (`wait()`) và in ra, biến `value` của tiến trình cha vẫn nguyên vẹn là **`16`** (`PARENT: value = 16`).\n📌 **Kiến thức liên quan:** Đây là bài tập kinh điển trong giáo trình Silberschatz (Ch.3) minh họa sự tách biệt không gian bộ nhớ giữa tiến trình cha và con sau `fork()`.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0129",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
      "extId": "fork_exit_zombie"
    },
    {
      "question": "Priority scheduling: ______",
      "options": [
        {
          "key": "A",
          "text": "Không có ý nào đúng"
        },
        {
          "key": "B",
          "text": "CPU cấp phát cho tiến trình có độ ưu tiên thấp nhất"
        },
        {
          "key": "C",
          "text": "CPU cấp phát cho tiến trình có độ ưu tiên cao nhất"
        },
        {
          "key": "D",
          "text": "Tiến trình cùng độ ưu tiên thì không thể lập lịch"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong **Priority Scheduling** (lập lịch theo độ ưu tiên), mỗi tiến trình được gán một mức ưu tiên và **CPU luôn được cấp phát cho tiến trình sẵn sàng có độ ưu tiên cao nhất**. Nếu nhiều tiến trình cùng độ ưu tiên, chúng thường được lập lịch theo FCFS hoặc Round Robin.\n📌 **Kiến thức liên quan:** Priority scheduling có cả phiên bản preemptive và non-preemptive; nhược điểm lớn nhất là **starvation** cho tiến trình ưu tiên thấp, khắc phục bằng **Aging**.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0130",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "“System calls cho phép các tiến trình user-level yêu cầu các dịch vụ của hệ điều hành.” (Đúng/Sai)",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phát biểu Đúng. Tiến trình chạy ở user mode không được phép thực hiện các lệnh đặc quyền (như truy cập trực tiếp đĩa hay quản lý bộ nhớ vật lý), nên bắt buộc phải dùng lời gọi hệ thống (system call) để yêu cầu kernel thực hiện hộ một cách an toàn.\n📌 **Kiến thức liên quan:** System call chính là giao diện lập trình chính thức giữa chương trình ứng dụng và hạt nhân HĐH.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0131",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "“Hệ điều hành định nghĩa không gian địa chỉ cho từng tiến trình để các tiến trình nghĩ rằng chúng có riêng CPU/RAM…” (Đúng/Sai)",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phát biểu Đúng. HĐH sử dụng cơ chế bộ nhớ ảo và lập lịch CPU để cấp cho mỗi tiến trình một không gian địa chỉ riêng biệt, tạo ảo giác rằng tiến trình đang độc chiếm CPU và bộ nhớ, đồng thời cô lập lỗi giữa các tiến trình.\n📌 **Kiến thức liên quan:** Đây là một trong hai vai trò nền tảng của HĐH theo Tanenbaum: tạo máy ảo/mở rộng (Extended Machine) và quản lý tài nguyên (Resource Manager).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0132",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Thanh ghi trỏ đến đỉnh ngăn xếp hiện tại trong bộ nhớ?",
      "options": [
        {
          "key": "A",
          "text": "PC"
        },
        {
          "key": "B",
          "text": "PSW"
        },
        {
          "key": "C",
          "text": "IR"
        },
        {
          "key": "D",
          "text": "SP"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "SP (Stack Pointer) là thanh ghi chuyên dụng trỏ tới đỉnh hiện tại của ngăn xếp (stack) trong bộ nhớ để quản lý các lời gọi hàm, biến cục bộ và địa chỉ trả về. Còn PC (Program Counter) trỏ tới lệnh kế tiếp, IR (Instruction Register) giữ lệnh đang thực thi, PSW lưu trạng thái CPU và cờ điều kiện.\n📌 **Kiến thức liên quan:** Khi chuyển ngữ cảnh (context switch), HĐH phải lưu lại toàn bộ các thanh ghi này vào PCB.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0133",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Trong Bash, lệnh nào để xem danh sách TẤT CẢ tập tin trong /home (chọn tất cả đúng)?",
      "options": [
        {
          "key": "A",
          "text": "list -a /home"
        },
        {
          "key": "B",
          "text": "ls -la /home"
        },
        {
          "key": "C",
          "text": "ls -l -a /home"
        },
        {
          "key": "D",
          "text": "ls -ls ~"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Lệnh liệt kê chi tiết TẤT CẢ tập tin (kể cả tập tin ẩn bắt đầu bằng dấu `.`) trong `/home` là **`ls -la /home`** (B) và **`ls -l -a /home`** (C) — các tùy chọn ngắn trong Bash có thể gộp (`-la`) hoặc tách (`-l -a`). A sai vì không có lệnh `list`; D sai vì liệt kê thư mục `~` thay vì `/home` và dùng `-s` (kích thước block) chứ không phải `-a` (tất cả file ẩn).\n📌 **Kiến thức liên quan:** Các cờ phổ biến của `ls`: `-a` (all, gồm cả file ẩn), `-l` (long format: quyền, chủ sở hữu, kích thước, thời gian), `-h` (human-readable).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0134",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": true,
      "hint": "Trong Bash: xóa thư mục cần cờ đệ quy `-r` và phải bọc ngoặc kép hoặc escape `\\ ` nếu tên có dấu cách; xem cả file ẩn (`.`) dùng `ls -a` kết hợp `-l`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Windows: công cụ nào dùng để thu thập thông tin tiến trình đang chạy?",
      "options": [
        {
          "key": "A",
          "text": "Get-Process (PowerShell)"
        },
        {
          "key": "B",
          "text": "Task Manager"
        },
        {
          "key": "C",
          "text": "Tất cả 3 cách"
        },
        {
          "key": "D",
          "text": "tasklist (cmd)"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trên Windows, cả 3 công cụ đều dùng để xem và thu thập thông tin các tiến trình đang chạy: **Task Manager** (giao diện đồ họa), **`tasklist`** (dòng lệnh CMD), và **`Get-Process`** (PowerShell).\n📌 **Kiến thức liên quan:** Tương ứng trên Linux là `ps`, `top`/`htop` (CLI) và System Monitor (GUI).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0135",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Trong Linux/UNIX, chương trình giao diện dòng lệnh nhận và thông dịch lệnh người dùng gửi cho kernel thực thi được gọi là gì?",
      "extId": "process_pcb_state"
    },
    {
      "question": "Chức năng chính nhất của hệ điều hành là gì?",
      "options": [
        {
          "key": "A",
          "text": "Quản lý chương trình/ứng dụng"
        },
        {
          "key": "B",
          "text": "Cung cấp môi trường làm việc"
        },
        {
          "key": "C",
          "text": "Quản lý tài nguyên trong máy tính"
        },
        {
          "key": "D",
          "text": "Cung cấp giao diện người dùng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Xét về bản chất cốt lõi nhất, chức năng chính của hệ điều hành là quản lý tài nguyên máy tính (CPU, bộ nhớ, thiết bị I/O, tập tin) nhằm phân bổ công bằng, an toàn và tối ưu hiệu suất cho các chương trình.\n📌 **Kiến thức liên quan:** Tanenbaum Ch1 tóm lược hai vai trò của HĐH: góc nhìn từ trên xuống là Máy mở rộng (dễ dùng), góc nhìn từ dưới lên là Bộ quản lý tài nguyên (Resource Manager).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0136",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "PowerShell: câu lệnh trả về tiến trình dùng nhiều CPU nhất?",
      "options": [
        {
          "key": "A",
          "text": "cpu_usage.exe | top -1"
        },
        {
          "key": "B",
          "text": "Không phải những câu lệnh này"
        },
        {
          "key": "C",
          "text": "Get-Process | Sort CPU -descending | Select -first 1 -Property ID,ProcessName,CPU"
        },
        {
          "key": "D",
          "text": "Get-Process | Sort RAM -descending | Select -first 1 -Property ID,ProcessName,CPU"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong PowerShell, `Get-Process` lấy danh sách tiến trình, `Sort CPU -descending` sắp xếp theo thời gian CPU giảm dần, và `Select -first 1 -Property ID,ProcessName,CPU` chọn tiến trình đứng đầu (dùng nhiều CPU nhất) với 3 thuộc tính cần hiển thị.\n📌 **Kiến thức liên quan:** Phương án D sai vì sắp xếp theo `RAM` thay vì `CPU`; phương án A không phải cú pháp PowerShell hợp lệ.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0137",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Trong Linux/UNIX, chương trình giao diện dòng lệnh nhận và thông dịch lệnh người dùng gửi cho kernel thực thi được gọi là gì?",
      "extId": "process_pcb_state"
    },
    {
      "question": "Điều nào sau đây đúng về lập lịch xổ số (lottery scheduling) của CPU?",
      "options": [
        {
          "key": "A",
          "text": "Các tiến trình đều công bằng trong việc nhận vé số"
        },
        {
          "key": "B",
          "text": "Nó giúp giải quyết các vấn đề khó giải quyết với các phương pháp lập lịch khác"
        },
        {
          "key": "C",
          "text": "Khi bộ lập lịch đưa ra quyết định, nó sẽ dựa vào danh sách ưu tiên mà chọn tiến trình tiếp theo"
        },
        {
          "key": "D",
          "text": "Nó dựa theo độ quan trọng mà phát vé số cho tiến trình"
        },
        {
          "key": "E",
          "text": "Nó không tồn tại"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch.2 — Lottery Scheduling): bộ lập lịch phát **vé số (tickets)** cho các tiến trình **tỷ lệ theo độ quan trọng/mức ưu tiên** (**D** — không phải chia đều như A), rồi bốc thăm ngẫu nhiên một vé để chọn tiến trình chạy tiếp (không duyệt danh sách ưu tiên như C). Ưu điểm nổi bật là tính đáp ứng cao và **giải quyết tốt nhiều bài toán khó** với các phương pháp lập lịch truyền thống (như phân bổ tỷ lệ băng thông/FPS cho video server — **B**).\n📌 **Kiến thức liên quan:** Nếu một tiến trình nắm giữ phần trăm `p` tổng số vé, xác suất nó được cấp CPU xấp xỉ `p`; các tiến trình hợp tác còn có thể trao đổi vé cho nhau.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0138",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": true,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Các kỹ thuật giúp CPU biết được tín hiệu từ I/O?",
      "options": [
        {
          "key": "A",
          "text": "Xử lý ngắt"
        },
        {
          "key": "B",
          "text": "Xử lý tín hiệu"
        },
        {
          "key": "C",
          "text": "Xử lý dữ liệu"
        },
        {
          "key": "D",
          "text": "Quét dò định kỳ"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "Có 2 cơ chế cơ bản giúp CPU nhận biết trạng thái/tín hiệu từ thiết bị I/O:\n- **A. Xử lý ngắt (Interrupt-driven I/O):** Thiết bị chủ động gửi tín hiệu ngắt (IRQ) báo cho CPU khi sẵn sàng hoặc hoàn tất.\n- **D. Quét dò định kỳ (Polling / Programmed I/O):** CPU chủ động đọc thanh ghi trạng thái thiết bị lặp đi lặp lại để kiểm tra.\n📌 **Kiến thức liên quan:** Polling tốn chu kỳ CPU (busy waiting) nhưng đơn giản; Interrupt giúp CPU làm việc khác trong lúc chờ I/O; DMA kết hợp Interrupt để giảm số lần ngắt xuống còn 1 lần/block.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0139",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": true,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "dma_interrupt_polling"
    },
    {
      "question": "Mỗi luồng đều có không gian địa chỉ riêng nó, và chúng bắt đầu từ 0 đến maximum kích thước của luồng.",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phát biểu này là **Sai**. Các luồng (threads) thuộc cùng một tiến trình **dùng chung một không gian địa chỉ** của tiến trình cha, không có không gian địa chỉ riêng từ 0 đến max (đặc điểm không gian địa chỉ riêng từ 0 đến max là của **tiến trình — process**).\n📌 **Kiến thức liên quan:** Do dùng chung không gian địa chỉ, các luồng trao đổi dữ liệu rất nhanh nhưng thiếu cơ chế bảo vệ bộ nhớ lẫn nhau (một luồng có thể ghi đè lên stack/dữ liệu của luồng khác).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0140",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Thành phần nào sau đây của trạng thái chương trình được chia sẻ trên các luồng của một tiến trình đa luồng?",
      "options": [
        {
          "key": "A",
          "text": "Giá trị thanh ghi (Register values)"
        },
        {
          "key": "B",
          "text": "Bộ nhớ heap (Heap memory)"
        },
        {
          "key": "C",
          "text": "Bộ nhớ Stack (Stack memory)"
        },
        {
          "key": "D",
          "text": "Biến toàn cục"
        }
      ],
      "correct": [
        "B",
        "D"
      ],
      "explanation": "Trong một tiến trình đa luồng, **bộ nhớ Heap (B)** và **biến toàn cục (D)** (cùng vùng Code và tệp mở) được chia sẻ chung giữa tất cả các luồng. Ngược lại, **giá trị thanh ghi (A)** và **bộ nhớ Stack (C)** là tài nguyên riêng của từng luồng.\n📌 **Kiến thức liên quan:** Vì biến toàn cục và Heap được chia sẻ, truy cập đồng thời vào chúng giữa các luồng phải được đồng bộ bằng Mutex/Semaphore để tránh Race Condition.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0141",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": true,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Trong Bash, lệnh nào sau đây để xóa thư mục tên: “Operating System”? (chọn tất cả đúng)",
      "options": [
        {
          "key": "A",
          "text": "rm -r Operating System"
        },
        {
          "key": "B",
          "text": "rm -r Operating\\ System"
        },
        {
          "key": "C",
          "text": "rm Operating\\ System"
        },
        {
          "key": "D",
          "text": "rm Operating System"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chỉ có **`rm -r Operating\\ System`** (B) đúng: cờ `-r` dùng để xóa thư mục đệ quy, và `\\ ` escape khoảng trắng trong tên thư mục. A/D không escape khoảng trắng nên bị tách thành 2 tên `Operating` và `System`; C thiếu cờ `-r` nên không thể xóa thư mục.\n📌 **Kiến thức liên quan:** `rm` mặc định chỉ xóa tập tin thường; để xóa thư mục cần `rm -r` (hoặc `rmdir` nếu thư mục rỗng).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0142",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": true,
      "hint": "Trong Bash: xóa thư mục cần cờ đệ quy `-r` và phải bọc ngoặc kép hoặc escape `\\ ` nếu tên có dấu cách; xem cả file ẩn (`.`) dùng `ls -a` kết hợp `-l`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Nhận xét đúng hay sai: “Hệ điều hành nguồn mở bảo mật hơn vì ai cũng xem được mã, sửa lỗi nhanh… cộng đồng lớn tạo ra mã an toàn & ổn định…”",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phát biểu Đúng theo quan điểm thiết kế phần mềm nguồn mở (định luật Linus: 'Given enough eyeballs, all bugs are shallow'). Việc công khai mã nguồn cho phép cộng đồng lớn kiểm tra, phát hiện lỗ hổng và vá lỗi nhanh chóng.\n📌 **Kiến thức liên quan:** Các HĐH nguồn mở tiêu biểu như Linux, FreeBSD được dùng rộng rãi trên máy chủ nhờ tính minh bạch, ổn định và khả năng tùy biến cao.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0143",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong mô hình kiến trúc von Neumann, các thành phần kết nối và liên lạc với nhau thông qua gì?",
      "options": [
        {
          "key": "A",
          "text": "Shared address"
        },
        {
          "key": "B",
          "text": "Bus"
        },
        {
          "key": "C",
          "text": "Register"
        },
        {
          "key": "D",
          "text": "I/O"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong kiến trúc von Neumann, CPU, bộ nhớ chính và các thiết bị vào/ra (I/O) được kết nối và trao đổi thông tin với nhau thông qua hệ thống đường truyền chung gọi là Bus (gồm Bus địa chỉ, Bus dữ liệu và Bus điều khiển).\n📌 **Kiến thức liên quan:** Vì lệnh và dữ liệu dùng chung bộ nhớ và bus, kiến trúc này có thể gặp hiện tượng 'nút cổ chai von Neumann' (von Neumann bottleneck), được khắc phục một phần nhờ bộ nhớ đệm Cache.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0144",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Đâu là 2 loại semaphore?",
      "options": [
        {
          "key": "A",
          "text": "mutex và counting"
        },
        {
          "key": "B",
          "text": "counting và decimal"
        },
        {
          "key": "C",
          "text": "binary và decimal"
        },
        {
          "key": "D",
          "text": "binary và counting"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Hai loại semaphore chuẩn là **Binary Semaphore** (chỉ nhận giá trị `0` hoặc `1`, thường dùng làm khóa loại trừ tương hỗ tương tự Mutex) và **Counting Semaphore** (nhận giá trị số nguyên không âm bất kỳ, dùng để quản lý số lượng tài nguyên hữu hạn gồm nhiều thực thể).\n📌 **Kiến thức liên quan:** Hai thao tác nguyên tử trên semaphore là `wait()`/`P()`/`down()` (giảm giá trị, ngủ nếu `<= 0`) và `signal()`/`V()`/`up()` (tăng giá trị, đánh thức tiến trình chờ).",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0145",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Nhận xét nào sau đây đúng về RAM?",
      "options": [
        {
          "key": "A",
          "text": "Nó nhanh hơn bộ nhớ đệm cache"
        },
        {
          "key": "B",
          "text": "Cả 3 ý trên đều đúng"
        },
        {
          "key": "C",
          "text": "RAM là bộ nhớ dữ liệu tạm thời và không thể lưu dữ liệu sau khi mất điện"
        },
        {
          "key": "D",
          "text": "Nó chỉ có thể được đọc một cách tuần tự"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "RAM (Random Access Memory) là bộ nhớ truy cập ngẫu nhiên, thuộc loại bộ nhớ khả biến (volatile) nên dữ liệu sẽ mất hoàn toàn khi tắt nguồn/mất điện. Ý A sai vì Cache nhanh hơn RAM; ý D sai vì RAM đọc ngẫu nhiên theo địa chỉ chứ không phải tuần tự.\n📌 **Kiến thức liên quan:** Phân cấp bộ nhớ từ nhanh đến chậm (và đắt đến rẻ): Thanh ghi → Cache (L1/L2/L3) → RAM → SSD/HDD.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0146",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Cây thư mục: /home/userx/Pictures/{Dog,Cat}. Đang ở /home/userx/Pictures/Cat, muốn sang Dog (chọn tất cả đúng):",
      "options": [
        {
          "key": "A",
          "text": "cd ../Dog"
        },
        {
          "key": "B",
          "text": "cd ~/Pictures/Dog"
        },
        {
          "key": "C",
          "text": "cd /home/userx/Pictures/Dog"
        },
        {
          "key": "D",
          "text": "cd /Pictures/Dog"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "explanation": "Từ `/home/userx/Pictures/Cat` sang `Dog`, có 3 cách đúng: **(A) `cd ../Dog`** (đường dẫn tương đối: lùi về cha `Pictures` rồi vào `Dog`), **(B) `cd ~/Pictures/Dog`** (`~` tương đương `/home/userx`), và **(C) `cd /home/userx/Pictures/Dog`** (đường dẫn tuyệt đối). Phương án D (`cd /Pictures/Dog`) sai vì không có `/Pictures` ngay dưới root `/`.\n📌 **Kiến thức liên quan:** Trong Linux, `/` ở đầu luôn là thư mục gốc (root directory), còn `~` đại diện cho thư mục home của người dùng hiện hành.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0147",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": true,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Semaphore là một ________ dùng để giải quyết vấn đề tranh chấp tài nguyên.",
      "options": [
        {
          "key": "A",
          "text": "Không ý nào đúng"
        },
        {
          "key": "B",
          "text": "phần cứng của hệ thống"
        },
        {
          "key": "C",
          "text": "biến số nguyên"
        },
        {
          "key": "D",
          "text": "chương trình đặc biệt của hệ thống"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Semaphore** là một **biến số nguyên** (được khởi tạo giá trị không âm) chỉ có thể truy cập thông qua hai thao tác nguyên tử `wait`/`P` và `signal`/`V` do HĐH hỗ trợ để giải quyết bài toán đồng bộ và tranh chấp tài nguyên.\n📌 **Kiến thức liên quan:** Khác với biến cờ thông thường ở user space, phép toán trên semaphore đảm bảo tính nguyên tử (atomic) và cho phép tiến trình ngủ chờ (block) thay vì busy waiting.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0148",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Trong Linux, câu lệnh nào dùng để tạm ngừng tiến trình PID = 1010?",
      "options": [
        {
          "key": "A",
          "text": "kill -CONT 1010"
        },
        {
          "key": "B",
          "text": "kill -TSTP 1010"
        },
        {
          "key": "C",
          "text": "kill -KILL 1010"
        },
        {
          "key": "D",
          "text": "kill 1010"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong Linux, lệnh **`kill -TSTP 1010`** gửi tín hiệu `SIGTSTP` (Terminal Stop — tương đương nhấn `Ctrl+Z`) để **tạm ngừng (suspend)** tiến trình có PID = 1010. Phân biệt các lệnh còn lại:\n- `kill -CONT 1010`: tiếp tục chạy tiến trình đang tạm ngừng.\n- `kill -KILL 1010` (`-9`): buộc dừng ngay lập tức không thể chặn.\n- `kill 1010`: gửi `SIGTERM` (`-15`) yêu cầu kết thúc bình thường.\n📌 **Kiến thức liên quan:** Ngoài `SIGTSTP` (có thể bắt/bỏ qua bởi tiến trình), Linux còn có `SIGSTOP` để tạm ngừng bắt buộc không thể chặn.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0149",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Thuật toán lập lịch Round Robin thuộc loại ________",
      "options": [
        {
          "key": "A",
          "text": "Cả preemptive và non-preemptive"
        },
        {
          "key": "B",
          "text": "Không thuộc cả hai"
        },
        {
          "key": "C",
          "text": "Non-preemptive scheduling"
        },
        {
          "key": "D",
          "text": "Preemptive scheduling"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "**Round Robin (RR)** thuộc loại **Preemptive scheduling** (lập lịch không độc quyền / có trưng dụng) vì mỗi tiến trình chỉ được chạy tối đa một lượng tử thời gian (time quantum `q`); hết `q` mà chưa xong sẽ bị ngắt đồng hồ thu hồi CPU và đưa về cuối hàng đợi Ready.\n📌 **Kiến thức liên quan:** Chọn `q` quá lớn thì RR suy biến thành FCFS; chọn `q` quá nhỏ thì chi phí context switch tăng cao làm giảm hiệu suất CPU.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0150",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Ba bước CPU: Fetch, Decode, Execute. Ở bước Execute, CPU sẽ làm gì? (chọn đúng)",
      "options": [
        {
          "key": "A",
          "text": "Phản hồi các lệnh chương trình"
        },
        {
          "key": "B",
          "text": "Dịch chương trình sang mã nhị phân"
        },
        {
          "key": "C",
          "text": "Theo dõi vị trí và trạng thái hiện tại của câu lệnh"
        },
        {
          "key": "D",
          "text": "Sử dụng ALU… (thực hiện phép toán/logic)"
        },
        {
          "key": "E",
          "text": "Di chuyển dữ liệu từ bộ nhớ sang vị trí khác"
        },
        {
          "key": "F",
          "text": "Nhảy sang các địa chỉ khác (theo lệnh rẽ nhánh/nhảy)"
        }
      ],
      "correct": [
        "D",
        "E",
        "F"
      ],
      "explanation": "Chu kỳ hoạt động của CPU gồm 3 bước: Fetch (nạp lệnh từ RAM), Decode (giải mã lệnh) và Execute (thực thi). Ở bước Execute, CPU thực hiện một trong các thao tác: tính toán số học/logic bằng ALU (D), di chuyển dữ liệu giữa thanh ghi và bộ nhớ (E), hoặc thay đổi PC để nhảy tới địa chỉ khác theo lệnh rẽ nhánh (F).\n📌 **Kiến thức liên quan:** Các bước Fetch và Decode do Control Unit (CU) điều phối dựa trên thanh ghi PC và IR.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0151",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": true,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Khi một tiến trình tạo tiến trình mới bằng fork(), trạng thái nào sau đây được chia sẻ giữa cha và con?",
      "options": [
        {
          "key": "A",
          "text": "Phân đoạn bộ nhớ chia sẻ (dùng chung)"
        },
        {
          "key": "B",
          "text": "Thanh ghi PC"
        },
        {
          "key": "C",
          "text": "Heap"
        },
        {
          "key": "D",
          "text": "Stack"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Sau lệnh `fork()`, tiến trình cha và tiến trình con có bản sao riêng biệt của **Stack**, **Heap** và **thanh ghi PC**; chỉ các **phân đoạn bộ nhớ chia sẻ (shared memory segments)** (và các open file descriptions) là được chia sẻ chung giữa cha và con.\n📌 **Kiến thức liên quan:** Linux dùng kỹ thuật **Copy-on-Write (COW)** để cha và con tạm dùng chung trang vật lý cho đến khi một bên ghi dữ liệu thì mới sao chép trang riêng.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0152",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
      "extId": "fork_exit_zombie"
    },
    {
      "question": "Dung lượng RAM có giới hạn, làm thế nào HĐH cho phép nhiều chương trình được tải vào bộ nhớ?",
      "options": [
        {
          "key": "A",
          "text": "Cơ chế ưu tiên"
        },
        {
          "key": "B",
          "text": "Cơ chế hoán đổi"
        },
        {
          "key": "C",
          "text": "Không dùng cơ chế gì"
        },
        {
          "key": "D",
          "text": "Cơ chế nén"
        },
        {
          "key": "E",
          "text": "Chạy “lạch”, ép mua thêm RAM"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi RAM có giới hạn, HĐH sử dụng **cơ chế hoán đổi (Swapping)** để chuyển tạm tiến trình chưa cần thực thi từ RAM ra vùng swap trên đĩa, nhường chỗ nạp các chương trình khác vào bộ nhớ chính.\n📌 **Kiến thức liên quan:** Swapping kết hợp với lập lịch trung hạn (medium-term scheduler) để kiểm soát mức độ đa chương.",
      "examSets": [
        "midterm_k22_k23"
      ],
      "sources": [
        "All_midtermexam_k22_k23.txt"
      ],
      "id": "Q0153",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Một đĩa cứng HDD vật lý của máy IBM PC có 65536 cylinders, 16 heads, 128 sectors/1 track, và 512 bytes/1 sector. Kích thước của đĩa là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "33.5 GB."
        },
        {
          "key": "B",
          "text": "67 GB."
        },
        {
          "key": "C",
          "text": "64 GB."
        },
        {
          "key": "D",
          "text": "31.5 GB."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Áp dụng công thức dung lượng đĩa `C × H × S × Bytes/sector`:\n- Tổng số sector: `65,536 × 16 × 128 = 2^16 × 2^4 × 2^7 = 2^27 sectors`.\n- Tổng số byte: `2^27 × 512 = 2^27 × 2^9 = 2^36 bytes`.\n- Đổi sang GB (`1 GB = 2^30 bytes`): `2^36 / 2^30 = 2^6 = 64 GB` (chọn C).\n📌 **Kiến thức liên quan:** Lưu ý không nhầm giữa **tổng số sector** (`C × H × S`) và **tổng số byte** (`C × H × S × 512`).",
      "examSets": [
        "chi_thao"
      ],
      "sources": [
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0154",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Công thức tính dung lượng đĩa CHS: Dung lượng = Cylinders × Heads × (Sectors/track) × (Bytes/sector), rồi chia cho 2^30 (1024^3) để đổi sang GB.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Sử dụng giải pháp sleep và wakeup trong giao tiếp liên tiến trình sẽ ______ và ______. (lựa chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "gây ra vấn đề đảo ngược quyền ưu tiên"
        },
        {
          "key": "B",
          "text": "không lãng phí thời gian của CPU"
        },
        {
          "key": "C",
          "text": "làm cho tiến trình bị chặn lại khi không thể vào CS cho đến khi tiến trình khác thức nó dậy"
        },
        {
          "key": "D",
          "text": "gây ra những hiệu quả không mong muốn"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Giải pháp **Sleep và Wakeup** giúp **không lãng phí thời gian CPU** (**B**) bằng cách **chặn (block/sleep) tiến trình khi không thể vào vùng găng cho đến khi tiến trình khác đánh thức nó dậy** (**C**), thay vì chạy vòng lặp chờ tích cực (busy waiting).\n📌 **Kiến thức liên quan:** Lưu ý rằng Sleep/Wakeup nếu không kết hợp cơ chế nguyên tử (như Semaphore) có thể gặp lỗi **Lost Wakeup**.",
      "examSets": [
        "chi_thao"
      ],
      "sources": [
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0155",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": true,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Giả sử một máy tính với 4 page frame (0-3). Thời gian nạp (Loaded), thời gian truy cập sau cùng (Last Ref.), giá trị của bit R, M của mỗi trang được cho như hình (thời gian được tính là clock ticks). Hỏi trang nào sẽ được thay thế khi lỗi trang xảy ra nếu sử dụng thuật toán thay thế trang NRU (Hình QN51)?\n+------+--------+----------+---+---+\n| Page | Loaded | Last Ref. | R | M |\n+------+--------+----------+---+---+\n|  0   |  230   |   285    | 1 | 0 |\n|  1   |  120   |   285    | 0 | 0 |\n|  2   |  140   |   270    | 0 | 1 |\n|  3   |  110   |   280    | 1 | 1 |\n+------+--------+----------+---+---+",
      "options": [
        {
          "key": "A",
          "text": "Trang 1"
        },
        {
          "key": "B",
          "text": "Trang 0"
        },
        {
          "key": "C",
          "text": "Trang 2"
        },
        {
          "key": "D",
          "text": "Trang 3"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo thuật toán **NRU**, phân lớp theo (R, M): Trang 1 có `(0, 0)` → Lớp 0; Trang 2 có `(0, 1)` → Lớp 1; Trang 0 có `(1, 0)` → Lớp 2; Trang 3 có `(1, 1)` → Lớp 3. Chọn lớp thấp nhất khác rỗng là Lớp 0 ⇒ thay thế **Trang 1**.\n📌 **Kiến thức liên quan:** NRU định kỳ xóa bit R về 0 sau mỗi chu kỳ ngắt đồng hồ để phân biệt trang mới dùng gần đây.",
      "examSets": [
        "chi_thao"
      ],
      "sources": [
        "Chi_Thao.txt"
      ],
      "id": "Q0156",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Giả sử TLB (Translation Lookaside Buffer) được cho như hình sau. Điều gì sẽ xảy ra nếu CPU cố gắng thực hiện lệnh write lên trang ảo thứ 25? (Hình QN31)\n+-------+--------------+----------+------------+-------------------+\n| Valid | Virtual page  | Modified | Protection | Page frame number |\n+-------+--------------+----------+------------+-------------------+\n|   1   |     144       |    1     |    RW      |        35         |\n|   1   |      25       |    0     |    R X     |        45         |\n|   1   |     130       |    1     |    RW      |        52         |\n|   1   |     129       |    1     |    RW      |        55         |\n|   1   |      29       |    0     |    R X     |        44         |\n|   1   |      30       |    0     |    R X     |        33         |\n|   1   |     800       |    1     |    RW      |        75         |\n|   1   |     891       |    1     |    RW      |        15         |\n+-------+--------------+----------+------------+-------------------+",
      "options": [
        {
          "key": "A",
          "text": "Lệnh bảo vệ trang sinh ra."
        },
        {
          "key": "B",
          "text": "Khung trang thứ 45 sẽ được tham chiếu."
        },
        {
          "key": "C",
          "text": "Lỗi trang xảy ra."
        },
        {
          "key": "D",
          "text": "Khung trang thứ 45 sẽ được chỉnh sửa."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tra TLB tại dòng `Virtual page = 25`: `Valid = 1`, `Protection = R X` (chỉ đọc và thực thi, không có quyền ghi `W`), `Page frame = 45`. Do CPU thực hiện lệnh `write`, MMU báo lỗi vi phạm quyền ⇒ **Lệnh bảo vệ trang sinh ra (Protection fault)**.\n📌 **Kiến thức liên quan:** Nếu là lệnh đọc hoặc thực thi mã trên trang 25 thì hợp lệ và truy cập khung trang 45.",
      "examSets": [
        "chi_thao"
      ],
      "sources": [
        "Chi_Thao.txt"
      ],
      "id": "Q0157",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Vấn đề với Test-and-Set khi nhiều tiến trình đang chờ để vào Critical Section, ________ có thể xảy ra vì các tiến trình chống lại việc truy cập vào tập tài nguyên.",
      "options": [
        {
          "key": "A",
          "text": "deadlock"
        },
        {
          "key": "B",
          "text": "starvation"
        },
        {
          "key": "C",
          "text": "error"
        },
        {
          "key": "D",
          "text": "synchronization"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi nhiều tiến trình cùng chờ vào Critical Section bằng lệnh **Test-and-Set (TSL)** cơ bản, vì không có hàng đợi đảm bảo thứ tự công bằng (vi phạm Bounded Waiting), một tiến trình có thể bị chờ mãi không được vào vùng găng — hiện tượng **starvation**.\n📌 **Kiến thức liên quan:** Ba điều kiện kinh điển của bài toán vùng găng (Silberschatz) là Mutual Exclusion, Progress và Bounded Waiting; TSL cơ bản chỉ thỏa 2 điều kiện đầu.",
      "examSets": [
        "chi_thao"
      ],
      "sources": [
        "Chi_Thao.txt",
        "HN14.docx"
      ],
      "id": "Q0158",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Một tiến trình đang chạy thực hiện ở chế độ user và gọi 1 dịch vụ của hệ điều hành, nó cần phải thực thi ________ để chuyển điều khiển sang hệ điều hành.",
      "options": [
        {
          "key": "A",
          "text": "một system call"
        },
        {
          "key": "B",
          "text": "một lệnh trap"
        },
        {
          "key": "C",
          "text": "một ngắt hoặc một lệnh trap"
        },
        {
          "key": "D",
          "text": "chuyển đổi (switching)"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi tiến trình ở User mode chủ động gọi dịch vụ của HĐH (system call), CPU phải thực thi lệnh `trap` (ngắt mềm / software interrupt) để chuyển sang Kernel mode một cách đồng bộ. (Ngắt cứng `interrupt` phát sinh bất đồng bộ từ thiết bị I/O hoặc timer, không phải lệnh do tiến trình gọi dịch vụ thực thi).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0159",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "Giả sử không gian địa chỉ ảo 2^32 byte, kích thước trang là 2^12 bytes và sử dụng bảng trang 2 mức (10 bits cho mức 1 và 10 bits cho mức 2). Nếu địa chỉ ảo là 0x00801005 ở hệ 16, thì giá trị PT1, PT2, offset là bao nhiêu trong hệ 10",
      "options": [
        {
          "key": "A",
          "text": "PT1 = 10; PT2 = 1; offset = 5"
        },
        {
          "key": "B",
          "text": "PT1 = 2; PT2 = 8; offset = 5"
        },
        {
          "key": "C",
          "text": "PT1 = 10; PT2 = 8; offset = 5"
        },
        {
          "key": "D",
          "text": "PT1 = 2; PT2 = 1; offset = 5"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đổi `0x00801005` sang nhị phân 32 bit và tách `[10 bit PT1 | 10 bit PT2 | 12 bit offset]`:\n`0000 0000 10 | 00 0000 0001 | 0000 0000 0101`\n- PT1 = `10`₂ = **2**\n- PT2 = `1`₂ = **1**\n- offset = `101`₂ = **5**\n📌 **Kiến thức liên quan:** Cách tính nhanh bằng hex: 3 ký tự hex cuối (`005`) là 12 bit offset = 5; 20 bit đầu là `0x00801` = `0000000010` (2) và `0000000001` (1).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0160",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi địa chỉ hex thành chuỗi nhị phân 32 bit, rồi tách từ trái sang phải theo đúng số bit của PT1, PT2 và offset (offset = log2(kích thước trang)). Mẹo: 1 chữ số hex = 4 bit!",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Để thực thi một system call ở chế độ user, các bước thực hiện theo thứ tự nào?\n1. System call được xác định và thực hiện.\n2. Put các tham số của system call vào stack\n3. Ngắt xảy ra để chuyển từ chế độ user sang chế độ kernel.\n4. Sau khi hoàn tất, ngắt xảy ra lần nữa để chuyển sang chế độ user.\n5. Điều khiển được quay lại system call",
      "options": [
        {
          "key": "A",
          "text": "2,3,1,5,4"
        },
        {
          "key": "B",
          "text": "1,2,3,4,5"
        },
        {
          "key": "C",
          "text": "3,2,1,4,5"
        },
        {
          "key": "D",
          "text": "2,3,1,4,5"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Để gọi một system call từ user mode, chương trình phải đẩy các tham số vào stack trước (2), sau đó kích hoạt trap/ngắt chuyển sang kernel mode (3), nhân HĐH xác định và thực hiện dịch vụ (1), rồi chuyển lại user mode (4) và trả quyền điều khiển về sau lời gọi (5).\n📌 **Kiến thức liên quan:** Các bước chuyển chế độ (mode switch) có chi phí cao hơn lời gọi hàm thông thường nhưng cần thiết để bảo vệ hệ thống.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0161",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Giả sử rằng một máy tính với địa chỉ ảo 48 bits và địa chỉ vật lý 32 bits. Nếu kích thước 1 trang là 8KB thì số trang ảo sẽ là ____",
      "options": [
        {
          "key": "A",
          "text": "2^34"
        },
        {
          "key": "B",
          "text": "2^33"
        },
        {
          "key": "C",
          "text": "2^35"
        },
        {
          "key": "D",
          "text": "2^32"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Không gian địa chỉ ảo = 2^48. Kích thước 1 trang = 8KB = 2^13 B (offset = 13 bit). Vậy số trang ảo = 2^48 / 2^13 = 2^35.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0162",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi kích thước 1 trang về lũy thừa của 2 (số bit offset = log2(kích thước trang)). Số trang ảo = 2^(số bit địa chỉ ảo − số bit offset).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Các yêu cầu truy xuất được gửi đến hàng đợi của đĩa theo thứ tự: 71, 147, 30, 4, 124, 23, 200 và 76. Giả sử rằng đầu từ đang xuất phát ở cylinder 60. Thứ tự thực hiện sẽ như thế nào nếu sử dụng thuật toán SSF?",
      "options": [
        {
          "key": "A",
          "text": "60, 30, 23, 4, 71, 76, 124, 147, 200"
        },
        {
          "key": "B",
          "text": "60, 71, 76, 124, 147, 200, 30, 23, 4"
        },
        {
          "key": "C",
          "text": "60, 71, 76, 30, 23, 4, 124, 147, 200"
        },
        {
          "key": "D",
          "text": "60, 71, 76, 124, 23, 4, 30, 147, 200"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thuật toán **SSF (SSTF — Shortest Seek First)** luôn chọn cylinder gần đầu từ hiện tại nhất:\n- Từ `60` → **71** (11) → **76** (5).\n- Từ `76`: khoảng cách đến `30` là `46`, đến `124` là `48` → chọn **30**.\n- Từ `30` → **23** (7) → **4** (19) → **124** (120) → **147** (23) → **200** (53).\n⇒ Thứ tự: **60, 71, 76, 30, 23, 4, 124, 147, 200** (chọn C).\n📌 **Kiến thức liên quan:** SSTF/SSF tối ưu khoảng cách cục bộ tại mỗi bước nhưng có nguy cơ gây bỏ đói (starvation) nếu liên tục có yêu cầu mới gần vị trí hiện tại.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0163",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SSTF: Ở mỗi bước, tính khoảng cách `|vị trí hiện tại − ứng viên|` và luôn chọn yêu cầu gần đầu từ nhất.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Phát biểu nào sau đây về thiết bị block là sai (Có thể chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Kích thước các block trong phạm vi từ 512 bytes đến 64KB"
        },
        {
          "key": "B",
          "text": "Lệnh mức thấp thường là get, put"
        },
        {
          "key": "C",
          "text": "Lưu trữ thông tin theo dãy các ký tự"
        },
        {
          "key": "D",
          "text": "Có thể đọc hoặc ghi trên từng block riêng biệt"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "explanation": "Đề hỏi phát biểu **SAI** về thiết bị **block**:\n- **B (Sai → Chọn)** & **C (Sai → Chọn):** Lệnh `get`, `put` và lưu trữ theo dãy ký tự liên tiếp là đặc điểm của thiết bị **character**.\n- **A, D (Đúng):** Thiết bị block có kích thước khối từ 512B đến 64KB và có thể đọc/ghi độc lập từng block.\n📌 **Kiến thức liên quan:** Block device (HDD, SSD, USB) truy cập ngẫu nhiên theo khối (có `seek`); Character device (bàn phím, chuột, máy in) truy cập tuần tự theo dòng ký tự (không `seek`).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0164",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Giả sử rằng có các trang lần lượt nạp vào bộ nhớ theo thứ tự ABCDEFGH, bit R của các trang từ A đến H theo thứ tự như sau: 11011011. Nếu lỗi trang xảy ra thì trang nào sẽ được thay thế nếu sử dụng thuật toán Second chance?",
      "options": [
        {
          "key": "A",
          "text": "Trang B"
        },
        {
          "key": "B",
          "text": "Trang D"
        },
        {
          "key": "C",
          "text": "Trang A"
        },
        {
          "key": "D",
          "text": "Trang C"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Dãy bit R theo thứ tự nạp là `11011011`: các trang đầu có `R = 1` lần lượt được hạ xuống `R = 0` và đưa về cuối hàng đợi; trang đầu tiên có `R = 0` ngay khi xét tới là vị trí thứ 3 (`C`) → Đáp án: **Trang C**.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0165",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Duyệt lần lượt từ trang đầu hàng đợi FIFO: nếu `R = 1` thì đặt lại `R = 0` và chuyển xuống cuối hàng đợi (tha mạng); trang **đầu tiên** gặp có `R = 0` sẽ bị thay thế.",
      "extId": "page_replacement"
    },
    {
      "question": "Chống phân mảnh (defragmentation) là gì?",
      "options": [
        {
          "key": "A",
          "text": "Sắp xếp lại các tiến trình trong hàng đợi để được xử lý."
        },
        {
          "key": "B",
          "text": "Sắp xếp các tập tin trong ổ đĩa lại để chúng chiếm không gian lưu trữ liền kề"
        },
        {
          "key": "C",
          "text": "Sắp xếp lại dữ liệu trong bộ nhớ RAM"
        },
        {
          "key": "D",
          "text": "Tăng tốc độ xử lí"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chống phân mảnh đĩa gom các block rời rạc của cùng một tập tin về liên tiếp nhau trên đĩa cứng để giảm thời gian di chuyển đầu đọc và tăng tốc độ đọc/ghi.\n→ Đáp án đúng: Sắp xếp các tập tin trong ổ đĩa lại để chúng chiếm không gian lưu trữ liền kề.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0166",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Chống phân mảnh đĩa (Defragmentation) sắp xếp lại các mảnh của file nằm rải rác trên ổ đĩa về liền kề nhau (khác với nén RAM).",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Phát biểu nào sau đây về thiết bị block là đúng? (Có thể chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "Kích thước các block trong phạm vi từ 512 Bytes đến 64KB"
        },
        {
          "key": "B",
          "text": "Có thể đọc hoặc ghi trên từng block riêng biệt"
        },
        {
          "key": "C",
          "text": "Lệnh mức thấp thường là get, put"
        },
        {
          "key": "D",
          "text": "Lưu trữ thông tin theo dãy các ký tự."
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Thiết bị **block** (như đĩa cứng, SSD, USB) có hai đặc trưng cơ bản:\n- **A (Đúng):** Lưu thông tin thành các khối kích thước cố định, thường từ 512 Bytes đến 64 KB.\n- **B (Đúng):** Mỗi block có địa chỉ riêng nên có thể đọc hoặc ghi độc lập từng block.\n- **C, D (Sai):** Là đặc điểm của thiết bị **character**.\n📌 **Kiến thức liên quan:** Phân loại thiết bị I/O theo Tanenbaum (MOS Ch.5.1.1): Block devices vs Character devices.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0167",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": true,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Một tiến trình thực thi code sau tạo thêm bao nhiêu tiến trình con mới (không tính tiến trình cha ban đầu)?\n#include <sys/types.h>\n#include<unistd.h>\nint main()\n{ fork();\n  fork();\n  return 0;\n}",
      "options": [
        {
          "key": "A",
          "text": "8"
        },
        {
          "key": "B",
          "text": "7"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "5"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "2 lệnh fork() liên tiếp tạo tổng cộng 2^2 = 4 tiến trình (gồm 1 tiến trình cha ban đầu và 3 tiến trình con mới được sinh ra).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0168",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Nhận xét nào sau đây là đúng?\n1. Lập lịch theo thuật toán SRTF có thể dẫn tới starvation CPU - tiến trình ở trong hàng đợi quá lâu, nhưng không được cung cấp CPU để sử dụng\n2. Lập lịch theo mức ưu tiên có thể dẫn tới starvation CPU\n3. Giải pháp Aging có thể khắc phục được vấn đề starvation CPU.",
      "options": [
        {
          "key": "A",
          "text": "2 và 3"
        },
        {
          "key": "B",
          "text": "1 và 3"
        },
        {
          "key": "C",
          "text": "1,2,3"
        },
        {
          "key": "D",
          "text": "1"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Cả 3 nhận xét đều đúng:\n- **1 đúng**: SRTF luôn ưu tiên tiến trình có thời gian còn lại ngắn nhất nên tiến trình dài có thể bị starvation.\n- **2 đúng**: Priority scheduling luôn ưu tiên tiến trình mức ưu tiên cao nên tiến trình mức ưu tiên thấp có thể bị starvation.\n- **3 đúng**: Kỹ thuật **Aging** tăng dần độ ưu tiên của các tiến trình phải chờ lâu trong hàng đợi Ready, đảm bảo cuối cùng chúng sẽ được cấp CPU.\n📌 **Kiến thức liên quan:** FCFS và Round Robin không bị starvation vì mọi tiến trình đều lần lượt đến lượt phục vụ.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0169",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Phát biểu nào sau đây về BIOS là đúng? (Có thể chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "BIOS xác định thiết bị boot bằng cách cố gắng tìm danh sách các thiết bị được lưu trong bộ nhớ CMOS"
        },
        {
          "key": "B",
          "text": "BIOS không được lưu giữ trong flash RAM"
        },
        {
          "key": "C",
          "text": "BIOS không thể được update bởi hệ điều hành khi bugs được tìm thấy trên nó"
        },
        {
          "key": "D",
          "text": "BIOS chứa phần mềm I/O mức thấp, bao gồm các procedure để read bàn phím, write màn hình, và thực hiện I/O Disk"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "explanation": "- **A (Đúng):** BIOS xác định thiết bị boot bằng cách đọc danh sách thiết bị lưu trong bộ nhớ CMOS.\n- **D (Đúng):** BIOS chứa các thủ tục I/O mức thấp (đọc bàn phím, xuất màn hình, đọc/ghi đĩa).\n- **B, C (Sai):** BIOS được lưu trong Flash ROM/RAM và có thể cập nhật (flash) để sửa lỗi.\n📌 **Kiến thức liên quan:** Phân biệt BIOS (mã I/O mức thấp & khởi động, lưu trong Flash ROM) và CMOS (tham số cấu hình & đồng hồ, lưu trong RAM có pin nuôi).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0170",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": true,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Khi chuyển đổi giữa các tiến trình, phần nào sau đây không cần lưu lại?",
      "options": [
        {
          "key": "A",
          "text": "Tất cả ý trên."
        },
        {
          "key": "B",
          "text": "Các thanh ghi"
        },
        {
          "key": "C",
          "text": "Bộ đệm TLB (Translation Lookaside Buffer)"
        },
        {
          "key": "D",
          "text": "Bộ đếm chương trình (Program counter)"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi chuyển đổi ngữ cảnh (context switch), HĐH phải lưu **Program Counter (PC)** và **các thanh ghi** vào PCB; còn **bộ đệm TLB (Translation Lookaside Buffer)** không cần lưu lại vào PCB mà sẽ được xóa (flush) hoặc phân biệt bằng ASID/PCID khi đổi không gian địa chỉ.\n📌 **Kiến thức liên quan:** Việc mất hiệu lực TLB sau context switch gây ra nhiều TLB miss ban đầu cho tiến trình mới, là một phần chi phí gián tiếp của chuyển đổi tiến trình.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0171",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Khi chuyển ngữ cảnh (Context Switch) giữa hai tiến trình, HĐH phải lưu trạng thái thanh ghi CPU (PC, SP, PSW...), còn TLB/bộ đệm hay dữ liệu không cần lưu vào PCB.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Nhận xét nào sau đây là đúng?\nI. Lập lịch theo thuật toán SRTF có thể dẫn tới starvation CPU - tiến trình ở trong hàng đợi quá lâu, nhưng không được cung cấp CPU để sử dụng.\nII. Lập lịch theo thuật toán preemptive có thể dẫn tới starvation CPU.\nIII. Lập lịch theo thuật toán RR cho thời gian phản hồi tốt hơn so với thuật toán FCFS",
      "options": [
        {
          "key": "A",
          "text": "I và III"
        },
        {
          "key": "B",
          "text": "II và III"
        },
        {
          "key": "C",
          "text": "I, II và III"
        },
        {
          "key": "D",
          "text": "I"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Cả 3 nhận xét I, II, III đều đúng: **SRTF** có thể gây starvation cho tiến trình dài (**I**); lập lịch **preemptive** (như SRTF, Preemptive Priority) có thể gây starvation (**II**); và **Round Robin** chia đều lát cắt CPU nên có thời gian phản hồi tốt hơn **FCFS** (**III**).\n📌 **Kiến thức liên quan:** Thời gian phản hồi (Response Time) là khoảng thời gian từ khi tiến trình đến cho đến lần đầu tiên nó được cấp CPU — tiêu chí đặc biệt quan trọng ở hệ thống tương tác.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0172",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Giả sử trong hệ thống file của Linux, ta có cây thư mục sau:\n|-- home\n     |-- userx\n          |-- Pictures\n               |-- Dog\n               |-- Cat\n          |-- Documents\n|-- var\nNếu hiện tại thư mục hiện hành là /home/userx/Pictures/Dog, muốn thay đổi thư mục hiện hành sang Cat thì câu lệnh nào sau đây là sai?",
      "options": [
        {
          "key": "A",
          "text": "cd ../Cat"
        },
        {
          "key": "B",
          "text": "cd /Pictures/Cat"
        },
        {
          "key": "C",
          "text": "cd ~/Pictures/Cat"
        },
        {
          "key": "D",
          "text": "cd /home/userx/Pictures/Cat"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "`cd /Pictures/Cat` (B) là **SAI** vì bắt đầu bằng `/` (đường dẫn tuyệt đối từ root `/`), trong khi `Pictures` nằm dưới `/home/userx`. Các lệnh A (`cd ../Cat`), C (`cd ~/Pictures/Cat`), và D (`cd /home/userx/Pictures/Cat`) đều trỏ chính xác tới `/home/userx/Pictures/Cat`.\n📌 **Kiến thức liên quan:** Đường dẫn tuyệt đối luôn xuất phát từ `/`; đường dẫn tương đối xuất phát từ thư mục hiện hành (`.`, `..`).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0173",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Giả sử trong hệ thống file của Linux, ta có cây thư mục sau:\n|-- home\n     |-- userx\n          |-- Pictures\n               |-- Dog\n               |-- Cat\n          |-- Documents\n|-- var\nNếu hiện tại thư mục hiện hành là /home/userx/Pictures/Cat, muốn thay đổi thư mục hiện hành sang Dog thì câu lệnh nào sau đây là sai?",
      "options": [
        {
          "key": "A",
          "text": "cd /Pictures/Dog"
        },
        {
          "key": "B",
          "text": "cd ~/Pictures/Dog"
        },
        {
          "key": "C",
          "text": "cd /home/userx/Pictures/Dog"
        },
        {
          "key": "D",
          "text": "cd ../Dog"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "`cd /Pictures/Dog` (A) là **SAI** vì `/Pictures` không tồn tại ở thư mục gốc `/` (nó nằm trong `/home/userx`). Các lệnh B (`cd ~/Pictures/Dog`), C (`cd /home/userx/Pictures/Dog`), và D (`cd ../Dog`) đều hợp lệ.\n📌 **Kiến thức liên quan:** `..` chỉ thư mục cha trực tiếp; `~` chỉ thư mục home (`/home/userx`).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0174",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Khi bật nguồn, BIOS bắt đầu chạy và sau đó đọc Master Boot Record và nhảy đến đó. Chương trình boot này sau đó kiểm tra xem partition nào của đĩa hiện đang active. Chương trình boot làm thế nào để biết được partition nào đang active?",
      "options": [
        {
          "key": "A",
          "text": "Partition active cần phải được đánh dấu active trong boot sector"
        },
        {
          "key": "B",
          "text": "Partition active cần phải được đánh dấu active trong partition table"
        },
        {
          "key": "C",
          "text": "Partition active cần phải được đánh dấu active trong boot block"
        },
        {
          "key": "D",
          "text": "Partition active cần phải được đánh dấu active trong bootstrap loader."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong Master Boot Record (512 byte) có chứa bảng phân vùng (partition table, 64 byte gồm 4 mục cho 4 phân vùng chính). Mỗi mục có một byte cờ trạng thái (0x80 đánh dấu active), nhờ đó mã bootstrap trong MBR biết phân vùng nào đang active để nạp boot sector của phân vùng đó.\n📌 **Kiến thức liên quan:** Một đĩa dùng chuẩn MBR chỉ có tối đa 4 phân vùng chính (primary partition) và 1 phân vùng được đánh dấu active để khởi động.",
      "examSets": [
        "gg_form",
        "de_album"
      ],
      "sources": [
        "GG_Form (1).txt",
        "All_DeAlbum.txt"
      ],
      "id": "Q0175",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Magic number trên header của file thực thi nhằm để _____ và _____ (Có thể chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "cung cấp phương thức truy cập file"
        },
        {
          "key": "B",
          "text": "kiểm tra các thuộc tính của file"
        },
        {
          "key": "C",
          "text": "ngăn chặn việc thực thi ngẫu nhiên tệp không ở định dạng này"
        },
        {
          "key": "D",
          "text": "xác định file có thể thực thi"
        }
      ],
      "correct": [
        "C",
        "D"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch. 4.1.2), **magic number** nằm ở đầu header của tập tin thực thi nhằm **(D) xác định file có thể thực thi (đúng định dạng)** và **(C) ngăn chặn việc thực thi ngẫu nhiên tệp không ở định dạng này**.\n📌 **Kiến thức liên quan:** Ví dụ magic number của file ELF trên Linux là `7F 45 4C 46`, của file PE/EXE trên Windows là `4D 5A` (`MZ`).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0176",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": true,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Giả sử rằng một đĩa cứng với 32 head, 65536 sector/1 side. Hỏi đĩa này có dung lượng bao nhiêu MB?",
      "options": [
        {
          "key": "A",
          "text": "2GB"
        },
        {
          "key": "B",
          "text": "4GB"
        },
        {
          "key": "C",
          "text": "1GB"
        },
        {
          "key": "D",
          "text": "512MB"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Mỗi head tương ứng 1 mặt đĩa (side), mỗi sector = 512 bytes:\n- Dung lượng = `32 × 65,536 × 512 = 2^5 × 2^16 × 2^9 = 2^30 bytes = 1 GB` (chọn C).\n📌 **Kiến thức liên quan:** Khi tính dung lượng đĩa, luôn quy về lũy thừa của 2: `1 KB = 2^10`, `1 MB = 2^20`, `1 GB = 2^30` bytes.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0177",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Mỗi head ứng với 1 mặt đĩa. Dung lượng = Số head × Số sector/mặt × 512 bytes (1 GB = 2^30 bytes, 1 MB = 2^20 bytes).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trong kỹ thuật Bộ nhớ ảo. Để thay thế trang, bit Reference(R) được sử dụng trong thuật toán: (Có thể chọn nhiều đáp án)",
      "options": [
        {
          "key": "A",
          "text": "NRU"
        },
        {
          "key": "B",
          "text": "Second Chance"
        },
        {
          "key": "C",
          "text": "FIFO"
        },
        {
          "key": "D",
          "text": "Optimal"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "explanation": "Bit **Reference (R)** được sử dụng trong **NRU** (kết hợp R và M chia 4 lớp) và **Second Chance** (giữ lại trang có R = 1 bằng cách xóa R = 0 và đưa về cuối hàng đợi). FIFO và Optimal không dùng bit R.\n📌 **Kiến thức liên quan:** Các thuật toán khác cũng dùng bit R: Clock, Aging, WSClock.",
      "examSets": [
        "gg_form",
        "de_album"
      ],
      "sources": [
        "GG_Form (1).txt",
        "All_DeAlbum.txt"
      ],
      "id": "Q0178",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": true,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Hệ điều hành sử dụng FAT32 để quản lí các file trên đĩa. Nếu kích thước block là 4KB. Hỏi dung lượng của đĩa có thể lên đến bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "4TB"
        },
        {
          "key": "B",
          "text": "16TB"
        },
        {
          "key": "C",
          "text": "32TB"
        },
        {
          "key": "D",
          "text": "8TB"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo công thức đề thi: 2^32 cluster × 4KB (2^12 B) = 2^44 bytes = 16 TB. (Lưu ý thực tế FAT32 dùng 28 bit hiệu dụng nên ~1 TB).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0179",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Trong các đề thi học phần, công thức quy ước tính theo số phần tử tối đa của 32 bit địa chỉ cluster: 2^32 × kích thước 1 block (2^40 = 1TB).",
      "extId": "fat_system_details"
    },
    {
      "question": "Giả sử giải pháp để giải quyết vấn đề mutual-exclusion cho 2 tiến trình P0 và P1 có mức ưu tiên như nhau được mô tả như Hình. Tiến trình P0 vào CS khi turn = 0 và tiến trình P1 vào CS khi turn = 1. Tiến trình nào sẽ vào CS trước?\n\nMã giả (turn khởi tạo = 1):\nP0: while (turn != 0); CS(); turn = 1;\nP1: while (turn != 1); CS(); turn = 0;",
      "options": [
        {
          "key": "A",
          "text": "P1"
        },
        {
          "key": "B",
          "text": "Cả P0 và P1 đều vào CS"
        },
        {
          "key": "C",
          "text": "P0 và P1 chờ mãi mãi bên ngoài CS"
        },
        {
          "key": "D",
          "text": "P0"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Với `turn` khởi tạo bằng `1`: ở tiến trình P1, điều kiện `while (turn != 1);` là **sai** nên **P1** vào Critical Section ngay lập tức. Ở P0, điều kiện `while (turn != 0);` là **đúng** nên P0 phải chờ tích cực cho đến khi P1 xong và đặt `turn = 0`.\n📌 **Kiến thức liên quan:** Đây là thuật toán **Strict Alternation (luân phiên chặt)**, buộc hai tiến trình phải vào CS xen kẽ nhau `P1 → P0 → P1...` nên kém hiệu quả nếu một tiến trình chạy chậm ngoài CS.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0180",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Các yêu cầu truy xuất được gửi đến hàng đợi của đĩa theo thứ tự: 214, 154, 49, 126, 4, 23, và 70. Giả sử rằng đầu từ đang xuất phát ở cylinder 50. Tính tổng cộng đầu từ di chuyển qua bao nhiêu cylinder nếu sử dụng thuật toán SSF?",
      "options": [
        {
          "key": "A",
          "text": "300"
        },
        {
          "key": "B",
          "text": "Tất cả đều sai"
        },
        {
          "key": "C",
          "text": "320"
        },
        {
          "key": "D",
          "text": "310"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Thứ tự SSTF từ `50`: `50 → 49 → 70 → 23 → 4 → 126 → 154 → 214`. Tổng quãng đường = `1 + 21 + 47 + 19 + 122 + 28 + 60 = 298` cylinders (không khớp 300, 310 hay 320) → **Tất cả đều sai**.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0181",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "Tính tổng quãng đường đầu từ theo SSTF xuất phát từ `50`: luôn nhảy tới cylinder gần nhất rồi cộng dồn `|vị trí mới − vị trí cũ|`.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Một máy tính cung cấp 65536 khung trang và kích thước của mỗi khung trang là 4096 bytes, địa chỉ vật lý sẽ là bao nhiêu bits?",
      "options": [
        {
          "key": "A",
          "text": "28 bits"
        },
        {
          "key": "B",
          "text": "25 bits"
        },
        {
          "key": "C",
          "text": "26 bits"
        },
        {
          "key": "D",
          "text": "27 bits"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Có `65536 = 2^16` khung trang, mỗi khung `4096 B = 2^12 B` → tổng dung lượng vật lý `2^16 × 2^12 = 2^28 B` → địa chỉ vật lý dài **28 bits**.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0182",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Địa chỉ vật lý (theo byte) = `log2(Số khung trang) + log2(Kích thước 1 khung trang)`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Phát biểu nào sau đây về thiết bị character là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Lưu giữ thông tin theo dãy các ký tự liên tiếp"
        },
        {
          "key": "B",
          "text": "Các thao tác trên thiết bị character là put,get"
        },
        {
          "key": "C",
          "text": "Không có bất cứ thao tác tìm kiếm (seek) nào"
        },
        {
          "key": "D",
          "text": "Tất cả đều đúng"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cả 3 phát biểu A, B, C đều mô tả đúng bản chất thiết bị **character** (bàn phím, chuột, máy in, card mạng): lưu/truyền dãy ký tự liên tiếp, thao tác cơ bản `put`/`get`, không có thao tác tìm kiếm (`seek`) → chọn **D (Tất cả đều đúng)**.\n📌 **Kiến thức liên quan:** Ngược lại với character device, **block device** (đĩa cứng, USB) chia dữ liệu thành khối cố định 512B–64KB, có địa chỉ riêng và hỗ trợ `seek`.",
      "examSets": [
        "gg_form",
        "de_album"
      ],
      "sources": [
        "GG_Form (1).txt",
        "All_DeAlbum.txt"
      ],
      "id": "Q0183",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Một đĩa cứng HDD vật lý của máy IBM PC có 65536 cylinders, 16 heads, 63 sectors/ 1 track, và 512 bytes/ 1 sector. Kích thước của đĩa là bao nhiêu",
      "options": [
        {
          "key": "A",
          "text": "31.5 GB"
        },
        {
          "key": "B",
          "text": "33.5 GB"
        },
        {
          "key": "C",
          "text": "63 GB"
        },
        {
          "key": "D",
          "text": "67 GB"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Dung lượng = 65,536 × 16 × 63 × 512 = 33,822,867,456 bytes ≈ 31.5 GB.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0184",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Công thức tính dung lượng đĩa CHS: Dung lượng = Cylinders × Heads × (Sectors/track) × (Bytes/sector), rồi chia cho 2^30 (1024^3) để đổi sang GB.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Cho biết địa chỉ vật lý (Cylinder 8, Head 0, Sector 5) tương ứng với sector vật lý nào trên đĩa mềm IBM 1.44MB chuẩn? Biết rằng đĩa này có 18 sectors/ 1 track và 80 cylinders trên toàn bộ đĩa",
      "options": [
        {
          "key": "A",
          "text": "295"
        },
        {
          "key": "B",
          "text": "294"
        },
        {
          "key": "C",
          "text": "293"
        },
        {
          "key": "D",
          "text": "292"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Số sector mỗi cylinder = 2 heads × 18 sectors/track = 36. Địa chỉ (C=8, H=0, S=5) ứng với sector logic (đánh số từ 1) = (8 × 2 + 0) × 18 + 5 = 293.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0185",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Công thức sector logic (đánh số từ 1) trên đĩa mềm 1.44MB (`2 heads`, `18 sectors/track`): `(Cylinder × 2 + Head) × 18 + Sector`.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Các yêu cầu truy xuất được gửi đến hàng đợi của đĩa theo thứ tự: 151, 47, 126, 4, 111, 23, 500, và 76. Giả sử rằng đầu từ đang xuất phát ở cylinder 50 và hướng di chuyển đang UP. Thứ tự thực hiện sẽ như thế nào nếu sử dụng thuật toán Elevator?",
      "options": [
        {
          "key": "A",
          "text": "50, 47, 23, 4, 76, 111, 126, 151, 500"
        },
        {
          "key": "B",
          "text": "50, 47, 76, 23, 4, 111, 126, 151, 500"
        },
        {
          "key": "C",
          "text": "50, 47, 23, 76, 111, 126, 151, 4, 500"
        },
        {
          "key": "D",
          "text": "50, 76, 111, 126, 151, 500, 47, 23, 4"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Sắp xếp các yêu cầu: `4, 23, 47, [50], 76, 111, 126, 151, 500`. Thuật toán **Elevator (SCAN/LOOK)** xuất phát ở `50`, hướng **UP**:\n- Đi lên (UP): `50 → 76 → 111 → 126 → 151 → 500`.\n- Đảo chiều đi xuống (DOWN): `500 → 47 → 23 → 4`.\n⇒ Thứ tự: **50, 76, 111, 126, 151, 500, 47, 23, 4** (chọn D).\n📌 **Kiến thức liên quan:** Thuật toán Elevator giữ 1 bit trạng thái hướng (UP/DOWN), phục vụ hết các yêu cầu theo hướng hiện tại trước khi đổi chiều.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0186",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều.",
      "extId": "disk_scheduling"
    },
    {
      "question": "ISR - Interrupt Service Routine là một tiến trình dịch vụ ngắt được khởi tạo bởi ngắt phần cứng, lệnh ngắt phần mềm hoặc ngoại lệ và được sử dụng để triển khai trình điều khiển thiết bị (device drivers) hoặc chuyển đổi giữa các chế độ hoạt động được bảo vệ như lời gọi hệ thống(system calls). CPU thường thực thi tiến trình dịch vụ ngắt _____",
      "options": [
        {
          "key": "A",
          "text": "bằng cách kiểm tra thanh ghi ngắt ở cuối chu kỳ tìm nạp"
        },
        {
          "key": "B",
          "text": "ngay khi một ngắt được đưa ra (raise)"
        },
        {
          "key": "C",
          "text": "bằng cách kiểm tra thanh ghi ngắt sau khi kết thúc việc thực hiện câu lệnh hiện tại"
        },
        {
          "key": "D",
          "text": "bằng cách kiểm tra thanh ghi ngắt tại các khoảng thời gian cố định"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Để không làm hỏng trạng thái thực thi dở dang của một lệnh máy, CPU kiểm tra tín hiệu/thanh ghi ngắt ngay sau khi hoàn tất việc thực hiện câu lệnh hiện tại; nếu có ngắt hợp lệ, CPU mới lưu ngữ cảnh (PC, PSW) và chuyển sang thực thi ISR tương ứng qua bảng vector ngắt.\n📌 **Kiến thức liên quan:** Cơ chế ngắt (Interrupt) là nền tảng cho I/O không đồng bộ, đa nhiệm chia sẻ thời gian (timer interrupt) và lời gọi hệ thống (trap).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0187",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Sau khi đĩa cứng được sản xuất, trước khi đưa vào sử dụng đĩa cứng cần phải được thực hiện theo thứ tự các bước nào sau đây?\n1. Đĩa cứng được phân vùng\n2. Mỗi tấm đĩa(platter) phải được thực hiện lệnh format ở mức thấp bởi phần mềm\n3. Thực hiện format mức cao cho mỗi partition",
      "options": [
        {
          "key": "A",
          "text": "3,2,1"
        },
        {
          "key": "B",
          "text": "1,2,3"
        },
        {
          "key": "C",
          "text": "2,1,3"
        },
        {
          "key": "D",
          "text": "2,3,1"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thứ tự chuẩn bị đĩa cứng trước khi sử dụng là **2 → 1 → 3** (C): **(2) Format mức thấp (low-level format)** tạo các track/sector vật lý trên từng platter → **(1) Phân vùng (partitioning)** chia đĩa thành các vùng logic và ghi bảng phân vùng vào MBR → **(3) Format mức cao (high-level format)** tạo cấu trúc hệ thống tập tin (boot block, FAT/i-node, root directory) trên từng phân vùng.\n📌 **Kiến thức liên quan:** Đĩa cứng hiện đại thường được nhà sản xuất format mức thấp sẵn; người dùng chủ yếu thực hiện bước phân vùng và format mức cao.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0188",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Kích thước của một đơn vị cấp phát (allocation unit) được thiết kế cực kỳ quan trọng trong quản lý bộ nhớ. Nếu một đơn vị cấp phát là 4 bytes, bộ nhớ 32n bits thì sẽ sử dụng n bits của Bitmap. Vì thế Bitmap sẽ cần ____ bộ nhớ",
      "options": [
        {
          "key": "A",
          "text": "n"
        },
        {
          "key": "B",
          "text": "1/32"
        },
        {
          "key": "C",
          "text": "8"
        },
        {
          "key": "D",
          "text": "1/8"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Mỗi đơn vị cấp phát là `4 bytes = 32 bits` và chỉ cần `1 bit` trong bitmap để biểu diễn trạng thái trống/đã dùng. Với tổng bộ nhớ `32n bits`, số đơn vị cấp phát là `32n / 32 = n`, nên bitmap tốn `n bits`. Tỉ lệ bộ nhớ bitmap chiếm dụng là `n / (32n) = 1/32` tổng bộ nhớ → chọn **B (`1/32`)**.\n📌 **Kiến thức liên quan:** Đơn vị cấp phát càng nhỏ thì bitmap càng lớn nhưng giảm phân mảnh trong; đơn vị cấp phát càng lớn thì bitmap càng gọn nhưng tăng phân mảnh trong.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0189",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Một máy tính cung cấp 4 khung trang (0-3) cho mỗi chương trình. Lần lượt các khung trang được truy cập theo thứ tự : 0 2 1 3 2 0 1 3 thì lỗi trang xảy ra. Vậy khung trang nào sẽ được thay thế nếu sử dụng thuật toán LRU.",
      "options": [
        {
          "key": "A",
          "text": "Khung trang 3"
        },
        {
          "key": "B",
          "text": "Khung trang 0"
        },
        {
          "key": "C",
          "text": "Khung trang 1"
        },
        {
          "key": "D",
          "text": "Khung trang 2"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Xét 4 trang đang nằm trong khung trước khi lỗi trang (`... 2, 0, 1, 3`): trang `3` vừa dùng gần nhất, tiếp theo là `1`, `0`, còn **Trang 2** lâu chưa được truy cập nhất nên bị thay thế.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0190",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "LRU (Least Recently Used) thay thế trang có lần tham chiếu gần nhất nằm xa hiện tại nhất (lâu chưa được dùng nhất).",
      "extId": "page_replacement"
    },
    {
      "question": "Bộ điều khiển của đĩa mềm sử dụng lệnh RECALIBRATE để",
      "options": [
        {
          "key": "A",
          "text": "Kiểm tra lỗi"
        },
        {
          "key": "B",
          "text": "Di chuyển cánh tay trỏ ra xa và thiết lập lại cylinder về 0"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Lệnh **RECALIBRATE** của bộ điều khiển đĩa mềm dùng để đưa cánh tay đầu từ ra biên ngoài cùng và **thiết lập lại chỉ số cylinder về 0** nhằm đồng bộ lại vị trí vật lý khi xảy ra lỗi seek (chọn B).\n📌 **Kiến thức liên quan:** Đây là cơ chế xử lý lỗi định vị đầu từ kinh điển ở bộ điều khiển đĩa mềm (Tanenbaum MOS Ch.5.4.3).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0191",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "_______ yêu cầu trình điều khiển các thiết bị (device driver) như một bộ dịch chuyển (translator) giữa thiết bị phần cứng và các ứng dụng hoặc hệ điều hành sử dụng nó.",
      "options": [
        {
          "key": "A",
          "text": "RAM"
        },
        {
          "key": "B",
          "text": "Disk"
        },
        {
          "key": "C",
          "text": "Register"
        },
        {
          "key": "D",
          "text": "Cache"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Disk (Đĩa)** là thiết bị ngoại vi I/O cần **device driver** đóng vai trò bộ chuyển dịch (translator) giữa các lời gọi I/O chuẩn của HĐH/ứng dụng và giao diện thanh ghi phần cứng của bộ điều khiển đĩa (chọn B). RAM, Register và Cache được CPU truy xuất trực tiếp bằng phần cứng.\n📌 **Kiến thức liên quan:** Device driver là lớp thứ 2 trong kiến trúc 4 lớp phần mềm I/O, giúp cô lập sự khác biệt phần cứng khỏi phần còn lại của HĐH.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0192",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Lệnh format mức cao trên mỗi partition của đĩa, nhằm mục đích ________",
      "options": [
        {
          "key": "A",
          "text": "Định dạng dãy các track, số sector trên mỗi track"
        },
        {
          "key": "B",
          "text": "đặt boot block, phần quản trị không gian free, root directory, và hệ thống file lên partition đó"
        },
        {
          "key": "C",
          "text": "định dạng số Cylinder và số sector"
        },
        {
          "key": "D",
          "text": "đọc boot sector từ partition này và chạy nó"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Format mức cao (high-level format)** trên mỗi partition có nhiệm vụ khởi tạo hệ thống tập tin logic: đặt **boot block**, cấu trúc quản trị không gian trống (FAT/bitmap), **root directory**, và các bảng siêu dữ liệu của hệ thống file lên partition đó → chọn **B**. (A và C là format mức thấp; D là tác vụ của MBR khi khởi động).\n📌 **Kiến thức liên quan:** Thứ tự định dạng đĩa: Low-level format → Partitioning → High-level format.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0193",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Phát biểu nào về data segment là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Data segment không thể swap ra đĩa"
        },
        {
          "key": "B",
          "text": "Data segment không thể tăng kích thước"
        },
        {
          "key": "C",
          "text": "Data segment đơn thuần chỉ là read-only"
        },
        {
          "key": "D",
          "text": "Data segment là nơi chứa tất cả các biến, string, array, và các dữ liệu khác của chương trình"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Data segment chứa các dữ liệu của chương trình như biến toàn cục, biến tĩnh, chuỗi và mảng; nó cho phép đọc/ghi, có thể mở rộng khi chạy và có thể được swap ra đĩa trong quản lý bộ nhớ ảo. Các phương án A, B, C đều sai vì mô tả nhầm đặc điểm của Text segment hoặc bộ nhớ kernel cố định.\n📌 **Kiến thức liên quan:** Không gian địa chỉ chuẩn của một tiến trình UNIX gồm 3 phân đoạn chính: Text, Data (gồm cả Heap) và Stack.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0194",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vùng nhớ tiến trình: Text segment chứa mã lệnh thực thi (read-only, kích thước cố định); Data segment chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể tăng/swap).",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Sau khi phân vùng đĩa được định dạng lần đầu tiên, bitmap sẽ như sau : 1000 0000 0000 0000 0000 (block đầu tiên được dùng cho root directory). Hệ thống file sử dụng kỹ thuật cấp phát liên tục và luôn luôn tìm block xuất phát free có số nhỏ nhất, sau đó lần lượt: Ghi file A - kích thước 6 block; ghi file B - kích thước 5 block; Xoá file A; Ghi file C - kích thước 8 block; Xoá file B. Hỏi bitmap bây giờ có nội dung?",
      "options": [
        {
          "key": "A",
          "text": "1000 0000 0000 1111 1111"
        },
        {
          "key": "B",
          "text": "1111 1110 0000 1100 0000"
        },
        {
          "key": "C",
          "text": "1111 1100 0000 1111 1111"
        },
        {
          "key": "D",
          "text": "1111 1110 0000 1111 1111"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Ban đầu: `1` + 19 số `0`. Ghi A(6) → bit 1..6; ghi B(5) → bit 7..11; xóa A → bit 1..6 trống (chỉ 6 ô, không đủ cho C=8!); ghi C(8) → bit 12..19; xóa B → bit 7..11 về 0. Kết quả: **1000 0000 0000 1111 1111**.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0195",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Vẽ 20 bit (bit 0 = `1` cho Root). Khi ghi file liên tục, tìm cụm bit `0` liên tiếp **đầu tiên** đủ độ dài; khi xóa file, trả các bit của file đó về `0`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Giả sử không gian địa chỉ ảo 2^32 byte, kích thước trang là 4KB và sử dụng bảng trang 2 mức (10 bits cho mức 1 và 10 bits cho mức 2). Nếu địa chỉ ảo là 0x00804005 ở hệ 16, thì giá trị PT1, PT2, offset là bao nhiêu trong hệ 10",
      "options": [
        {
          "key": "A",
          "text": "PT1 = 2, PT2 = 4; offset = 5"
        },
        {
          "key": "B",
          "text": "PT1 = 10, PT2 = 8; offset = 5"
        },
        {
          "key": "C",
          "text": "PT1 = 2, PT2 = 8; offset = 5"
        },
        {
          "key": "D",
          "text": "PT1 = 10, PT2 = 4; offset = 5"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đổi `0x00804005` sang nhị phân 32 bit và tách `[10 bit PT1 | 10 bit PT2 | 12 bit offset]`:\n`0000 0000 10 | 00 0000 0100 | 0000 0000 0101`\n- PT1 = **2**, PT2 = **4**, offset = **5**.\n📌 **Kiến thức liên quan:** 3 chữ số hex cuối (`005`) luôn là 12 bit offset khi kích thước trang là 4KB (2^12 byte).",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0196",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đổi địa chỉ hex thành chuỗi nhị phân 32 bit, rồi tách từ trái sang phải theo đúng số bit của PT1, PT2 và offset (offset = log2(kích thước trang)). Mẹo: 1 chữ số hex = 4 bit!",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Giả sử TLB (Translation Lookaside Buffer) được cho như bảng sau. Điều gì sẽ xảy ra nếu CPU cố gắng thực hiện lệnh write lên trang ảo thứ 25?\n\nTLB (Translation Lookaside Buffer):\nValid | Virtual page | Modified | Protection | Page frame number\n1     | 144          | 1        | RW         | 35\n1     | 25           | 0        | R X        | 45\n1     | 130          | 1        | RW         | 52\n1     | 129          | 1        | RW         | 55",
      "options": [
        {
          "key": "A",
          "text": "Khung trang thứ 45 sẽ được chỉnh sửa."
        },
        {
          "key": "B",
          "text": "Khung trang thứ 45 sẽ được tham chiếu"
        },
        {
          "key": "C",
          "text": "Lỗi trang xảy ra"
        },
        {
          "key": "D",
          "text": "Lệnh bảo vệ trang sinh ra"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong TLB, trang ảo 25 có `Valid = 1` và quyền `Protection = R X` (chỉ đọc/thực thi, không cho phép ghi). Khi CPU cố thực hiện lệnh `write`, MMU phát sinh **lỗi bảo vệ trang (Protection fault)**.\n📌 **Kiến thức liên quan:** TLB lưu cả bit Valid, Modified và Protection để MMU kiểm tra quyền truy cập ngay lập tức mà không cần tra bảng trang trong RAM.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0197",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Giả sử một máy tính với 16 bits địa chỉ ảo sử dụng bảng trang một mức và 15 bits địa chỉ vật lý. Nội dung bảng trang được cho như hình. Địa chỉ vật lý ra sẽ được MMU ánh xạ là bao nhiêu với địa chỉ ảo vào là 1001 0000 0000 0100?\n\nBảng trang một mức (16 bit địa chỉ ảo → 15 bit địa chỉ vật lý):\nVirtual page | Page frame number | P/A\n0            | 010               | 1\n1            | 011               | 1\n2            | 100               | 1\n3..14        | 000               | 0\n15           | 111               | 1",
      "options": [
        {
          "key": "A",
          "text": "110 0000 0000 0100"
        },
        {
          "key": "B",
          "text": "Lỗi trang"
        },
        {
          "key": "C",
          "text": "011 0000 0000 0100"
        },
        {
          "key": "D",
          "text": "001 0000 0000 0100"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Địa chỉ ảo 16 bit gồm 4 bit số hiệu trang ảo (vì có 16 trang 0..15) và 12 bit offset. Với `1001 0000 0000 0100`, VPN = `1001`₂ = **9**. Tra bảng trang thấy trang 9 có `P/A = 0` ⇒ trang chưa có trong RAM ⇒ **Lỗi trang (Page fault)**.\n📌 **Kiến thức liên quan:** Nếu trang có `P/A = 1`, địa chỉ vật lý = `[Page frame number (3 bit) | offset (12 bit)]`.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0198",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Bit Modified (M) được thiết kế trong Bảng trang nhằm mục đích _________",
      "options": [
        {
          "key": "A",
          "text": "làm giảm thời gian thay thế trang khi lỗi trang xảy ra"
        },
        {
          "key": "B",
          "text": "cấp phát động bộ nhớ"
        },
        {
          "key": "C",
          "text": "thực thi thuật toán thay thế trang FIFO"
        },
        {
          "key": "D",
          "text": "đánh dấu trang khi có bất kỳ thao tác tham chiếu đến trang"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Bit **Modified (M / Dirty bit)** đánh dấu trang có bị thay đổi nội dung hay không. Khi lỗi trang xảy ra và cần đuổi trang, nếu M = 0 thì không cần ghi trang ra đĩa, giúp **làm giảm thời gian thay thế trang**.\n📌 **Kiến thức liên quan:** Ghi một trang bẩn ra đĩa tốn thêm một thao tác disk I/O rất chậm so với chỉ đọc trang mới vào.",
      "examSets": [
        "gg_form"
      ],
      "sources": [
        "GG_Form (1).txt"
      ],
      "id": "Q0199",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Các yêu cầu truy xuất được gửi đến hàng đợi của đĩa theo thứ tự: 71, 147, 30, 4, 124, 23, 200, 76.\n   Giả sử rằng đầu từ đang xuất phát ở cylinder 60. Thứ tự thực hiện sẽ như thế nào nếu sử dụng thuật toán SSTF?",
      "options": [
        {
          "key": "A",
          "text": "60, 30, 23, 4, 71, 76, 124, 147, 200."
        },
        {
          "key": "B",
          "text": "60, 71, 76, 124, 23, 4, 30, 147, 200."
        },
        {
          "key": "C",
          "text": "60, 71, 76, 124, 147, 200, 30, 23, 4."
        },
        {
          "key": "D",
          "text": "60, 71, 76, 30, 23, 4, 124, 147, 200."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thuật toán **SSTF** (Shortest Seek Time First) từ `60`:\n- `60 → 71` (|71−60|=11) → `76` (5).\n- Từ `76`: so sánh `30` (46) < `124` (48) → chọn `30`.\n- `30 → 23` (7) → `4` (19) → `124` (120) → `147` (23) → `200` (53).\n⇒ Thứ tự: **60, 71, 76, 30, 23, 4, 124, 147, 200** (chọn D).\n📌 **Kiến thức liên quan:** SSTF luôn chọn yêu cầu gần vị trí hiện tại nhất, giảm thời gian tìm kiếm trung bình so với FCFS nhưng có thể gây bỏ đói (starvation).",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0200",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SSTF: Ở mỗi bước, tính khoảng cách `|vị trí hiện tại − ứng viên|` và luôn chọn yêu cầu gần đầu từ nhất.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Phát biểu nào sau đây về mô hình Client-Server là KHÔNG đúng?",
      "options": [
        {
          "key": "A",
          "text": "Hệ điều hành chia thành nhiều phần... mỗi phần nhỏ và dễ quản lý hơn."
        },
        {
          "key": "B",
          "text": "Kernel thực hiện điều khiển giao tiếp giữa các Client và Server."
        },
        {
          "key": "C",
          "text": "Mô hình Client-Server không thích hợp áp dụng cho các hệ phân tán."
        },
        {
          "key": "D",
          "text": "Tất cả các Server đều chạy ở chế độ User."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Phát biểu C là KHÔNG đúng vì mô hình Client-Server cực kỳ thích hợp cho hệ phân tán: client và server giao tiếp qua truyền thông điệp (message passing) nên có thể đặt trên các máy khác nhau nối mạng mà không cần thay đổi cơ chế giao tiếp. Các ý A, B, D đều là đặc trưng đúng của mô hình Client-Server/Microkernel.\n📌 **Kiến thức liên quan:** Ưu điểm lớn của Client-Server là nếu một server (như file server) gặp lỗi thì không làm sập toàn bộ kernel.",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0201",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu nào về data segment là đúng?",
      "options": [
        {
          "key": "A",
          "text": "Data segment là nơi chứa (các) biến/chuỗi/mảng và dữ liệu của chương trình."
        },
        {
          "key": "B",
          "text": "Data segment không thể tăng kích thước."
        },
        {
          "key": "C",
          "text": "Data segment đơn thuần chỉ là read-only."
        },
        {
          "key": "D",
          "text": "Data segment không thể swap ra đĩa."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Data segment là phân đoạn bộ nhớ chứa dữ liệu chương trình (biến toàn cục/tĩnh, chuỗi, mảng...). Nó có thể đọc/ghi (C sai), có thể thay đổi kích thước (B sai) và có thể bị swap ra đĩa khi cần giải phóng RAM (D sai).\n📌 **Kiến thức liên quan:** Trong thực tế biên dịch C/C++, biến toàn cục đã khởi tạo nằm ở Data segment, biến chưa khởi tạo nằm ở BSS, còn biến cục bộ nằm trên Stack.",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0202",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vùng nhớ tiến trình: Text segment chứa mã lệnh thực thi (read-only, kích thước cố định); Data segment chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể tăng/swap).",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Cần bao nhiêu cylinder skew cho một đĩa HDD 10,000 RPM với track-to-track seek time 800 micro giây?\n    Biết rằng một sector mới đi qua dưới head cứ sau 20 micro giây.",
      "options": [
        {
          "key": "A",
          "text": "20 sectors"
        },
        {
          "key": "B",
          "text": "36 sectors"
        },
        {
          "key": "C",
          "text": "24 sectors"
        },
        {
          "key": "D",
          "text": "40 sectors"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Khi đầu từ di chuyển sang track kế tiếp (`track-to-track seek time = 800 μs`), đĩa vẫn tiếp tục quay. Cứ mỗi `20 μs` có 1 sector mới đi qua dưới đầu từ, nên số sector đã trôi qua trong lúc nhảy track là:\n- `Cylinder skew = 800 μs / 20 μs = 40 sectors` (chọn D).\n📌 **Kiến thức liên quan:** **Cylinder skew** (độ lệch sector 0 giữa các track kề nhau) giúp đọc liên tục nhiều track mà không phải chờ thêm gần một vòng quay đĩa (ví dụ trực tiếp từ Tanenbaum MOS Ch.5.4.1).",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0203",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Cylinder skew = Thời gian di chuyển đầu từ sang track kế tiếp (track-to-track seek time) ÷ thời gian 1 sector đi qua dưới đầu đọc.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Lỗi trang (page fault) xảy ra khi con trỏ tham chiếu ____.",
      "options": [
        {
          "key": "A",
          "text": "Thuộc một yêu cầu Vào/Ra không chính xác."
        },
        {
          "key": "B",
          "text": "Không nằm trên thiết bị lưu trữ."
        },
        {
          "key": "C",
          "text": "Vượt quá phạm vi bộ nhớ cấp phát."
        },
        {
          "key": "D",
          "text": "Không nằm trong bộ nhớ chính."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "**Lỗi trang (Page Fault)** xảy ra khi CPU tham chiếu tới một trang ảo hợp lệ nhưng trang đó **hiện chưa được nạp vào bộ nhớ chính (RAM)** (`bit Present/Absent = 0`, dữ liệu đang nằm trên đĩa cứng/swap). Cần phân biệt rõ: *'Không nằm trên thiết bị lưu trữ'* là bẫy đánh tráo giữa ổ đĩa với RAM; còn *'Vượt quá phạm vi bộ nhớ cấp phát'* gây lỗi bảo vệ bộ nhớ (**Segmentation Fault / Protection Fault**), không phải Page Fault thông thường.",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0204",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Hệ điều hành sử dụng FAT32 để quản lý file trên đĩa. Nếu kích thước block = 4KB,\n    hỏi dung lượng tối đa của đĩa có thể lên đến bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "4TB"
        },
        {
          "key": "B",
          "text": "16TB"
        },
        {
          "key": "C",
          "text": "8TB"
        },
        {
          "key": "D",
          "text": "32TB"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Với giả thiết mỗi phần tử FAT32 đánh địa chỉ `2^32` cluster và kích thước 1 block/cluster = `4 KB = 2^12 bytes`, dung lượng tối đa lý thuyết là `2^32 × 2^12 = 2^44 bytes = 16 TB` → chọn **B**. *(Lưu ý thực tế: FAT32 chỉ dùng 28 bit hiệu dụng để đánh địa chỉ cluster nên với cluster 4 KB thực tế tối đa khoảng `2^28 × 4 KB = 1 TB`, còn 16 TB là kết quả theo công thức lý thuyết 32-bit thường dùng trong đề thi).*\n📌 **Kiến thức liên quan:** Dung lượng tối đa = (Số cluster tối đa) × (Kích thước 1 cluster).",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0205",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Trong các đề thi học phần, công thức quy ước tính theo số phần tử tối đa của 32 bit địa chỉ cluster: 2^32 × kích thước 1 block (2^40 = 1TB).",
      "extId": "fat_system_details"
    },
    {
      "question": "Phát biểu nào sau đây là đúng về kích thước block trong quản lý không gian của Disk?",
      "options": [
        {
          "key": "A",
          "text": "Block càng lớn thì dung lượng disk càng ít."
        },
        {
          "key": "B",
          "text": "Block càng lớn thì hiệu quả sử dụng không gian disk càng kém."
        },
        {
          "key": "C",
          "text": "Không có đáp án nào đúng."
        },
        {
          "key": "D",
          "text": "Block càng lớn thì tốc độ đọc dữ liệu càng thấp."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Kích thước block đĩa càng lớn thì phần không gian thừa ở block cuối cùng của mỗi tệp (phân mảnh nội - internal fragmentation) càng lớn, dẫn đến hiệu quả sử dụng không gian đĩa càng kém (B đúng). Ngược lại, block lớn giúp tăng tốc độ đọc/ghi dữ liệu vì giảm số lần tìm kiếm (seek) và độ trễ quay (D sai).\n📌 **Kiến thức liên quan:** Thiết kế hệ thống file luôn phải đánh đổi (trade-off) giữa tốc độ truy xuất (block lớn) và hiệu quả không gian lưu trữ (block nhỏ).",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0206",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Thành phần nào của hệ điều hành quản lý sự giao tiếp của thiết bị I/O và CPU?",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống file (File system)"
        },
        {
          "key": "B",
          "text": "Quản lý bộ nhớ (Memory Manager)"
        },
        {
          "key": "C",
          "text": "Trình điều khiển thiết bị (Device Driver)"
        },
        {
          "key": "D",
          "text": "Bộ lập lịch CPU (CPU Scheduler)"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Trình điều khiển thiết bị (Device Driver)** là thành phần trung gian trực tiếp phiên dịch và điều phối giao tiếp giữa phần cứng thiết bị I/O cụ thể với CPU / nhân hệ điều hành.",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt",
        "HN14.docx"
      ],
      "id": "Q0207",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Các yêu cầu truy xuất đĩa theo thứ tự: 200, 171, 47, 126, 4, 124, 23, 500, 76.\n    Đầu từ xuất phát ở cylinder 50 và arm đang hướng ra xa. Tổng quãng đường di chuyển (Elevator/LOOK) là bao nhiêu cylinder?",
      "options": [
        {
          "key": "A",
          "text": "493"
        },
        {
          "key": "B",
          "text": "542"
        },
        {
          "key": "C",
          "text": "946"
        },
        {
          "key": "D",
          "text": "Tất cả đều sai"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Sắp xếp hàng đợi: `4, 23, 47, [50], 76, 124, 126, 171, 200, 500`. Đầu từ ở `50`, hướng ra xa (UP — tăng dần cylinder) theo thuật toán **Elevator/LOOK**:\n- Chiều UP: `50 → 76 → 124 → 126 → 171 → 200 → 500`, quãng đường = `500 − 50 = 450` cylinders.\n- Đảo chiều DOWN: `500 → 47 → 23 → 4`, quãng đường = `500 − 4 = 496` cylinders.\n- Tổng quãng đường = `450 + 496 = 946` cylinders (chọn C).\n📌 **Kiến thức liên quan:** Với LOOK/Elevator, đầu từ chỉ đi tới yêu cầu xa nhất (500) rồi quay đầu ngay mà không cần đi tới biên vật lý cuối cùng của đĩa.",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0208",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "Theo Elevator (LOOK) hướng tăng từ `50`: đi thẳng tới yêu cầu lớn nhất (`500`), rồi đảo chiều đi thẳng về yêu cầu nhỏ nhất (`4`).",
      "extId": "disk_scheduling"
    },
    {
      "question": "Hệ điều hành Ubuntu 22.x LTS đang sử dụng hệ thống file ____.",
      "options": [
        {
          "key": "A",
          "text": "ext2"
        },
        {
          "key": "B",
          "text": "ext4"
        },
        {
          "key": "C",
          "text": "NFS"
        },
        {
          "key": "D",
          "text": "ext3"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Ubuntu 22.x LTS (và các bản Ubuntu từ 9.10 đến nay) sử dụng hệ thống tập tin mặc định là **`ext4`** (Fourth Extended File System) — hỗ trợ journaling, dung lượng phân vùng tới 1 EiB và kích thước file tới 16 TiB, thay thế cho `ext2`/`ext3`. (NFS là hệ thống tập tin mạng).\n📌 **Kiến thức liên quan:** Lộ trình hệ thống tập tin Linux tiêu chuẩn: `ext` → `ext2` (không journaling) → `ext3` (thêm journaling) → `ext4` (thêm extents, hỗ trợ dung lượng lớn và hiệu năng cao).",
      "examSets": [
        "de_album"
      ],
      "sources": [
        "All_DeAlbum.txt"
      ],
      "id": "Q0209",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Thường dung lượng của đĩa sau khi format ở mức thấp sẽ thấp hơn 20% dung lượng đĩa so với chưa format. Lý do là gì?",
      "options": [
        {
          "key": "A",
          "text": "Số sector dự phòng lớn hơn số sector bị đánh dấu bad."
        },
        {
          "key": "B",
          "text": "Số sector dự phòng nhỏ hơn số sector bị đánh dấu bad."
        },
        {
          "key": "C",
          "text": "Xuất hiện các sector bị đánh dấu bad."
        },
        {
          "key": "D",
          "text": "Các sector dự phòng không được tính vào dung lượng được định dạng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Sau low-level format, một phần dung lượng đĩa được dùng cho Preamble, ECC, khoảng trống giữa các sector và **các sector dự phòng (spare sectors)** để thay thế bad sector. Các sector dự phòng này **không được tính vào dung lượng đã định dạng**, khiến dung lượng sau format thường giảm khoảng 20% (chọn D).\n📌 **Kiến thức liên quan:** Nhờ trừ sẵn spare sectors, mọi đĩa cứng cùng model đều có dung lượng định dạng đồng nhất bất kể số bad sector thực tế (miễn không vượt quá số spare sectors).",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0210",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Giả sử một máy tính với 4 page frame (0 - 3). Thời gian nạp (Loaded), thời gian truy cập sau cùng (Last Ref), giá trị của bit R, M của mỗi trang được cho như hình (thời gian được tính là clock ticks). Hỏi trang nào sẽ được thay thế khi lỗi trang xảy ra nếu sử dụng thuật toán thay thế trang NRU (Hình QN51)?\nPage\nLoaded\nLast Ref.\nR\nM\nLớp ưu tiên\n0\n230\n285\n1\n0\n2\n1\n120\n285\n0\n0\n0\nBị thay thế\n2\n140\n270\n0\n1\n1\n3\n110\n280\n1\n1\n3",
      "options": [
        {
          "key": "A",
          "text": "Trang 1"
        },
        {
          "key": "B",
          "text": "Trang 0"
        },
        {
          "key": "C",
          "text": "Trang 2"
        },
        {
          "key": "D",
          "text": "Trang 3"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán **NRU** phân 4 lớp theo (R, M): Lớp 0 `(0,0)` gồm **Trang 1**; Lớp 1 `(0,1)` gồm Trang 2; Lớp 2 `(1,0)` gồm Trang 0; Lớp 3 `(1,1)` gồm Trang 3. NRU chọn trang thuộc lớp ưu tiên thấp nhất khác rỗng ⇒ thay thế **Trang 1**.\n📌 **Kiến thức liên quan:** NRU bỏ qua cột Loaded (dùng cho FIFO) và Last Ref (dùng cho LRU).",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0211",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Bit nào trong mục nhập bảng trang (page table entry) được sử dụng để xác định lỗi trang (page fault)?",
      "options": [
        {
          "key": "A",
          "text": "Bit bảo vệ (Protection bit)."
        },
        {
          "key": "B",
          "text": "Bit đã chỉnh sửa (Modified bit)."
        },
        {
          "key": "C",
          "text": "Bit có mặt/vắng mặt (Present/Absent bit)."
        },
        {
          "key": "D",
          "text": "Bit được tham chiếu (Referenced bit)."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Bit có mặt/vắng mặt (Present/Absent bit)** cho biết trang ảo có đang được ánh xạ trong RAM không. Khi CPU truy cập trang có bit này bằng 0, MMU kích hoạt ngắt **lỗi trang (Page fault)**.\n📌 **Kiến thức liên quan:** Sau khi HĐH nạp trang từ đĩa vào khung trống, HĐH cập nhật số hiệu khung trang và đặt bit Present/Absent = 1.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0212",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Các yêu cầu truy xuất được gửi đến hàng đợi của đĩa theo thứ tự: 151, 47, 126, 4, 111, 23, 500 và 76. Giả sử rằng đầu từ đang xuất phát ở cylinder 50 và hướng di chuyển UP. Thứ tự thực hiện sẽ như thế nào nếu sử dụng thuật toán Elevator?",
      "options": [
        {
          "key": "A",
          "text": "50, 76, 111, 126, 151, 500, 47, 23, 4."
        },
        {
          "key": "B",
          "text": "50, 47, 76, 23, 4, 111, 126, 151, 500."
        },
        {
          "key": "C",
          "text": "50, 47, 23, 76, 111, 126, 151, 4, 500."
        },
        {
          "key": "D",
          "text": "50, 47, 23, 4, 76, 111, 126, 151, 500."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán Elevator (SCAN):\nĐầu từ di chuyển theo một hướng (ở đây là UP, tức là tăng dần cylinder).\nPhục vụ các yêu cầu theo thứ tự cylinder tăng dần đến giới hạn cao nhất, sau đó quay lại phục vụ các yêu cầu theo chiều ngược lại (nếu cần).\nCách làm:\n- Các cylinder lớn hơn hoặc bằng 50 (hướng UP): 76, 111, 126, 151, 500.\nSắp xếp tăng dần: 76, 111, 126, 151, 500.\n- Các cylinder nhỏ hơn 50 (hướng DOWN): 47, 23, 4.\nSắp xếp giảm dần: 47, 23, 4.\n- Đầu từ di chuyển từ 50 đến các yêu cầu lớn hơn hoặc bằng 50 trước (UP):50 → 76 → 111 → 126 → 151 → 500.\n- Sau khi đạt giới hạn cao nhất (500), đầu từ quay lại phục vụ các yêu cầu nhỏ hơn 50 (DOWN):500 → 47 → 23 → 4.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0213",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Giả sử TLB (Translation Lookaside Buffer) được cho như hình sau. Điều gì sẽ xảy ra nếu CPU cố gắng thực hiện lệnh write lên trang ảo thứ 25? (Hình QN31)\nValid\nVirtual page\nModified\nProtection\nPage frame number\n1\n144\n1\nRW\n35\n1\n25\n0\nRX\n45\n1\n130\n1\nRW\n52\n1\n129\n1\nRW\n55\n1\n29\n0\nRX\n44\n1\n30\n0\nRX\n33\n1\n890\n1\nRW\n75\n1\n891\n1\nRW\n15",
      "options": [
        {
          "key": "A",
          "text": "Lệnh bảo vệ trang sinh ra."
        },
        {
          "key": "B",
          "text": "Khung trang thứ 45 sẽ được tham chiếu."
        },
        {
          "key": "C",
          "text": "Lỗi trang xảy ra."
        },
        {
          "key": "D",
          "text": "Khung trang thứ 45 sẽ được chỉnh sửa."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tại dòng `Virtual page = 25` trong TLB: `Valid = 1`, `Protection = RX` (Read & Execute — không có quyền Write). Do CPU thực hiện lệnh `write`, vi phạm quyền bảo vệ ⇒ **Lệnh bảo vệ trang sinh ra (Protection fault)**.\n📌 **Kiến thức liên quan:** Quyền `RW` cho phép đọc/ghi; quyền `RX` thường cấp cho đoạn mã lệnh (code segment) để chống ghi đè mã.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0214",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Giả sử một máy tính với 16 bits địa chỉ ảo sử dụng bảng trang một mức như hình vẽ và 15 bits địa chỉ bộ nhớ vật lý. Địa chỉ vật lý nào sau đây sẽ được MMU ánh xạ nếu địa chỉ ảo vào là 1001 0000 0000 0100 ? (Hình QN30)\nVirtual page\nPage frame number\nP/A\n0\n010\n1\n1\n011\n1\n2\n100\n1\n3\n000\n0\n4\n000\n0\n5\n000\n0\n6\n000\n0\n7\n000\n0\n8\n000\n0\n9\n000\n0\n10\n000\n0\n11\n000\n0\n12\n000\n0\n13\n000\n0\n14\n000\n0\n15\n111\n1",
      "options": [
        {
          "key": "A",
          "text": "101 0000 0000 0100."
        },
        {
          "key": "B",
          "text": "100 0000 0000 0100."
        },
        {
          "key": "C",
          "text": "Lỗi trang."
        },
        {
          "key": "D",
          "text": "000 0000 0000 0100."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bảng trang có 16 trang ảo (0..15) = 2^4 trang ⇒ cần **4 bit** cao cho số hiệu trang ảo (VPN) và `16 − 4 = 12` bit thấp cho offset (kích thước trang = 2^12 = 4KB). Địa chỉ ảo `1001 0000 0000 0100` có VPN = `1001`₂ = **9**. Tra bảng trang: trang 9 có `P/A = 0` ⇒ phát sinh **Lỗi trang (Page fault)**.\n📌 **Kiến thức liên quan:** Không gian vật lý 15 bit tương ứng 2^(15−12) = 8 khung trang (3 bit frame number).",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0215",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Phát biểu nào sau đây không đúng về cấp phát liên tục của files?",
      "options": [
        {
          "key": "A",
          "text": "Được sử dụng rộng rãi trên CD-ROM."
        },
        {
          "key": "B",
          "text": "Đơn giản để thực hiện."
        },
        {
          "key": "C",
          "text": "Là nguyên nhân gây ra phân mảnh đĩa."
        },
        {
          "key": "D",
          "text": "Hiệu quả đọc file tuyệt vời."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo bộ đề ôn thi (All_DeQ, HN14, Hn33), đáp án được chọn là C (trong ngữ cảnh CD-ROM chỉ đọc, chiều dài cố định nên không bị phân mảnh). Lưu ý lý thuyết tổng quát: trên ổ đĩa ghi/xóa nhiều lần, cấp phát liên tục CÓ thể gây phân mảnh ngoài khi tạo/xóa file.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0216",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Lời gọi hệ thống nào sau cho phép hệ điều hành thông báo một file đang đến và thiết lập thuộc tính cho file?",
      "options": [
        {
          "key": "A",
          "text": "OPEN"
        },
        {
          "key": "B",
          "text": "RENAME"
        },
        {
          "key": "C",
          "text": "CLOSED"
        },
        {
          "key": "D",
          "text": "CREATE"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "`CREATE` dùng để khai báo tạo tập tin mới và gắn thuộc tính; còn `OPEN` tìm file và nạp thuộc tính + bảng địa chỉ khối đĩa vào bộ nhớ chính (bảng open-file) giúp các lệnh đọc/ghi kế tiếp không phải tra lại thư mục trên đĩa.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0217",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Phân biệt: `CREATE` báo hệ thống tạo file mới & thiết lập thuộc tính ban đầu; `OPEN` nạp thuộc tính và danh sách địa chỉ đĩa của file vào RAM để truy cập nhanh.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "File system management của Hệ điều hành sẽ làm gì khi lệnh OPEN được gọi?",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống write file."
        },
        {
          "key": "B",
          "text": "Hệ thống read file."
        },
        {
          "key": "C",
          "text": "Hệ thống seek file."
        },
        {
          "key": "D",
          "text": "Hệ thống nạp thuộc tính và danh sách địa chỉ đĩa của file vào bộ nhớ chính giúp để truy cập nhanh chóng sau lệnh gọi."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "`CREATE` dùng để khai báo tạo tập tin mới và gắn thuộc tính; còn `OPEN` tìm file và nạp thuộc tính + bảng địa chỉ khối đĩa vào bộ nhớ chính (bảng open-file) giúp các lệnh đọc/ghi kế tiếp không phải tra lại thư mục trên đĩa.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0218",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Phân biệt: `CREATE` báo hệ thống tạo file mới & thiết lập thuộc tính ban đầu; `OPEN` nạp thuộc tính và danh sách địa chỉ đĩa của file vào RAM để truy cập nhanh.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Việc triển khai thư mục (directory) nào được sử dụng trong hầu hết các hệ điều hành?",
      "options": [
        {
          "key": "A",
          "text": "Cấu trúc thư mục đơn cấp."
        },
        {
          "key": "B",
          "text": "Cấu trúc thư mục hai cấp."
        },
        {
          "key": "C",
          "text": "Cấu trúc thư mục dạng cây."
        },
        {
          "key": "D",
          "text": "Cấu trúc thư mục không chu trình."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Hầu hết các hệ điều hành hiện đại (Windows, Linux, macOS, UNIX) triển khai thư mục theo **cấu trúc dạng cây (Tree-structured / Hierarchical directory)** (C), cho phép người dùng nhóm tập tin vào các thư mục con và đặt trùng tên tập tin ở các thư mục khác nhau.\n📌 **Kiến thức liên quan:** Tiến hóa cấu trúc thư mục: Một cấp (Single-level) → Hai cấp (Two-level, mỗi user một thư mục) → Dạng cây (Tree) → Đồ thị không chu trình (Acyclic-graph, hỗ trợ chia sẻ file qua link).",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0219",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Nối cột A và cột B với nhau:\nCột A: (1) Swapping (2) Thrashing (3) Disk scheduling (4) Buddy system\nCột B: (a) Giảm hiệu suất (b) C-SCAN/ Elevator (c) Quản lý bộ nhớ (d) Chuyển dữ liệu đến/đi ở đĩa",
      "options": [
        {
          "key": "A",
          "text": "1-d, 2-c, 3-a, 4-b"
        },
        {
          "key": "B",
          "text": "1-d, 2-a, 3-b, 4-c"
        },
        {
          "key": "C",
          "text": "1-c, 2-a, 3-b, 4-d"
        },
        {
          "key": "D",
          "text": "1-d, 2-b, 3-a, 4-c"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "`(1) Swapping` → `(d)` chuyển dữ liệu đến/đi ở đĩa; `(2) Thrashing` → `(a)` giảm hiệu suất nghiêm trọng; `(3) Disk scheduling` → `(b)` C-SCAN/Elevator; `(4) Buddy system` → `(c)` quản lý bộ nhớ.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0220",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "Ghép từng khái niệm: Swapping hoán đổi tiến trình với đĩa; Thrashing làm tụt hiệu suất do lỗi trang liên tục; C-SCAN/Elevator là lập lịch đĩa; Buddy system cấp phát bộ nhớ.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Xác định số lần xảy ra lỗi trang (page fault) biết thuật toán thay thế trang được sử dụng là LRU và các page tham chiếu theo thứ tự 1, 2, 4, 5, 2, 4. Giả sử rằng bộ nhớ vật lý chỉ có 3 frame (0, 1, 2) và page 1, 2 theo thứ tự đã được nạp vào bộ nhớ vật lý.",
      "options": [
        {
          "key": "A",
          "text": "3"
        },
        {
          "key": "B",
          "text": "4"
        },
        {
          "key": "C",
          "text": "5"
        },
        {
          "key": "D",
          "text": "6"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Với 3 khung trang, nạp sẵn 1, 2: khi nạp mới 4 (lỗi), 5 (lỗi) cộng với 2 lần nạp ban đầu (1, 2) tổng là 4 lỗi trang (lưu ý nguồn HN14.docx gõ thiếu ', 1, 2' trước ', 4' so với bản đầy đủ 1, 2, 4, 5, 2, 1, 2, 4).",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0221",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Trong kỹ thuật phân trang, khối dữ liệu có kích thước cố định của bộ nhớ vật lý được gọi là gì?",
      "options": [
        {
          "key": "A",
          "text": "Page"
        },
        {
          "key": "B",
          "text": "Segment"
        },
        {
          "key": "C",
          "text": "Page frame"
        },
        {
          "key": "D",
          "text": "Block"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong kỹ thuật phân trang, bộ nhớ vật lý được chia thành các khối cố định gọi là **Page frame (khung trang)** có cùng kích thước với Page của bộ nhớ logic.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0222",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt trong Paging: không gian địa chỉ ảo chia thành **Page (trang)**, còn bộ nhớ vật lý (RAM) chia thành các khung kích thước tương ứng.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Đối với các thread cùng thuộc chung một tiến trình thì tài nguyên nào sau đây không được chia sẻ giữa các thread?",
      "options": [
        {
          "key": "A",
          "text": "Ngăn xếp (Stack)."
        },
        {
          "key": "B",
          "text": "Code."
        },
        {
          "key": "C",
          "text": "Dữ liệu (Data)."
        },
        {
          "key": "D",
          "text": "Quản lý file."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Các thread cùng một tiến trình chia sẻ **Code**, **Data** (biến toàn cục, heap) và **tệp đang mở (quản lý file)**, nhưng không chia sẻ **Ngăn xếp (Stack)** — mỗi thread có Stack riêng để lưu địa chỉ trả về và biến cục bộ của các lời gọi hàm.\n📌 **Kiến thức liên quan:** Ngoài Stack, mỗi thread còn có bộ đếm chương trình (PC), tập thanh ghi và trạng thái thực thi riêng.",
      "examSets": [],
      "sources": [
        "HN14.docx"
      ],
      "id": "Q0223",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Chữ kí của hệ điều hành Windows là:",
      "options": [
        {
          "key": "A",
          "text": "11BB"
        },
        {
          "key": "B",
          "text": "AB54"
        },
        {
          "key": "C",
          "text": "14AD"
        },
        {
          "key": "D",
          "text": "55AA"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Hai byte cuối cùng (byte 510–511) của Master Boot Record (MBR) và Boot Sector trên máy IBM PC/Windows phải mang chữ ký khởi động (boot signature) 0x55AA (lưu theo little-endian là 55 AA) để BIOS nhận diện đây là thiết bị có khả năng khởi động hợp lệ.\n📌 **Kiến thức liên quan:** Nếu BIOS không tìm thấy chữ ký 55AA ở cuối Sector 0, quá trình khởi động sẽ báo lỗi 'No bootable device'.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0224",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Kích thước Cluster có thể thay đổi:",
      "options": [
        {
          "key": "A",
          "text": "Sai"
        },
        {
          "key": "B",
          "text": "Đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Đúng (B)** — Kích thước cluster (số sector trên mỗi cluster, luôn là lũy thừa của 2 như 1, 2, 4, 8, 16, 32, 64 sector) có thể thay đổi và được lựa chọn khi định dạng (high-level format) phân vùng, tùy thuộc vào dung lượng đĩa và mục đích sử dụng.\n📌 **Kiến thức liên quan:** Cluster nhỏ giảm lãng phí do phân mảnh trong nhưng làm bảng FAT lớn hơn; cluster lớn giúp bảng FAT gọn và đọc tuần tự nhanh hơn nhưng tăng phân mảnh trong.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0225",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Kích thước của một phần tử Root là:",
      "options": [
        {
          "key": "A",
          "text": "32B"
        },
        {
          "key": "B",
          "text": "64B"
        },
        {
          "key": "C",
          "text": "48B"
        },
        {
          "key": "D",
          "text": "16B"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong hệ thống tập tin FAT (FAT12/FAT16/FAT32), mỗi phần tử thư mục (Directory Entry / phần tử Root) có kích thước cố định là **32 bytes (32B)** (A), lưu tên file 8.3 (11B), thuộc tính (1B), ngày giờ tạo/truy cập/sửa đổi, số hiệu cluster đầu tiên và kích thước file (4B).\n📌 **Kiến thức liên quan:** Với sector 512B, mỗi sector trong vùng Root chứa đúng `512 / 32 = 16` phần tử thư mục.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0226",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Sự khác nhau giữa FAT12, FAT16, FAT32 là:",
      "options": [
        {
          "key": "A",
          "text": "Kích thước của phần tử FAT"
        },
        {
          "key": "B",
          "text": "Kích thước của đĩa"
        },
        {
          "key": "C",
          "text": "Kích thước của cluster."
        },
        {
          "key": "D",
          "text": "Kích thước lớn nhất có thể quản lí."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Sự khác nhau cơ bản định nghĩa nên tên gọi FAT12, FAT16 và FAT32 là **kích thước của mỗi phần tử (entry) trong bảng FAT** (A): lần lượt là **12 bit**, **16 bit** và **32 bit** (trong đó FAT32 dùng 28 bit đánh địa chỉ cluster và 4 bit dự trữ).\n📌 **Kiến thức liên quan:** Kích thước phần tử FAT lớn hơn kéo theo số cluster tối đa quản lý được lớn hơn (`~2^12`, `~2^16`, `~2^28`), từ đó cho phép quản lý phân vùng đĩa lớn hơn.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0227",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Kích thước để quản lí một phân vùng chính trong Master Boot là:",
      "options": [
        {
          "key": "A",
          "text": "16B"
        },
        {
          "key": "B",
          "text": "32B"
        },
        {
          "key": "C",
          "text": "128B"
        },
        {
          "key": "D",
          "text": "64B"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Bảng phân vùng (Partition Table) trong MBR có tổng kích thước 64 byte, quản lý tối đa 4 phân vùng chính (primary partitions), do đó mỗi mục quản lý một phân vùng chính có kích thước cố định là 64 / 4 = 16 byte.\n📌 **Kiến thức liên quan:** Cấu trúc 512 byte của MBR gồm 446B mã bootstrap + 64B bảng phân vùng (4 × 16B) + 2B chữ ký 55AA.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0228",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Theo chuẩn IDE, trên track thường có bao nhiêu sector?",
      "options": [
        {
          "key": "A",
          "text": "127"
        },
        {
          "key": "B",
          "text": "63"
        },
        {
          "key": "C",
          "text": "15"
        },
        {
          "key": "D",
          "text": "31"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo chuẩn **IDE/ATA (CHS)** kết hợp BIOS INT 13h, trường số hiệu sector dùng 6 bit đánh số từ `1` đến `63` (sector 0 không tồn tại trong CHS), nên mỗi track có tối đa **63 sectors** (chọn B).\n📌 **Kiến thức liên quan:** Giới hạn địa chỉ CHS trong bảng phân vùng MBR: Cylinder = 10 bit (0–1023), Head = 8 bit (0–254/255), Sector = 6 bit (1–63).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0229",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Lưu trữ thông tin về danh sách các cluster của file là:",
      "options": [
        {
          "key": "A",
          "text": "Cluster Table"
        },
        {
          "key": "B",
          "text": "Root"
        },
        {
          "key": "C",
          "text": "Data area"
        },
        {
          "key": "D",
          "text": "FAT"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Bảng **FAT (File Allocation Table)** (D) lưu trữ danh sách liên kết các cluster tạo nên từng tập tin (mỗi ô `FAT[i]` chứa số hiệu cluster kế tiếp của cluster `i`, hoặc dấu hiệu kết thúc EOC). Root chỉ lưu số hiệu cluster đầu tiên, còn Data area lưu nội dung dữ liệu thực của tập tin.\n📌 **Kiến thức liên quan:** FAT thực chất là kỹ thuật cấp phát danh sách liên kết nhưng gom toàn bộ con trỏ vào một bảng tập trung để có thể nạp vào RAM và truy xuất ngẫu nhiên nhanh hơn.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0230",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Lưu trữ thông tin về các phân vùng chính là:",
      "options": [
        {
          "key": "A",
          "text": "Root"
        },
        {
          "key": "B",
          "text": "Master Boot"
        },
        {
          "key": "C",
          "text": "Boot Sector"
        },
        {
          "key": "D",
          "text": "Sector Boot"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Master Boot (Master Boot Record - MBR) nằm ở Sector 0 của ổ đĩa cứng, chứa bảng phân vùng lưu trữ thông tin về các phân vùng chính (vị trí bắt đầu, kích thước, loại hệ thống file, cờ active). Boot Sector nằm ở đầu từng phân vùng riêng lẻ.\n📌 **Kiến thức liên quan:** Để mở rộng giới hạn 4 phân vùng của MBR, chuẩn đĩa hiện đại sử dụng GPT (GUID Partition Table).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0231",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Để đọc dữ liệu của file thì thứ tự truy nhập là:",
      "options": [
        {
          "key": "A",
          "text": "Fat-Data"
        },
        {
          "key": "B",
          "text": "Root-Data"
        },
        {
          "key": "C",
          "text": "Root-Fat-Data"
        },
        {
          "key": "D",
          "text": "Fat-Root-Data"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thứ tự truy nhập để đọc dữ liệu một tập tin trên hệ thống FAT là **Root → FAT → Data** (C): (1) Tra **Root** (hoặc thư mục chứa file) để tìm tên file và lấy **cluster đầu tiên**; (2) Tra bảng **FAT** từ cluster đầu để lần ra toàn bộ chuỗi cluster của file; (3) Đọc nội dung dữ liệu tại các cluster tương ứng trong vùng **Data**.\n📌 **Kiến thức liên quan:** Mỗi phần tử trong Root dài 32B (byte 26–27 lưu cluster đầu); mỗi phần tử trong FAT trỏ tới cluster tiếp theo cho đến giá trị EOC (`FFF`/`FFFF`/`0FFFFFFF`).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0232",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Số lượng phần tử của Root được lưu trữ ở:",
      "options": [
        {
          "key": "A",
          "text": "Data area"
        },
        {
          "key": "B",
          "text": "Fat"
        },
        {
          "key": "C",
          "text": "Root"
        },
        {
          "key": "D",
          "text": "Boot Sector"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong FAT12/FAT16, tổng số phần tử tối đa của thư mục gốc Root (`BPB_RootEntCnt`, 2 byte tại offset `0x11`) được lưu trong **Boot Sector** (D). Từ thông số này, HĐH tính được kích thước vùng Root = `(BPB_RootEntCnt × 32) / BytesPerSector`.\n📌 **Kiến thức liên quan:** Trên FAT32, trường `BPB_RootEntCnt` bằng 0 vì thư mục Root được lưu động như một chuỗi cluster trong vùng Data (bắt đầu từ `BPB_RootClus`).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0233",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Kích thước một phần tử trong FAT32 là:",
      "options": [
        {
          "key": "A",
          "text": "16B"
        },
        {
          "key": "B",
          "text": "32B"
        },
        {
          "key": "C",
          "text": "32b"
        },
        {
          "key": "D",
          "text": "16b"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Kích thước một phần tử (entry) trong bảng **FAT32** là **32 bit (`32b`) = 4 bytes** (C) — chú ý phân biệt `b` (bit) và `B` (Byte), nên `32B` là sai.\n📌 **Kiến thức liên quan:** Tương tự, phần tử của FAT12 là `12b` (1,5 byte) và FAT16 là `16b` (2 byte).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0234",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Hệ thống quản lí file bao gồm hệ thống truy nhập mức logic và hệ thống truy nhập mức vật lý?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng (A)** — Trong kiến trúc hệ thống quản lý tập tin, hệ thống được chia thành 2 tầng chính: **hệ thống truy nhập mức logic** (làm việc với tên file, cấu trúc bản ghi logic, quyền truy cập) và **hệ thống truy nhập mức vật lý** (ánh xạ sang block/cluster, sector trên đĩa).\n📌 **Kiến thức liên quan:** Xem thêm `Q0305`: hệ thống điều khiển ổ đĩa (disk driver) thuộc tầng quản lý vào/ra (I/O), nằm bên dưới hệ thống quản lý tập tin.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0235",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Chức năng chính của hệ điều hành:",
      "options": [
        {
          "key": "A",
          "text": "Quản lí tài nguyên và giúp cho người sử dụng khai thác chức năng của phần cứng máy tính dễ dàng hơn, hiệu quả\nhơn."
        },
        {
          "key": "B",
          "text": "Khai thác chức năng của phần cứng máy tính."
        },
        {
          "key": "C",
          "text": "Điều hành hệ thống và giúp cho người sử dụng khai thác chức năng của phần cứng máy tính dễ dàng hơn, hiệu quả\nhơn."
        },
        {
          "key": "D",
          "text": "Quản lí bộ nhớ, quản lí tập tin, quản lí tiến trình."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Hai chức năng cốt lõi của hệ điều hành là: (1) Quản lý tài nguyên hệ thống (CPU, bộ nhớ, thiết bị I/O, tập tin) và (2) Cung cấp môi trường/giao diện thuận tiện giúp người sử dụng khai thác phần cứng máy tính dễ dàng và hiệu quả hơn. Các phương án B, C, D chỉ nêu một phần hoặc chưa đầy đủ.\n📌 **Kiến thức liên quan:** Tương ứng với 2 góc nhìn chuẩn của Tanenbaum: Extended Machine và Resource Manager.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0236",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Tiến trình (process) là gì?",
      "options": [
        {
          "key": "A",
          "text": "Chương trình lưu trong đĩa"
        },
        {
          "key": "B",
          "text": "Chương trình"
        },
        {
          "key": "C",
          "text": "Chương trình đang thực hiện"
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Tiến trình (Process)** là một **chương trình đang thực hiện** (một thực thể hoạt động có không gian địa chỉ, thanh ghi, PC, stack và PCB), khác với chương trình lưu tĩnh trên đĩa.\n📌 **Kiến thức liên quan:** Một chương trình (program) có thể sinh ra nhiều tiến trình độc lập chạy đồng thời.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0237",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Tuyến (thread) là gì?",
      "options": [
        {
          "key": "A",
          "text": "Đơn vị xử lí cơ bản của hệ thống, bao gồm mã code, con trỏ lệnh, tập các thanh ghi và stack."
        },
        {
          "key": "B",
          "text": "Đơn vị chương trình của tiến trình bao gồm mã code."
        },
        {
          "key": "C",
          "text": "Là thành phần của tiến trình xử lí mã code của tiến trình"
        },
        {
          "key": "D",
          "text": "Cả 3 đáp án đều đúng."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình Silberschatz (Chương 4): Thread là đơn vị xử lý cơ bản của CPU, gồm thread ID, con trỏ lệnh (PC), tập thanh ghi và stack riêng; đồng thời chia sẻ vùng code/data/file với các thread cùng tiến trình. (Lưu ý: PDF tổng hợp BKHN in nhầm đáp án B không đầy đủ).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0238",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Phương pháp dự báo và tránh tắc nghẽn thường được áp dụng với hệ thống có đặc điểm nào?",
      "options": [
        {
          "key": "A",
          "text": "Xác suất xảy ra tắc nghẽn lớn, tổn thất do tắc nghẽn gây nên lớn."
        },
        {
          "key": "B",
          "text": "Xác suất xảy ra tắc nghẽn nhỏ, tổn thất do tắc nghẽn gây nên lớn."
        },
        {
          "key": "C",
          "text": "Xác suất xảy ra tắc nghẽn lớn, tổn thất do tắc nghẽn gây nên nhỏ."
        },
        {
          "key": "D",
          "text": "Xác suất xảy ra tắc nghẽn nhỏ, tổn thất do tắc nghẽn gây nên nhỏ."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phương pháp dự báo và tránh bế tắc (Deadlock Avoidance, tiêu biểu là thuật toán Banker) đòi hỏi tính toán kiểm tra trạng thái an toàn trước mỗi lần cấp phát nên có chi phí vận hành nhất định; do đó phù hợp với hệ thống có xác suất xảy ra bế tắc nhỏ nhưng nếu xảy ra thì tổn thất rất lớn (không thể để deadlock xảy ra rồi mới khắc phục).\n📌 **Kiến thức liên quan:** So sánh 3 chiến lược: Phòng ngừa (xác suất cao), Dự báo & tránh (xác suất nhỏ, tổn thất lớn), Nhận biết & khắc phục (xác suất nhỏ, tổn thất chấp nhận được).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0239",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Hệ điều hành là gì?",
      "options": [
        {
          "key": "A",
          "text": "Là hệ thống chương trình với các chức năng giám sát, điều khiển việc thực hiện của các chương trình, quản lí và\nphân chia tài nguyên sao cho việc khai thác chức năng hệ thống hiệu quả và thuận lợi."
        },
        {
          "key": "B",
          "text": "Là một hệ thống mô hình hoá, mô phỏng hoạt động của máy tính, của người sử dụng và của lập trình viên, hoạt\nđộng trong chế độ thoại nhằm tạo môi trường khai thác thuận lợi hệ thống máy tính và quản lí tối ưu tài nguyên."
        },
        {
          "key": "C",
          "text": "Là một chương trình đóng vai trò như một giao diện giữa người sử dụng và phần cứng máy tính, điều khiển việc\nthực hiện của tất cả các loại chương trình."
        },
        {
          "key": "D",
          "text": "Cả 3 đáp án."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cả 3 phương án A, B, C đều mô tả đúng các khía cạnh khác nhau của hệ điều hành trong giáo trình Nguyên lý HĐH (BKHN): góc độ quản lý/phân chia tài nguyên (A), góc độ mô hình hóa tạo môi trường khai thác thuận lợi (B), và góc độ giao diện trung gian giữa người dùng với phần cứng (C).\n📌 **Kiến thức liên quan:** Tùy đối tượng (người dùng, lập trình viên, nhà kỹ thuật), HĐH được định nghĩa nhấn mạnh vào vai trò khác nhau.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0240",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Lời gọi hệ thống (system calls) là:",
      "options": [
        {
          "key": "A",
          "text": "Là môi trường giao tiếp giữa chương trình của người sử dụng và hệ điều hành."
        },
        {
          "key": "B",
          "text": "Là môi trường giao tiếp giữa phần cứng và hệ điều hành."
        },
        {
          "key": "C",
          "text": "Là môi trường giao tiếp giữa chương trình và phần cứng."
        },
        {
          "key": "D",
          "text": "Cả 3 đáp án."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Lời gọi hệ thống (system call) là giao diện/môi trường giao tiếp cho phép chương trình của người dùng (ở user mode) yêu cầu các dịch vụ đặc quyền từ nhân hệ điều hành (như mở file, tạo tiến trình, cấp phát bộ nhớ).\n📌 **Kiến thức liên quan:** Phân biệt rõ: Shell là giao diện giữa người dùng với HĐH, còn System call là giao diện giữa chương trình với HĐH.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0241",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Thành phần nào không phải là thành phần của hệ điều hành?",
      "options": [
        {
          "key": "A",
          "text": "Chương trình quản lí truy nhập file."
        },
        {
          "key": "B",
          "text": "Chương trình điều khiển thiết bị."
        },
        {
          "key": "C",
          "text": "Chương trình lập lịch cho tiến trình."
        },
        {
          "key": "D",
          "text": "Chương trình quản lí bộ nhớ tự do."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo slide BKHN cổ điển (bối cảnh MS-DOS/IBM PC), trình điều khiển phần cứng thiết bị (device driver) được tách riêng khỏi nhân quản lý bộ nhớ/CPU/file (chọn B). Lưu ý trên HĐH hiện đại (Linux/Windows, Silberschatz — xem thêm câu 'quản lý giao tiếp I/O và CPU'), device driver nằm trong kernel và LÀ một phần của HĐH.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0242",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "os_intro_arch"
    },
    {
      "question": "“Hệ điều hành là hệ thống chương trình bao trùm lên máy tính vật lí tạo ra máy logic với những tài nguyên và\nkhả năng mới” là cách nhìn của:",
      "options": [
        {
          "key": "A",
          "text": "Người quản lí"
        },
        {
          "key": "B",
          "text": "Người sử dụng"
        },
        {
          "key": "C",
          "text": "Người lập trình hệ thống"
        },
        {
          "key": "D",
          "text": "Nhà kĩ thuật"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong giáo trình Nguyên lý HĐH (BKHN), góc nhìn của 'Nhà kỹ thuật' coi HĐH là lớp phần mềm bao trùm lên máy tính vật lý (phần cứng thô) để tạo ra máy logic (máy ảo/mở rộng) có các tài nguyên và khả năng mới dễ khai thác hơn.\n📌 **Kiến thức liên quan:** Ba góc nhìn kinh điển gồm: Nhà kỹ thuật (máy logic), Người lập trình hệ thống (môi trường đối thoại), và Người sử dụng (công cụ khai thác máy tính thuận tiện).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0243",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Tính chất nào không phải tính chất chung của hệ điều hành?",
      "options": [
        {
          "key": "A",
          "text": "Tính thuận tiện"
        },
        {
          "key": "B",
          "text": "Tính ổn định"
        },
        {
          "key": "C",
          "text": "Tính hiệu quả"
        },
        {
          "key": "D",
          "text": "Tính tin cậy."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo giáo trình Nguyên lý HĐH (BKHN), 5 tính chất chung của hệ điều hành gồm: Tin cậy và chuẩn xác, Bảo vệ, Hiệu quả, Thuận tiện, và Kế thừa & thích nghi. 'Tính ổn định' không nằm trong danh sách 5 tính chất chuẩn này.\n📌 **Kiến thức liên quan:** Ghi nhớ đủ 5 tính chất chung giúp phân biệt nhanh các câu hỏi nhận diện định nghĩa từng tính chất trong chương 1.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0244",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong quản lí thiết bị ngoại vi, các máy tính thế hệ thứ ba trở đi làm việc theo nguyên tắc phân cấp nào?",
      "options": [
        {
          "key": "A",
          "text": "Processor – Thiết bị ngoại vi – Thiết bị điều khiển."
        },
        {
          "key": "B",
          "text": "Processor – Thiết bị điều khiển – Thiết bị ngoại vi."
        },
        {
          "key": "C",
          "text": "Thiết bị điều khiển – Thiết bị ngoại vi – Processor."
        },
        {
          "key": "D",
          "text": "Không đáp án nào đúng."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Từ máy tính thế hệ thứ ba trở đi, quản lý thiết bị ngoại vi tổ chức theo mô hình phân cấp 3 tầng: **Processor (CPU) – Thiết bị điều khiển (Controller/Channel) – Thiết bị ngoại vi (Peripheral Device)** (chọn B). Nhờ có bộ điều khiển trung gian, CPU không phải thao tác trực tiếp với cơ chế vật lý phức tạp của từng thiết bị.\n📌 **Kiến thức liên quan:** Tách biệt Device Controller khỏi thiết bị vật lý giúp chuẩn hóa giao tiếp bus, cho phép thực hiện song song giữa CPU và I/O (như Interrupt, DMA).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0245",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Phát biểu sau là của nguyên lí nào của HĐH: “Hệ điều hành được chia thành nhiều phần, các thành phần có thể\nghép nối với nhau thông qua đầu vào và đầu ra”:",
      "options": [
        {
          "key": "A",
          "text": "Nguyên lí module"
        },
        {
          "key": "B",
          "text": "Nguyên lí Macroprocessor"
        },
        {
          "key": "C",
          "text": "Nguyên lí phủ chức năng."
        },
        {
          "key": "D",
          "text": "Nguyên lí giá trị chuẩn."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Nguyên lí module (Modularity) chia hệ điều hành thành nhiều thành phần/module độc lập, có chức năng rõ ràng và ghép nối với nhau thông qua giao diện đầu vào và đầu ra chuẩn hóa.\n📌 **Kiến thức liên quan:** Thiết kế dạng module giúp dễ phát triển, bảo trì, thay thế từng phần mà không ảnh hưởng toàn hệ thống (áp dụng trong Layered OS, Microkernel, Loadable Kernel Modules).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0246",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu sau là của nguyên lí nào của HĐH: “Hệ thống không bao giờ tham chiếu trực tiếp tới đối tượng vật lí”:",
      "options": [
        {
          "key": "A",
          "text": "Bảng tham số điều khiển"
        },
        {
          "key": "B",
          "text": "Giá trị chuẩn"
        },
        {
          "key": "C",
          "text": "Bảng tham số tham chiếu"
        },
        {
          "key": "D",
          "text": "Phủ chức năng."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Nguyên lí Bảng tham số điều khiển quy định hệ thống không tham chiếu trực tiếp tới đối tượng vật lý mà quản lý gián tiếp thông qua các bảng cấu trúc dữ liệu (bảng mô tả/tham số điều khiển), giúp tách biệt phần mềm với chi tiết phần cứng.\n📌 **Kiến thức liên quan:** Ví dụ thực tế là PCB (quản lý tiến trình), bảng trang (Page Table), bảng tệp mở (Open File Table) hay tệp cấu hình config.sys/win.ini.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0247",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu sau là của nguyên lí nào của HĐH: “Mỗi công việc trong hệ thống thường có thể được thực hiện bằng\nnhiều cách khác nhau và bằng nhiều công cụ khác nhau”:",
      "options": [
        {
          "key": "A",
          "text": "Nguyên lí phủ chức năng"
        },
        {
          "key": "B",
          "text": "Nguyên lí giá trị chuẩn"
        },
        {
          "key": "C",
          "text": "Nguyên lí macroprocessor"
        },
        {
          "key": "D",
          "text": "Nguyên lí bảng tham số điều khiển."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Nguyên lí phủ chức năng (Functional redundancy/coverage) cho phép cùng một công việc trong hệ thống có thể được thực hiện bằng nhiều cách hoặc nhiều công cụ khác nhau (ví dụ: sao chép tệp qua dòng lệnh, kéo thả chuột hoặc phím tắt).\n📌 **Kiến thức liên quan:** Vai trò chính của nguyên lí phủ chức năng là tăng tính thuận tiện và linh hoạt cho nhiều nhóm người dùng khác nhau.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0248",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong FAT32 kích thước file lớn nhất là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "16GB"
        },
        {
          "key": "B",
          "text": "2GB"
        },
        {
          "key": "C",
          "text": "8GB"
        },
        {
          "key": "D",
          "text": "4GB"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong FAT32, kích thước một tập tin tối đa là **4 GB** (chính xác là `2^32 - 1 = 4,294,967,295` bytes = 4 GB − 1 byte) (D), vì trường lưu kích thước file trong phần tử thư mục 32 byte chỉ có độ dài **4 bytes = 32 bits** không dấu.\n📌 **Kiến thức liên quan:** Để lưu tập tin lớn hơn 4 GB (như file ISO, video HD), cần dùng hệ thống tập tin hỗ trợ trường kích thước 64-bit như NTFS, exFAT hoặc ext4.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0249",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Một tiến trình phải có tối đa bao nhiêu luồng (thread)?",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "0"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "Không xác định."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Một tiến trình phải có **tối thiểu 1 luồng** để thực thi, còn **số luồng tối đa** là **không xác định** cố định (không giới hạn ở 0, 1 hay 3 mà phụ thuộc vào giới hạn tài nguyên bộ nhớ/stack và cấu hình của HĐH).\n📌 **Kiến thức liên quan:** Tiến trình truyền thống có 1 luồng thực thi (single-threaded); tiến trình hiện đại có thể tạo nhiều luồng (multi-threaded) để tận dụng CPU đa nhân và che giấu độ trễ I/O.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0250",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "Quản lí bộ nhớ logic là quản lí tổ chức cấu trúc chương trình?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng.** Quản lý bộ nhớ logic tập trung vào cách tổ chức cấu trúc chương trình (tuyến tính, động, overlay, module/phân đoạn, phân trang) từ góc nhìn người lập trình và trình biên dịch, tách biệt với quản lý bộ nhớ vật lý (cấp phát khung/vùng nhớ RAM).\n📌 **Kiến thức liên quan:** MMU đóng vai trò ánh xạ giữa không gian địa chỉ logic và bộ nhớ vật lý.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0251",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Cấu trúc tuyến tính là một module chương trình chứa đầy đủ thông tin về chương trình?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng.** Trong **cấu trúc tuyến tính (linear structure)**, toàn bộ chương trình được biên tập thành một module duy nhất chứa đầy đủ mã lệnh và dữ liệu, được nạp liên tục toàn bộ vào RAM trước khi thực thi.\n📌 **Kiến thức liên quan:** Ưu điểm của cấu trúc tuyến tính là tốc độ chạy nhanh nhất, nhưng tốn RAM và không thể dùng chung module.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0252",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Cấu trúc chương trình nào không thể thực hiện được việc chia sẻ dùng chung module?",
      "options": [
        {
          "key": "A",
          "text": "Cấu trúc overlay"
        },
        {
          "key": "B",
          "text": "Cấu trúc phân trang"
        },
        {
          "key": "C",
          "text": "Cấu trúc module"
        },
        {
          "key": "D",
          "text": "Cấu trúc tuyến tính"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "**Cấu trúc tuyến tính** gộp toàn bộ chương trình thành một khối duy nhất nên **không thể tách riêng để chia sẻ dùng chung module** giữa các chương trình khác nhau. Các cấu trúc module (phân đoạn), phân trang hay overlay đều hỗ trợ chia nhỏ và tái sử dụng/chia sẻ mã.\n📌 **Kiến thức liên quan:** Chia sẻ thư viện/module giúp tiết kiệm RAM khi nhiều tiến trình cùng dùng chung một đoạn mã.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0253",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Việc phân chia module trong chương trình có cấu trúc module do cái gì thực hiện?",
      "options": [
        {
          "key": "A",
          "text": "Hệ điều hành"
        },
        {
          "key": "B",
          "text": "Người lập trình"
        },
        {
          "key": "C",
          "text": "Chương trình dịch"
        },
        {
          "key": "D",
          "text": "Tự động."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo giáo trình Nguyên lý HĐH (BKHN), trong chương trình có cấu trúc module, việc phân chia chương trình thành các module độc lập (code, data, stack, hàm...) do **chương trình dịch (compiler)** thực hiện khi biên dịch mã nguồn.\n📌 **Kiến thức liên quan:** Sau khi chia module, hệ điều hành quản lý chúng thông qua bảng quản lý đoạn/module.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0254",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Trong cấu trúc phân trang, bảng quản lí trang được tạo ra bởi:",
      "options": [
        {
          "key": "A",
          "text": "Tự động"
        },
        {
          "key": "B",
          "text": "Người lập trình"
        },
        {
          "key": "C",
          "text": "Chương trình dịch"
        },
        {
          "key": "D",
          "text": "Hệ điều hành."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong cơ chế phân trang, **Hệ điều hành** chịu trách nhiệm tạo và quản lý **bảng quản lý trang (Page Table)** cho từng tiến trình để ánh xạ trang logic sang khung trang vật lý; phần cứng MMU sử dụng bảng này khi dịch địa chỉ.\n📌 **Kiến thức liên quan:** Phân trang hoàn toàn trong suốt đối với người lập trình và trình biên dịch.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0255",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Trong kĩ thuật quản lí bộ nhớ phân vùng cố định sử dụng phương pháp nào để quản lí bộ nhớ tự do:",
      "options": [
        {
          "key": "A",
          "text": "Danh sách các vùng bộ nhớ tự do."
        },
        {
          "key": "B",
          "text": "Bản đồ bitmap"
        },
        {
          "key": "C",
          "text": "Danh sách các vùng bộ nhớ đã cấp phát"
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình/đáp án BKHN chọn A (Danh sách các vùng bộ nhớ tự do). Về mặt lý thuyết chung (Tanenbaum Ch.3), quản lý vùng trống có thể dùng Danh sách liên kết hoặc Bitmap (chia theo đơn vị cấp phát cố định).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0256",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kĩ thuật quản lí bộ nhớ phân vùng động, số lượng chương trình có thể nạp vào bộ nhớ lớn nhất là:",
      "options": [
        {
          "key": "A",
          "text": "Hệ số song song"
        },
        {
          "key": "B",
          "text": "Không xác định"
        },
        {
          "key": "C",
          "text": "Hệ số vùng cố định"
        },
        {
          "key": "D",
          "text": "Hệ số nạp"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong quản lý bộ nhớ **phân vùng động (dynamic partitioning)**, kích thước và số lượng phân vùng thay đổi linh hoạt theo yêu cầu của các tiến trình nạp vào nên số chương trình tối đa nạp được vào bộ nhớ là **không xác định** (phụ thuộc kích thước từng tiến trình và mức độ phân mảnh).\n📌 **Kiến thức liên quan:** Ngược lại, ở phân vùng cố định, số chương trình tối đa cố định bằng số phân vùng (hệ số song song).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0257",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kĩ thuật quản lí bộ nhớ phân vùng động, cách thức quản lí bộ nhớ tự do bằng:",
      "options": [
        {
          "key": "A",
          "text": "Bản đồ bitmap"
        },
        {
          "key": "B",
          "text": "Danh sách các vùng bộ nhớ tự do"
        },
        {
          "key": "C",
          "text": "Danh sách các vùng bộ nhớ đã cấp phát."
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình/đáp án BKHN chọn A (Bản đồ bitmap). Lưu ý theo Tanenbaum (Ch.3): với phân vùng kích thước động (variable partitions), hệ điều hành thường dùng Danh sách liên kết các đoạn trống/đã cấp phát để hỗ trợ First-fit/Best-fit, còn Bitmap gắn với đơn vị cấp phát cố định.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0258",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kĩ thuật phân đoạn, số lượng phần tử trong bảng quản lí đoạn là:",
      "options": [
        {
          "key": "A",
          "text": "1024 phần tử"
        },
        {
          "key": "B",
          "text": "3 đoạn (stack, data, code)"
        },
        {
          "key": "C",
          "text": "Số lượng module."
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong kỹ thuật **phân đoạn (Segmentation)**, mỗi module (đoạn logic như code, data, stack, thư viện...) tương ứng với một mục nhập trong bảng quản lý đoạn (Segment Table), do đó số phần tử của bảng bằng **số lượng module** của chương trình.\n📌 **Kiến thức liên quan:** Mỗi phần tử bảng đoạn lưu địa chỉ cơ sở (base), độ dài (limit) và quyền bảo vệ của đoạn đó.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0259",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Kích thước một trang (máy 386) là:",
      "options": [
        {
          "key": "A",
          "text": "4K"
        },
        {
          "key": "B",
          "text": "2K"
        },
        {
          "key": "C",
          "text": "16K"
        },
        {
          "key": "D",
          "text": "8K"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trên kiến trúc Intel **80386 (x86 32-bit)**, kích thước tiêu chuẩn của một trang bộ nhớ là **4 KB** (4096 byte, tương ứng 12 bit offset, kết hợp bảng trang 2 mức 10-10-12).\n📌 **Kiến thức liên quan:** Kích thước trang 4 KB tiếp tục là chuẩn mặc định trên hầu hết các CPU x86-64 hiện đại.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0260",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Trong kĩ thuật giảm bớt số phần tử của bảng trang, nếu sử dụng kĩ thuật bảng trang ngược thì số bảng phải\ndùng là:",
      "options": [
        {
          "key": "A",
          "text": "4"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "1"
        },
        {
          "key": "D",
          "text": "3"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Với kỹ thuật **bảng trang ngược (Inverted Page Table)**, toàn hệ thống chỉ cần duy nhất **1 bảng trang chung** (mỗi mục nhập ứng với một khung trang vật lý, lưu cặp `<PID, Virtual Page>`), thay vì mỗi tiến trình có một bảng trang riêng.\n📌 **Kiến thức liên quan:** Bảng trang ngược tiết kiệm đáng kể RAM cho không gian địa chỉ 64-bit, nhưng tăng thời gian tra cứu (cần kết hợp bảng băm và TLB).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0261",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Trong kĩ thuật giảm bớt số phần tử của bảng trang, nếu sử dụng kĩ thuật phân trang nhiều cấp thì số bảng phải\ndùng là:",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "3"
        },
        {
          "key": "C",
          "text": "4"
        },
        {
          "key": "D",
          "text": "2"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo ví dụ trong slide BKHN (tương ứng kiến trúc phân trang 4 cấp như x86-64: PML4 → PDPT → PD → PT) nên chọn C (4). Tổng quát trên thực tế, phân trang nhiều cấp có thể dùng 2 cấp (x86 32-bit), 3, 4 hoặc 5 cấp tùy CPU.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0262",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Tài nguyên của hệ thống bao gồm:",
      "options": [
        {
          "key": "A",
          "text": "Bộ nhớ, bộ xử lí, bộ nhớ ngoài, máy in."
        },
        {
          "key": "B",
          "text": "Bộ nhớ, bộ xử lí, hệ điều hành, các thiết bị vào ra."
        },
        {
          "key": "C",
          "text": "Bộ nhớ, bộ xử lí và các thiết bị vào ra."
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo slide BKHN, tài nguyên hệ thống gồm: Bộ xử lý, Bộ nhớ (trong/ngoài), Thiết bị vào/ra VÀ Thông tin/Tệp tin/Chương trình; các phương án A–C đều thiếu hoặc lẫn HĐH nên chọn D.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0263",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "os_intro_arch"
    },
    {
      "question": "Hệ thống tính toán bao gồm các thành phần chính là:",
      "options": [
        {
          "key": "A",
          "text": "Phần cứng, hệ điều hành và người sử dụng."
        },
        {
          "key": "B",
          "text": "Phần cứng, chương trình ứng dụng và người sử dụng."
        },
        {
          "key": "C",
          "text": "Phần cứng, hệ điều hành, chương trình ứng dụng và người sử dụng."
        },
        {
          "key": "D",
          "text": "Phần cứng, hệ điều hành và chương trình ứng dụng."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo mô hình 4 lớp kinh điển (Silberschatz Fig 1.1), một hệ thống tính toán hoàn chỉnh gồm 4 thành phần chính: Phần cứng (Hardware), Hệ điều hành (Operating System), Chương trình ứng dụng (Application Programs) và Người sử dụng (Users).\n📌 **Kiến thức liên quan:** HĐH nằm ở tầng trung gian để điều phối việc sử dụng phần cứng giữa các chương trình ứng dụng của nhiều người dùng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0264",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Shell là gì?",
      "options": [
        {
          "key": "A",
          "text": "Là môi trường giao tiếp giữa phần cứng và hệ điều hành."
        },
        {
          "key": "B",
          "text": "Là môi trường giao tiếp giữa chương trình và hệ điều hành."
        },
        {
          "key": "C",
          "text": "Là môi trường giao tiếp giữa người sử dụng và hệ điều hành."
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Shell là lớp phần mềm hệ thống (bộ thông dịch lệnh như Bash, PowerShell, cmd) đóng vai trò môi trường giao tiếp trực tiếp giữa người sử dụng và hệ điều hành. Lưu ý: giao tiếp giữa chương trình và HĐH là System call, còn giữa phần cứng và HĐH là Driver/Interrupt.\n📌 **Kiến thức liên quan:** Ngoài CLI (Shell dòng lệnh), HĐH hiện đại còn cung cấp giao diện đồ họa GUI cho người dùng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0265",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Trong Linux/UNIX, chương trình giao diện dòng lệnh nhận và thông dịch lệnh người dùng gửi cho kernel thực thi được gọi là gì?",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Trong chế độ quản lí bộ nhớ phân đoạn kết hợp phân trang, việc truy nhập dữ liệu trên bộ nhớ cần mấy lần truy\nnhập?",
      "options": [
        {
          "key": "A",
          "text": "3"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "4"
        },
        {
          "key": "D",
          "text": "1"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong chế độ **phân đoạn kết hợp phân trang (Segmented Paging)** (khi không có TLB), để truy nhập 1 dữ liệu cần **3 lần truy nhập bộ nhớ**: (1) tra bảng đoạn để tìm bảng trang của đoạn, (2) tra bảng trang để tìm số hiệu khung trang vật lý, (3) truy nhập dữ liệu tại khung trang đó.\n📌 **Kiến thức liên quan:** Phân trang 1 mức hoặc phân đoạn thuần túy cần 2 lần truy nhập bộ nhớ; TLB giúp giảm số lần truy nhập thực tế xuống gần 1.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0266",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Sector có địa chỉ vật lí CHS (1,0,1) là sector có địa chỉ tuyệt đối trên ổ đĩa mềm là:",
      "options": [
        {
          "key": "A",
          "text": "63"
        },
        {
          "key": "B",
          "text": "31"
        },
        {
          "key": "C",
          "text": "127"
        },
        {
          "key": "D",
          "text": "36"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Với `CHS = (1, 0, 1)` trên đĩa mềm (`2 head`, `18 sector/track`): `LBA = (1 × 2 + 0) × 18 + (1 − 1) = 36`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0267",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Đĩa mềm chuẩn có `2 heads`, `18 sectors/track`. Địa chỉ tuyệt đối (LBA tính từ 0) = `(C × 2 + H) × 18 + (S − 1)`.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Sector có địa chỉ tuyệt đối là 66 thì có địa chỉ vật lí CHS (đối với chuẩn IDE) bằng:",
      "options": [
        {
          "key": "A",
          "text": "0,0,65"
        },
        {
          "key": "B",
          "text": "1,0,4"
        },
        {
          "key": "C",
          "text": "0,1,4"
        },
        {
          "key": "D",
          "text": "Không đáp án nào đúng."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Với chuẩn IDE (`63 sector/track`): `66 = 1 × 63 + 3` → `C = 0`, `H = 1`, `S = 3 + 1 = 4` → **0,1,4**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0268",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Chuẩn IDE có `63 sectors/track` (256 heads): chia địa chỉ tuyệt đối `LBA` cho `63`: thương là tổng số track `(C × 256 + H)`, số dư `+ 1` là `Sector S`.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Sector có địa chỉ tuyệt đối 4960 có địa chỉ vật lí CHS (đối với chuẩn IDE) bằng:",
      "options": [
        {
          "key": "A",
          "text": "12,5,47"
        },
        {
          "key": "B",
          "text": "3,78,47"
        },
        {
          "key": "C",
          "text": "34,6,47"
        },
        {
          "key": "D",
          "text": "0,78,47"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo chuẩn IDE/ECHS (BIOS INT 13h: `S = 63 sectors/track`, `H = 255 heads`), công thức đổi LBA (đánh số từ 0) sang CHS:\n- `s = (4960 mod 63) + 1 = 46 + 1 = 47`.\n- Tổng số track = `4960 div 63 = 78`.\n- Vì `78 < 255`: `C = 78 div 255 = 0`, `H = 78 mod 255 = 78`.\n⇒ Địa chỉ CHS là **0,78,47** (chọn D).\n📌 **Kiến thức liên quan:** Công thức chuyển đổi `LBA ↔ CHS`: `LBA = (C × H_max + h) × S_max + (s − 1)`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0269",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Chuẩn IDE có `63 sectors/track` (256 heads): chia địa chỉ tuyệt đối `LBA` cho `63`: thương là tổng số track `(C × 256 + H)`, số dư `+ 1` là `Sector S`.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Giá trị của phần tử trong bảng FAT16 là bao nhiêu thì chỉ ra cluster kết thúc?",
      "options": [
        {
          "key": "A",
          "text": "FFF8"
        },
        {
          "key": "B",
          "text": "FFF0"
        },
        {
          "key": "C",
          "text": "0FFF"
        },
        {
          "key": "D",
          "text": "FFFF"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo đặc tả FAT16 của Microsoft, mọi giá trị từ `0xFFF8` đến `0xFFFF` đều báo hiệu kết thúc chuỗi cluster (End-Of-Chain), trong đó `0xFFFF` là giá trị chuẩn phổ biến nhất.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0270",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Đặc điểm nào không phải là của cấu trúc chương trình module?",
      "options": [
        {
          "key": "A",
          "text": "Phân phối bộ nhớ liên tục khi chương trình hoạt động."
        },
        {
          "key": "B",
          "text": "Dùng chung module"
        },
        {
          "key": "C",
          "text": "Tạo bảng quản lí module"
        },
        {
          "key": "D",
          "text": "Biên tập riêng từng module"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Cấu trúc chương trình module cho phép nạp từng module vào các vùng nhớ rời rạc (tương ứng phân đoạn), nên **không cần phân phối bộ nhớ liên tục** cho toàn bộ chương trình. Các đặc điểm còn lại (biên tập riêng từng module, dùng chung module, có bảng quản lý module) đều đúng.\n📌 **Kiến thức liên quan:** Không cần bộ nhớ liên tục cho cả chương trình là ưu điểm lớn của cấu trúc module so với cấu trúc tuyến tính.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0271",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Phát biểu nào sau đây không phải là vai trò của phòng đệm?",
      "options": [
        {
          "key": "A",
          "text": "Giảm số lần truy cập vật lí."
        },
        {
          "key": "B",
          "text": "Tăng hiệu suất hệ thống."
        },
        {
          "key": "C",
          "text": "Đảm bảo độc lập giữa trao đổi và xử lí."
        },
        {
          "key": "D",
          "text": "Thực hiện song song giữa trao đổi vào ra và xử lí."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo bảng liệt kê vai trò chuẩn trong giáo trình BKHN, 'Tăng hiệu suất hệ thống' không nằm trong danh sách gạch đầu dòng định nghĩa riêng của kỹ thuật này nên được chọn làm đáp án loại trừ. Trên thực tế vận hành HĐH, cả buffering và SPOOL đều giúp tăng thông lượng/hiệu suất chung nhờ chồng lấn CPU và I/O.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0272",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Trong FAT32, vùng hệ thống bao gồm:",
      "options": [
        {
          "key": "A",
          "text": "MB, BS, FAT1, FAT2."
        },
        {
          "key": "B",
          "text": "MB, BS, ROOT."
        },
        {
          "key": "C",
          "text": "MB, BS, FAT1, FAT2, ROOT."
        },
        {
          "key": "D",
          "text": "MB, BS, FAT, ROOT."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong **FAT32**, vùng hệ thống (System Area) gồm **MB (Master Boot), BS (Boot Sector), FAT1, FAT2** (A) — **KHÔNG** có vùng ROOT cố định như FAT16, vì trong FAT32 thư mục gốc (Root Directory) là một chuỗi cluster linh hoạt nằm trong vùng **Data Area**.\n📌 **Kiến thức liên quan:** So sánh với FAT16 (`Q0323`): vùng hệ thống FAT16 gồm `MB, BS, FAT1, FAT2, ROOT` vì Root của FAT16 có kích thước cố định đặt ngay sau FAT2.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0273",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Đoạn găng là:",
      "options": [
        {
          "key": "A",
          "text": "Đoạn chương trình sử dụng tài nguyên trong."
        },
        {
          "key": "B",
          "text": "Đoạn chương trình sử dụng tài nguyên ngoài."
        },
        {
          "key": "C",
          "text": "Đoạn chương trình xử lí tài nguyên găng."
        },
        {
          "key": "D",
          "text": "Đoạn chương trình cho tài nguyên găng."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Đoạn găng (Critical Section / Critical Region) là đoạn mã chương trình trong đó tiến trình thực hiện truy cập và xử lý tài nguyên găng (tài nguyên dùng chung có khả năng phục vụ đồng thời bị hạn chế).\n📌 **Kiến thức liên quan:** Để tránh tranh chấp dữ liệu (race condition), tại một thời điểm chỉ được phép có tối đa một tiến trình (hoặc đúng số lượng cho phép) thực thi trong đoạn găng tương ứng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0274",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 3: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "deadlock_core"
    },
    {
      "question": "Tài nguyên găng là:",
      "options": [
        {
          "key": "A",
          "text": "Là tài nguyên của hệ thống."
        },
        {
          "key": "B",
          "text": "Là tài nguyên bên trong của hệ thống."
        },
        {
          "key": "C",
          "text": "Là tài nguyên bên ngoài của hệ thống."
        },
        {
          "key": "D",
          "text": "Là tài nguyên mà khả năng phục vụ đồng thời bị hạn chế."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Tài nguyên găng (Critical Resource) là tài nguyên dùng chung nhưng khả năng phục vụ đồng thời bị hạn chế (ví dụ: máy in, biến dùng chung, tệp đang ghi), nên không thể để nhiều tiến trình truy xuất tự do cùng lúc mà phải có cơ chế đồng bộ hóa.\n📌 **Kiến thức liên quan:** Khái niệm tài nguyên găng là gốc rễ dẫn đến bài toán đoạn găng (Critical Section) và điều kiện Mutual Exclusion trong Deadlock.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0275",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 3: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "deadlock_core"
    },
    {
      "question": "Tiến trình tồn tại ở mấy trạng thái chính?",
      "options": [
        {
          "key": "A",
          "text": "2"
        },
        {
          "key": "B",
          "text": "3"
        },
        {
          "key": "C",
          "text": "4"
        },
        {
          "key": "D",
          "text": "6"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo mô hình cơ bản của Tanenbaum (MOS Ch.2), một tiến trình tồn tại ở **3 trạng thái chính**:\n1. **Running** (Đang thực hiện — đang chiếm CPU).\n2. **Ready** (Sẵn sàng — đủ điều kiện chạy, đang chờ CPU).\n3. **Blocked / Waiting** (Bị chặn/Chờ — đang đợi I/O hoặc sự kiện bên ngoài).\n📌 **Kiến thức liên quan:** Khi bổ sung thêm trạng thái khởi tạo (**New**) và kết thúc (**Terminated/Exit**), ta có mô hình 5 trạng thái.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0276",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Chương trình nào không phải là chương trình hệ thống?",
      "options": [
        {
          "key": "A",
          "text": "Hệ điều hành"
        },
        {
          "key": "B",
          "text": "Chương trình vi điều khiển"
        },
        {
          "key": "C",
          "text": "Chương trình dịch."
        },
        {
          "key": "D",
          "text": "Chương trình biên dịch."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chương trình hệ thống (System programs) gồm hệ điều hành, trình biên dịch (compiler), trình thông dịch/chương trình dịch (translator), trình liên kết (linker)... Còn chương trình vi điều khiển (chương trình nhúng/firmware chạy trên vi điều khiển chuyên dụng) không thuộc nhóm chương trình hệ thống của máy tính đa dụng.\n📌 **Kiến thức liên quan:** Phần mềm máy tính thường chia thành 2 nhóm lớn: Phần mềm hệ thống và Phần mềm ứng dụng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0277",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Tại sao không có chuyển đổi từ trạng thái Ready sang trạng thái Blocked?",
      "options": [
        {
          "key": "A",
          "text": "Tiến trình đang chạy."
        },
        {
          "key": "B",
          "text": "Tiến trình chưa thực hiện."
        },
        {
          "key": "C",
          "text": "Tiến trình chưa đủ tài nguyên."
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Không có chuyển đổi trực tiếp từ **Ready → Blocked** vì tiến trình ở trạng thái Ready **chưa được cấp CPU để thực hiện**, nên nó không thể tự phát sinh yêu cầu I/O hay yêu cầu tài nguyên khiến mình bị chặn. Chỉ tiến trình đang ở trạng thái **Running** mới có thể chuyển sang **Blocked**.\n📌 **Kiến thức liên quan:** 4 chuyển trạng thái hợp lệ trong mô hình 3 trạng thái là: `Running → Blocked`, `Running → Ready`, `Ready → Running`, và `Blocked → Ready`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0278",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Tại sao không có chuyển đổi từ trạng thái Blocked sang trạng thái Running?",
      "options": [
        {
          "key": "A",
          "text": "Tiến trình đang chạy."
        },
        {
          "key": "B",
          "text": "Tiến trình chưa đủ tài nguyên."
        },
        {
          "key": "C",
          "text": "Tiến trình chưa thực hiện nên không thể bị blocked."
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi sự kiện I/O hoàn tất, tiến trình mới có dữ liệu chờ nhưng vẫn CHƯA có CPU (nên chọn B theo đề BKHN) — nó phải quay về hàng đợi `Ready` để bộ lập lịch phân phối CPU rồi mới sang `Running`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0279",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Bộ nhớ phân phối cho chương trình trong IBM PC có mấy loại, là những loại nào?",
      "options": [
        {
          "key": "A",
          "text": "2 loại: Bộ nhớ trong và bộ nhớ ngoài."
        },
        {
          "key": "B",
          "text": "2 loại: bộ nhớ chung và bộ nhớ riêng."
        },
        {
          "key": "C",
          "text": "3 loại: bộ nhớ ROM, bộ nhớ RAM, bộ nhớ cache."
        },
        {
          "key": "D",
          "text": "2 loại: bộ nhớ ROM, bộ nhớ RAM."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong kiến trúc bảo vệ bộ nhớ của IBM PC (x86 Protected Mode), không gian địa chỉ cấp phát cho chương trình gồm **2 loại: bộ nhớ chung** (quản lý bởi GDT — Global Descriptor Table) và **bộ nhớ riêng** (quản lý bởi LDT — Local Descriptor Table).\n📌 **Kiến thức liên quan:** Bộ nhớ chung dùng cho nhân HĐH và các thư viện dùng chung; bộ nhớ riêng cô lập dữ liệu/mã của từng tiến trình.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0280",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Bảng quản lí trang của một chương trình được mô tả như sau:\nTrang                   Khung trang\n0                         4\n1                         7\n2                         5\n3                         6\n4\n5\n6\n7\nBiết kích thước trang là 4KB. Địa chỉ của dữ liệu trong chương trình là 5457. Địa chỉ vật lý của dữ liệu là:",
      "options": [
        {
          "key": "A",
          "text": "30033"
        },
        {
          "key": "B",
          "text": "21841"
        },
        {
          "key": "C",
          "text": "1936"
        },
        {
          "key": "D",
          "text": "30936"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Ta có `5457 = 1 × 4096 + 1361` → Trang `1`, offset `1361`. Tra bảng trang: Trang `1` nằm ở Khung `7` → Địa chỉ vật lý = `7 × 4096 + 1361 = 28672 + 1361 = 30033`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0281",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Chia địa chỉ logic cho `4096` (`4KB`): `Số trang p = Địa chỉ // 4096`, `Offset d = Địa chỉ % 4096`; sau đó `Địa chỉ vật lý = Khung × 4096 + d`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Bảng quản lí trang được mô tả như sau:\nTrang                   Khung trang\n0                          4\n1                          6\n2                          7\n3                          6\n4\n5\n6\n7\nĐịa chỉ của dữ liệu trong chương trình là 6456. Địa chỉ vật lý của dữ liệu là (biết kích thước trang là 4KB):",
      "options": [
        {
          "key": "A",
          "text": "936"
        },
        {
          "key": "B",
          "text": "30936"
        },
        {
          "key": "C",
          "text": "26936"
        },
        {
          "key": "D",
          "text": "56936"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Ta có `6456 = 1 × 4096 + 2360` → Trang `1`, offset `2360`. Tra bảng trang: Trang `1` thuộc Khung `6` → Địa chỉ vật lý = `6 × 4096 + 2360 = 24576 + 2360 = 26936`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0282",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Chia địa chỉ logic cho `4096` (`4KB`): `p = 6456 // 4096`, `d = 6456 % 4096`, rồi ánh xạ sang khung trang tương ứng.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Trong kĩ thuật quản lí bộ nhớ phân vùng cố định thì số lượng chương trình có thể nạp vào bộ nhớ lớn nhất là\nbằng:",
      "options": [
        {
          "key": "A",
          "text": "Hệ số nạp"
        },
        {
          "key": "B",
          "text": "Hệ số vùng"
        },
        {
          "key": "C",
          "text": "Hệ số song song"
        },
        {
          "key": "D",
          "text": "Hệ số vùng cố định."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong quản lý bộ nhớ **phân vùng cố định (fixed partitioning)**, mỗi phân vùng chứa tối đa một chương trình, do đó số lượng chương trình nạp đồng thời lớn nhất bằng số phân vùng — gọi là **hệ số song song (degree of multiprogramming)**.\n📌 **Kiến thức liên quan:** Nhược điểm của phân vùng cố định là bị phân mảnh nội và giới hạn cứng số tiến trình chạy đồng thời.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0283",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kĩ thuật quản lí phân chương (vùng) động, các vùng nhớ sau còn trống có kích thước như sau:\n100k, 250k, 260k, 300k, 200k, 260k. Vùng nhớ nào sẽ được chọn để nạp chương trình có kích thước 210k theo giải\nthuật First Fit:",
      "options": [
        {
          "key": "A",
          "text": "250k"
        },
        {
          "key": "B",
          "text": "300k"
        },
        {
          "key": "C",
          "text": "260k"
        },
        {
          "key": "D",
          "text": "100k"
        },
        {
          "key": "E",
          "text": "210k"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Duyệt từ trái sang phải: `100K` (< 210K, bỏ qua) → gặp **`250K`** (≥ 210K, chọn ngay theo First Fit).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0284",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "First Fit duyệt từ đầu danh sách vùng trống và chọn **vùng đầu tiên** có kích thước `≥ 210K`.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong cấu trúc Overlay, chương trình được tổ chức các lớp như sau:\nLớp 0: 80K\nLớp 1: 40K, 60K, 100K\nLớp 2: 50K, 70K, 80K\nLớp 3: 60K, 70K\nLớp 4: 90K, 10K, 20K, 40K\nKích thước bộ nhớ yêu cầu để tổ chức cấu trúc chương trình này là:",
      "options": [
        {
          "key": "A",
          "text": "380K"
        },
        {
          "key": "B",
          "text": "610K"
        },
        {
          "key": "C",
          "text": "330K"
        },
        {
          "key": "D",
          "text": "420K"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cộng kích thước module lớn nhất ở mỗi lớp: `80K (Lớp 0) + 100K (Lớp 1) + 80K (Lớp 2) + 70K (Lớp 3) + 90K (Lớp 4) = 420K`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0285",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Trong cấu trúc Overlay, mỗi lớp chỉ nạp tối đa 1 module lớn nhất tại một thời điểm → Tổng bộ nhớ cần = Tổng `max(kích thước module)` của từng lớp.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Có mấy lớp giải thuật điều độ cấp thấp?",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "4"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo giáo trình Nguyên lý HĐH (BKHN), có **3 lớp giải thuật điều độ cấp thấp**:\n1. **Khóa trong** (các giải thuật phần mềm dùng biến cờ, luân phiên, Peterson).\n2. **Kiểm tra và xác lập** (lệnh phần cứng Test-and-Set / TSL).\n3. **Đèn báo (Semaphore)**.\n📌 **Kiến thức liên quan:** Cả 3 đều là công cụ cấp thấp được lập trình viên cài trực tiếp vào mã tiến trình; khác với công cụ cấp cao như Monitor.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0286",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Nhiệm vụ của trình biên tập (Edit/Linker) là gì?",
      "options": [
        {
          "key": "A",
          "text": "Biên tập ra file .exe"
        },
        {
          "key": "B",
          "text": "Biên tập ra file .obj"
        },
        {
          "key": "C",
          "text": "Liên kết các thư viện"
        },
        {
          "key": "D",
          "text": "Liên kết các module với nhau."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nhiệm vụ của **trình biên tập liên kết (Linker)** là **liên kết các module đối tượng (object modules)** đã biên dịch riêng lẻ lại với nhau, phân giải các tham chiếu địa chỉ giữa chúng để tạo thành chương trình thực thi.\n📌 **Kiến thức liên quan:** Quy trình tạo chương trình: Mã nguồn → Compiler (tạo `.obj`) → Linker (liên kết các module tạo `.exe`) → Loader (nạp vào RAM).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0287",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Chương trình biên tập theo cấu trúc nào có tốc độ thưc hiện nhanh nhất?",
      "options": [
        {
          "key": "A",
          "text": "Cấu trúc phân trang"
        },
        {
          "key": "B",
          "text": "Cấu trúc overlay"
        },
        {
          "key": "C",
          "text": "Cấu trúc tuyến tính."
        },
        {
          "key": "D",
          "text": "Cấu trúc phân đoạn"
        },
        {
          "key": "E",
          "text": "Cấu trúc động"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Cấu trúc tuyến tính** có tốc độ thực hiện nhanh nhất vì toàn bộ chương trình được nạp liên tục một lần duy nhất vào RAM; CPU thực thi trực tiếp mà không tốn chi phí nạp động (overlay/động) hay thời gian tra bảng ánh xạ (phân trang/phân đoạn).\n📌 **Kiến thức liên quan:** Tuy nhiên cấu trúc tuyến tính tốn nhiều RAM và không hỗ trợ dùng chung module.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0288",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Yêu cầu nào không phải là yêu cầu của giải thuật điều độ tiến trình?",
      "options": [
        {
          "key": "A",
          "text": "Không đưa các tiến trình vào trạng thái bế tắc."
        },
        {
          "key": "B",
          "text": "Nếu tài nguyên găng được giải phóng thì nó sẽ được phục vụ ngay cho tiến trình chờ."
        },
        {
          "key": "C",
          "text": "Không để tiến trình nằm vô hạn trong đoạn găng."
        },
        {
          "key": "D",
          "text": "Đảm bảo tài nguyên găng không phục vụ quá khả năng của mình."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình Nguyên lý HĐH (BKHN), 3 yêu cầu cốt lõi của giải thuật điều độ tiến trình (giải quyết bài toán đoạn găng) là: đảm bảo tài nguyên găng không phục vụ quá khả năng (D), không để tiến trình nằm vô hạn trong đoạn găng (C), và phục vụ ngay tiến trình chờ khi tài nguyên được giải phóng (B). Yêu cầu 'không đưa vào bế tắc' (A) thuộc bài toán chống deadlock ở mức cấp phát nhiều tài nguyên tổng thể.\n📌 **Kiến thức liên quan:** Tương đương với 3 tiêu chuẩn Mutual Exclusion, Progress và Bounded Waiting trong Silberschatz/Tanenbaum.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0289",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_core"
    },
    {
      "question": "Giải thuật điều độ nào không làm cho tiến trình phải chờ đợi tích cực?",
      "options": [
        {
          "key": "A",
          "text": "Semaphore"
        },
        {
          "key": "B",
          "text": "Khoá trong"
        },
        {
          "key": "C",
          "text": "Kiểm tra và xác lập"
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Semaphore** cho phép tiến trình không vào được vùng găng chuyển sang trạng thái **Blocked (ngủ chờ)** trong hàng đợi của semaphore thay vì lặp liên tục chiếm CPU (không chờ đợi tích cực / no busy waiting). Ngược lại, **Khóa trong** và **Kiểm tra và xác lập (Test-and-Set)** đều dùng vòng lặp chờ tích cực (busy waiting).\n📌 **Kiến thức liên quan:** Loại bỏ busy waiting giúp tiết kiệm chu kỳ CPU và tránh bài toán đảo ngược ưu tiên (Priority Inversion).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0290",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Cho bảng thông tin của các tiến trình\nThứ tự       Thời điểm kích hoạt          Thời gian hoạt động\np0                     0                              7\np1                     2                              5\np2                     5                             6\np3                     8                              4\nThời gian chờ đợi trung bình theo giải thuật FCFS là:",
      "options": [
        {
          "key": "A",
          "text": "4"
        },
        {
          "key": "B",
          "text": "5.5"
        },
        {
          "key": "C",
          "text": "6.33"
        },
        {
          "key": "D",
          "text": "3"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chạy theo FCFS: `p0[0..7]`(chờ `0`), `p1[7..12]`(chờ `7−2 = 5`), `p2[12..18]`(chờ `12−5 = 7`), `p3[18..22]`(chờ `18−8 = 10`). Trung bình = `(0 + 5 + 7 + 10) / 4 = 5.5`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0291",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "FCFS: `Waiting = Start − Arrival`. Lần lượt cộng dồn thời gian chạy của p0, p1, p2, p3 rồi tính trung bình.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Cho bảng thông tin của các tiến trình\nThứ tự       Thời điểm kích hoạt          Thời gian hoạt động\np0                     0                              7\np1                     2                              5\np2                     4                              6\np3                     5                             4\nThời gian chờ đợi trung bình theo giải thuật SJF là:",
      "options": [
        {
          "key": "A",
          "text": "5"
        },
        {
          "key": "B",
          "text": "5.75"
        },
        {
          "key": "C",
          "text": "6"
        },
        {
          "key": "D",
          "text": "5.25"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "`p0[0..7]`(chờ `0`); ở `t=7` cả p1(5), p2(6), p3(4) đã đến → chạy `p3[7..11]`(chờ `7−5 = 2`) → `p1[11..16]`(chờ `11−2 = 9`) → `p2[16..22]`(chờ `16−4 = 12`). Trung bình = `(0 + 9 + 12 + 2) / 4 = 23 / 4 = 5.75`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0292",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "SJF độc quyền (non-preemptive): `p0` đến ở `t=0` chạy hết `[0..7]`; tại `t=7` chọn tiến trình đã đến có thời gian hoạt động ngắn nhất chạy tiếp.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Cho bảng thông tin của các tiến trình\nThứ tự       Thời điểm kích hoạt          Thời gian hoạt động\np0                     0                             7\np1                     2                              5\np2                     5                             6\nThời gian chờ đợi trung bình theo giải thuật Round Robin với thời gian lượng tử là 3 :",
      "options": [
        {
          "key": "A",
          "text": "7"
        },
        {
          "key": "B",
          "text": "7.33"
        },
        {
          "key": "C",
          "text": "6.66"
        },
        {
          "key": "D",
          "text": "7.66"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Gantt RR (`q=3`): `p0[0..3]`(còn 4) → `p1[3..6]`(còn 2, `p2` đến ở 5) → `p0[6..9]`(còn 1) → `p2[9..12]`(còn 3) → `p1[12..14]`(**xong ở 14**, chờ `14−2−5 = 7`) → `p0[14..15]`(**xong ở 15**, chờ `15−0−7 = 8`) → `p2[15..18]`(**xong ở 18**, chờ `18−5−6 = 7`). TB = `(8 + 7 + 7) / 3 = 7.33`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0293",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Vẽ Gantt cho RR (`q=3`): chú ý thời điểm `p1` đến (`t=2`) và `p2` đến (`t=5`) để xếp hàng đợi chính xác; `Waiting = Finish − Arrival − Burst`.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Các tham số trong file win.ini, config.sys minh hoạ cho nguyên lí nào?",
      "options": [
        {
          "key": "A",
          "text": "Nguyên lý phủ chức năng."
        },
        {
          "key": "B",
          "text": "Nguyên lí giá trị chuẩn."
        },
        {
          "key": "C",
          "text": "Nguyên lí bảng tham số điều khiển."
        },
        {
          "key": "D",
          "text": "Nguyên lí Macroprocessor."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các tệp cấu hình như win.ini, config.sys lưu giữ tập hợp các tham số điều khiển hệ thống để HĐH đọc và thiết lập môi trường khi khởi động mà không cần sửa mã nguồn — đây là minh họa điển hình cho Nguyên lí bảng tham số điều khiển.\n📌 **Kiến thức liên quan:** Trên hệ thống hiện đại, cơ chế này tương đương với Windows Registry hoặc thư mục cấu hình /etc trên Linux.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0294",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Lớp giải thuật phòng ngừa thường áp dụng với những hệ thống:",
      "options": [
        {
          "key": "A",
          "text": "Vừa và nhỏ."
        },
        {
          "key": "B",
          "text": "Tổn thất khi xảy ra nhỏ."
        },
        {
          "key": "C",
          "text": "Xuất hiện nhiều bế tắc."
        },
        {
          "key": "D",
          "text": "Xuất hiện ít bế tắc."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Lớp giải thuật phòng ngừa bế tắc (Deadlock Prevention) áp đặt các quy tắc chặt chẽ ngay từ thiết kế để phá vỡ ít nhất 1 trong 4 điều kiện Coffman; vì làm giảm mức độ song song và hiệu suất sử dụng tài nguyên nên nó thường chỉ áp dụng cho hệ thống có nguy cơ xuất hiện nhiều bế tắc.\n📌 **Kiến thức liên quan:** Nếu hệ thống ít xảy ra bế tắc, người ta thường dùng Dự báo & tránh (Banker) hoặc Nhận biết & khắc phục.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0295",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Phát biểu về bộ nhớ của IBM PC: “Một chương trình được quyền truy nhập tới chương trình và dữ liệu của\nchương trình bằng hoặc kém ưu tiên hơn”.",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng.** Theo mô hình vòng bảo vệ (Protection Rings 0–3) trên kiến trúc IBM PC (x86), chương trình ở mức ưu tiên cao hơn (số ring nhỏ hơn, ví dụ Ring 0 của Kernel) có quyền truy nhập tới dữ liệu và mã của mức bằng hoặc kém ưu tiên hơn, nhưng chiều ngược lại bị cấm.\n📌 **Kiến thức liên quan:** Cơ chế này ngăn ứng dụng người dùng (Ring 3) can thiệp trái phép vào nhân hệ điều hành (Ring 0).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0296",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Đặc điểm nào không phải là của cấu trúc chương trình overlay:",
      "options": [
        {
          "key": "A",
          "text": "Phân phối bộ nhớ theo sơ đồ tĩnh."
        },
        {
          "key": "B",
          "text": "Tiết kiệm bộ nhớ."
        },
        {
          "key": "C",
          "text": "Module ở lớp thứ i được gọi bởi module ở lớp thứ i-1."
        },
        {
          "key": "D",
          "text": "Tại một thời điểm có nhiều hơn n module trong bộ nhớ (n là số lượng lớp)."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong **cấu trúc Overlay**, các module cùng một lớp sẽ dùng chung một vùng nhớ (ghi đè lên nhau khi cần), do đó tại một thời điểm mỗi lớp chỉ có **tối đa 1 module** trong bộ nhớ — tức tổng số module trong RAM **không vượt quá n** (với n là số lớp). Vì vậy phát biểu D là sai.\n📌 **Kiến thức liên quan:** Dung lượng RAM yêu cầu của chương trình Overlay = tổng kích thước của module lớn nhất ở mỗi lớp.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0297",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Đặc điểm nào không phải là của cấu trúc chương trình tuyến tính:",
      "options": [
        {
          "key": "A",
          "text": "Không tốn bộ nhớ khi thực hiện."
        },
        {
          "key": "B",
          "text": "Thời gian thực hiện tối thiểu."
        },
        {
          "key": "C",
          "text": "Lưu động cao."
        },
        {
          "key": "D",
          "text": "Không dùng chung module."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Cấu trúc tuyến tính** thực chất **rất tốn bộ nhớ** vì bắt buộc phải nạp toàn bộ chương trình vào một vùng RAM liên tục trước khi chạy. Các đặc điểm còn lại (thời gian thực hiện tối thiểu, lưu động cao, không dùng chung module) đều đúng với cấu trúc tuyến tính.\n📌 **Kiến thức liên quan:** Để tiết kiệm RAM hơn cấu trúc tuyến tính, người ta dùng cấu trúc động, overlay hoặc bộ nhớ ảo.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0298",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "BitDiskError = 1 khi không có lỗi truy cập đĩa ở lần truy cập cuối cùng:",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng (A)** — Theo đặc tả FAT16 của Microsoft, trong phần tử dự trữ `FAT[1]`, bit 14 (`HrdErrBitMask`, còn gọi là `BitDiskError`) có giá trị **`1`** khi **không có lỗi đọc/ghi đĩa** ở lần truy cập/mount gần nhất, và bằng **`0`** nếu xảy ra lỗi I/O đĩa.\n📌 **Kiến thức liên quan:** Hai cờ trạng thái trong `FAT[1]` (FAT16): bit 15 = `BitShutdown` (`1` = tắt đúng cách), bit 14 = `BitDiskError` (`1` = không lỗi đĩa).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0299",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fat_system_details"
    },
    {
      "question": "Chức năng nào không phải của FAT:",
      "options": [
        {
          "key": "A",
          "text": "Quản lí truy cập file."
        },
        {
          "key": "B",
          "text": "Quản lí bộ nhớ tự do trên đĩa."
        },
        {
          "key": "C",
          "text": "Quản lí bộ nhớ phân phối cho từng file."
        },
        {
          "key": "D",
          "text": "Quản lí bộ nhớ kém chất lượng."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Bảng FAT có 3 chức năng chính: quản lý các cluster đã cấp phát cho từng file (C), quản lý các cluster tự do = `0x0000` (B), và đánh dấu các cluster hỏng/kém chất lượng = `0xFFF7`/`0x0FFFFFF7` (D). FAT **KHÔNG** có chức năng **quản lý truy cập file** (phân quyền, mở/đóng file thuộc về thư mục/OS) → chọn **A**.\n📌 **Kiến thức liên quan:** Thông tin về quyền/thuộc tính cơ bản (Read-Only, Hidden, System, Archive) nằm ở byte thuộc tính (offset `0x0B`) trong phần tử thư mục Root 32B, không nằm trong FAT.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0300",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Cấu trúc thư mục cây là của hệ thống nào?",
      "options": [
        {
          "key": "A",
          "text": "MS-DOS"
        },
        {
          "key": "B",
          "text": "UNIX"
        },
        {
          "key": "C",
          "text": "IBM OS"
        },
        {
          "key": "D",
          "text": "Cả a và c đều đúng"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong phân loại giáo trình Nguyên lý HĐH, **cấu trúc thư mục cây (tree-structured directory)** chặt chẽ (mỗi file chỉ có đúng một đường dẫn từ gốc, không hỗ trợ liên kết chia sẻ) là đặc trưng của **MS-DOS** và **IBM OS** → chọn **D (`Cả a và c đều đúng`)**.\n📌 **Kiến thức liên quan:** So sánh với `Q0302`: UNIX sử dụng cấu trúc thư mục phân cấp mở rộng (đồ thị không chu trình — acyclic graph) cho phép chia sẻ file giữa nhiều thư mục thông qua hard link/symbolic link.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0301",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Cấu trúc thư mục phân cấp là của hệ thống nào?",
      "options": [
        {
          "key": "A",
          "text": "UNIX"
        },
        {
          "key": "B",
          "text": "MS-DOS"
        },
        {
          "key": "C",
          "text": "IBM OS"
        },
        {
          "key": "D",
          "text": "Windows NT"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong phân loại giáo trình Nguyên lý HĐH, **UNIX** (A) là hệ thống tiêu biểu sử dụng **cấu trúc thư mục phân cấp** (hierarchical / đồ thị không chu trình có hỗ trợ liên kết chia sẻ file qua i-node), phân biệt với cấu trúc cây thuần túy của MS-DOS/IBM OS (`Q0301`).\n📌 **Kiến thức liên quan:** Trên UNIX/Linux, toàn bộ hệ thống tập tin gắn vào một gốc duy nhất `/` (single root) và hỗ trợ hard link (trỏ chung i-node) lẫn symbolic link.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0302",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Trong bảng tham số của Bootsector của FAT16, trường lưu thông tin kích thước của FAT có offset:",
      "options": [
        {
          "key": "A",
          "text": "1Eh"
        },
        {
          "key": "B",
          "text": "1Ch"
        },
        {
          "key": "C",
          "text": "24h"
        },
        {
          "key": "D",
          "text": "16h"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong bảng tham số BIOS (BPB) của Boot Sector **FAT16**, trường `BPB_FATSz16` (2 byte, lưu số sector của một bảng FAT) nằm tại offset **`16h`** (`0x16`) → chọn **D**.\n📌 **Kiến thức liên quan:** Các offset quan trọng của Boot Sector FAT16: `0Bh` (bytes/sector), `0Dh` (sectors/cluster), `0Eh` (reserved sectors), `10h` (số bảng FAT), `11h` (số phần tử Root), `16h` (kích thước FAT16). Với **FAT32** (`Q0356`), kích thước FAT nằm ở offset **`24h`** (`BPB_FATSz32`).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0303",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Hệ điều hành phân phối bộ nhớ ngoài cho người dùng với đơn vị là:",
      "options": [
        {
          "key": "A",
          "text": "Sector"
        },
        {
          "key": "B",
          "text": "Cylinder"
        },
        {
          "key": "C",
          "text": "Track"
        },
        {
          "key": "D",
          "text": "Cluster"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Hệ điều hành (trên các hệ thống FAT/NTFS) phân phối bộ nhớ đĩa cho tập tin theo đơn vị logic là **Cluster** (D) — tập hợp gồm `2^k` sector vật lý liên tiếp. Sector là đơn vị đọc/ghi vật lý nhỏ nhất của ổ đĩa, không phải đơn vị cấp phát của hệ thống tập tin.\n📌 **Kiến thức liên quan:** Trên UNIX/Linux, đơn vị cấp phát tương đương cluster được gọi là **block** (thường 4 KB).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0304",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Thành phần nào không nằm trong hệ thống quản lí file:",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống điều khiển ổ đĩa."
        },
        {
          "key": "B",
          "text": "Hệ thống truy nhập vật lí."
        },
        {
          "key": "C",
          "text": "Hệ thống truy nhập logic."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo mô hình phân tầng (xem `Q0235`), hệ thống quản lý file gồm **hệ thống truy nhập logic** (C) và **hệ thống truy nhập vật lý** (B). **Hệ thống điều khiển ổ đĩa** (A — disk driver/controller) thuộc hệ thống quản lý vào/ra (I/O) ở tầng thấp hơn, không nằm trong hệ thống quản lý file.\n📌 **Kiến thức liên quan:** Tầng trên cùng giao tiếp với ứng dụng là Logical File System, tầng dưới chuyển đổi sang địa chỉ block/sector là Physical File System, và tầng thực thi lệnh phần cứng là Device Driver.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0305",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Phòng đệm vòng tròn có mấy phòng đệm?",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "4"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Phòng đệm vòng tròn (Circular Buffering)** sử dụng từ **3 phòng đệm trở lên** (tối thiểu **3** phòng đệm xếp thành vòng tròn khép kín để luân phiên nạp dữ liệu, xử lý và ghi/giải phóng) — mở rộng từ phòng đệm đơn (1) và phòng đệm kép (2) (chọn C).\n📌 **Kiến thức liên quan:** Các kỹ thuật buffering: Single buffer (1 phòng đệm), Double buffer (2 phòng đệm — luân phiên đọc/xử lý), Circular buffer (≥3 phòng đệm — xử lý tốt các đợt I/O dồn dập).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0306",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Phòng đệm vòng tròn thường được áp dụng cho các hệ quản trị cơ sở dữ liệu?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng (chọn A).** Các hệ quản trị cơ sở dữ liệu (DBMS) thường xuyên thực hiện nhiều luồng đọc/ghi đĩa đồng thời và không đều (bursty I/O), nên sử dụng **phòng đệm vòng tròn (circular buffer / buffer pool)** để giảm số lần truy cập đĩa vật lý và tối đa hóa tính song song.\n📌 **Kiến thức liên quan:** Buffer pool trong DBMS quản lý nhiều khung đệm theo cơ chế vòng tròn kết hợp thuật toán thay thế trang (như LRU/Clock).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0307",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Đặc điểm nào không phải của Phòng đệm truy nhập theo giá trị?",
      "options": [
        {
          "key": "A",
          "text": "Vạn năng"
        },
        {
          "key": "B",
          "text": "Tốn bộ nhớ"
        },
        {
          "key": "C",
          "text": "Tiết kiệm thời gian chuyển thông tin"
        },
        {
          "key": "D",
          "text": "Hệ số song song cao."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong **phòng đệm truy nhập theo giá trị** (copy dữ liệu giữa buffer hệ thống và vùng nhớ của tiến trình):\n- Ưu điểm: **vạn năng** (A), **hệ số song song cao** (D) vì buffer hệ thống được giải phóng ngay sau khi copy.\n- Nhược điểm: **tốn bộ nhớ** (B) và **tốn thời gian sao chép/chuyển thông tin** trong RAM.\n⇒ Do đó **C (Tiết kiệm thời gian chuyển thông tin)** KHÔNG phải đặc điểm của phương pháp này.\n📌 **Kiến thức liên quan:** So sánh 2 phương pháp truy nhập phòng đệm: *Theo giá trị* (copy dữ liệu: vạn năng, song song cao, tốn RAM & thời gian copy) vs *Theo địa chỉ* (truyền con trỏ: tiết kiệm RAM & thời gian copy, kém vạn năng, song song thấp).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0308",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Đâu là đặc điểm của Phòng đệm truy nhập theo địa chỉ?",
      "options": [
        {
          "key": "A",
          "text": "Kém vạn năng"
        },
        {
          "key": "B",
          "text": "Hệ số song song thấp"
        },
        {
          "key": "C",
          "text": "Không tốn bộ nhớ và thời gian chuyển thông tin trong bộ nhớ."
        },
        {
          "key": "D",
          "text": "Cả 3 phương án đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "**Phòng đệm truy nhập theo địa chỉ** cấp trực tiếp con trỏ trỏ tới buffer hệ thống cho tiến trình thay vì sao chép dữ liệu:\n- **C (Đúng):** Không tốn thêm bộ nhớ phụ và không tốn thời gian copy dữ liệu trong RAM.\n- **A & B (Đúng):** Kém vạn năng và hệ số song song thấp hơn vì tiến trình giữ khóa trực tiếp trên buffer hệ thống trong suốt quá trình xử lý.\n⇒ Chọn **D (Cả 3 phương án đều đúng)**.\n📌 **Kiến thức liên quan:** Kỹ thuật truy nhập theo địa chỉ (zero-copy / pointer passing) đánh đổi tính linh hoạt và song song để tối ưu bộ nhớ và chi phí sao chép.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0309",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Trong kĩ thuật phòng đệm của hệ điều hành thì dữ liệu được đọc và ghi từ:",
      "options": [
        {
          "key": "A",
          "text": "RAM"
        },
        {
          "key": "B",
          "text": "Cache"
        },
        {
          "key": "C",
          "text": "Disk"
        },
        {
          "key": "D",
          "text": "Buffer"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong kỹ thuật **phòng đệm (buffering)**, thay vì tiến trình đọc/ghi trực tiếp từng thao tác lên thiết bị ngoại vi chậm chạp, mọi dữ liệu đều được đọc và ghi thông qua vùng nhớ trung gian là **Buffer** (chọn D), giúp gom nhiều thao tác nhỏ và giảm số lần truy cập vật lý.\n📌 **Kiến thức liên quan:** Buffering thuộc lớp phần mềm I/O độc lập với thiết bị, giúp đồng bộ hóa sự chênh lệch tốc độ giữa CPU/RAM và thiết bị ngoại vi.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0310",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Phát biểu sau là tính chất nào của hệ điều hành: “Hạn chế truy nhập không hợp thức”?",
      "options": [
        {
          "key": "A",
          "text": "Tin cậy và chuẩn xác."
        },
        {
          "key": "B",
          "text": "Bảo vệ."
        },
        {
          "key": "C",
          "text": "Hiệu quả."
        },
        {
          "key": "D",
          "text": "Kế thừa và thích nghi."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "'Hạn chế truy nhập không hợp thức' (ngăn chặn người dùng hoặc tiến trình truy cập trái phép vào bộ nhớ, tệp tin hay thiết bị không được cấp quyền) thể hiện tính chất Bảo vệ (Protection) của hệ điều hành.\n📌 **Kiến thức liên quan:** Tính chất Bảo vệ được thực thi nhờ phần cứng hỗ trợ như Dual-Mode (User/Kernel), thanh ghi Base/Limit và cơ chế phân quyền tệp (ACL/rwx).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0311",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu sau là tính chất nào của hệ điều hành: “Mọi công việc trong hệ thống đều phải có kiểm tra”?",
      "options": [
        {
          "key": "A",
          "text": "Tin cậy và chuẩn xác."
        },
        {
          "key": "B",
          "text": "Bảo vệ."
        },
        {
          "key": "C",
          "text": "Thuận tiện."
        },
        {
          "key": "D",
          "text": "Hiệu quả."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "'Mọi công việc trong hệ thống đều phải có kiểm tra' (kiểm tra lỗi, tính hợp lệ của dữ liệu và thao tác nhằm đảm bảo kết quả chính xác, không sai lệch) là nội dung của tính chất Tin cậy và chuẩn xác (Reliability).\n📌 **Kiến thức liên quan:** Tính tin cậy đi đôi với khả năng phát hiện sớm lỗi (checksum, kiểm tra tham số system call) và khôi phục hệ thống khi gặp sự cố.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0312",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "“Hệ điều hành là môi trường đối thoại giữa Máy – Thao tác viên – Người sử dụng” là cách nhìn của:",
      "options": [
        {
          "key": "A",
          "text": "Người lập trình hệ thống."
        },
        {
          "key": "B",
          "text": "Người dùng."
        },
        {
          "key": "C",
          "text": "Nhà kĩ thuật."
        },
        {
          "key": "D",
          "text": "Người quản lí."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong giáo trình Nguyên lý HĐH (BKHN), góc nhìn coi HĐH là 'môi trường đối thoại giữa Máy – Thao tác viên – Người sử dụng' là cách nhìn của Người lập trình hệ thống.\n📌 **Kiến thức liên quan:** Phân biệt với góc nhìn của Nhà kỹ thuật (HĐH bao trùm máy vật lý tạo ra máy logic mới) để tránh nhầm lẫn khi làm bài thi.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0313",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu sau liên quan tới nguyên lí nào của HĐH: “Không phải nhắc lại tới các giá trị thường dùng”?",
      "options": [
        {
          "key": "A",
          "text": "Bảng tham số điều khiển."
        },
        {
          "key": "B",
          "text": "Macroprocessor."
        },
        {
          "key": "C",
          "text": "Phủ chức năng."
        },
        {
          "key": "D",
          "text": "Giá trị chuẩn."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nguyên lí Giá trị chuẩn (Default value principle) cho phép hệ thống tự áp dụng các tham số mặc định hợp lý khi người dùng không chỉ định, giúp người dùng không phải nhắc lại các giá trị thường dùng nhiều lần.\n📌 **Kiến thức liên quan:** Nguyên lí này giúp giảm thao tác thừa và giúp người mới dễ sử dụng hệ thống mà không cần nắm sâu mọi tham số kỹ thuật.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0314",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Hệ điều hành thực hiện ở chế độ:",
      "options": [
        {
          "key": "A",
          "text": "Bảo vệ."
        },
        {
          "key": "B",
          "text": "Độc quyền."
        },
        {
          "key": "C",
          "text": "Không độc quyền."
        },
        {
          "key": "D",
          "text": "Thực."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nhân **Hệ điều hành** thực hiện ở chế độ **Độc quyền / Đặc quyền (Kernel mode / Privileged mode)** để có toàn quyền truy cập phần cứng, vùng nhớ hệ thống và thực thi các lệnh đặc quyền (như I/O, quản lý bảng trang, tắt ngắt).\n📌 **Kiến thức liên quan:** Kiến trúc CPU hỗ trợ tối thiểu 2 chế độ (Dual-mode operation: User mode và Kernel mode) nhằm bảo vệ HĐH khỏi lỗi của chương trình người dùng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0315",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Hệ điều hành được coi như là:",
      "options": [
        {
          "key": "A",
          "text": "Thành phần phần cứng."
        },
        {
          "key": "B",
          "text": "Mở rộng của máy tính điện tử."
        },
        {
          "key": "C",
          "text": "Hệ thống điều khiển phần cứng."
        },
        {
          "key": "D",
          "text": "Mở rộng của thành phần phần mềm."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo Tanenbaum (Modern Operating Systems, mục 1.1.1 'The Operating System as an Extended Machine') và giáo trình Nguyên lý HĐH, hệ điều hành được coi là phần mở rộng của máy tính điện tử (Extended Machine / Virtual Machine): nó che giấu sự phức tạp của phần cứng thô để tạo ra một máy ảo thân thiện, dễ lập trình và dễ sử dụng hơn.\n📌 **Kiến thức liên quan:** Đây là góc nhìn 'từ trên xuống' (top-down), song song với góc nhìn 'từ dưới lên' coi HĐH là Bộ quản lý tài nguyên.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0316",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Phát biểu sau đúng hay sai: “FAT là tập hợp các phần tử có kích thước bằng nhau”?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng (A)** — Bảng FAT là một mảng tuyến tính gồm các phần tử (entries) có kích thước hoàn toàn bằng nhau: mọi phần tử đều rộng 12 bit (FAT12), 16 bit (FAT16) hoặc 32 bit (FAT32), giúp HĐH tính nhanh vị trí phần tử thứ `i` bằng phép nhân đơn giản.\n📌 **Kiến thức liên quan:** Nhờ kích thước cố định, bảng FAT cho phép truy cập trực tiếp phần tử `FAT[k]` trong thời gian `O(1)`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0317",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Một phần tử Root có nội dung:\n424F4F54 20202020 494E4900 00000000\n00000000 0000198F 0AB50400 29A20000\n→ Kích thước của file là:",
      "options": [
        {
          "key": "A",
          "text": "41513B"
        },
        {
          "key": "B",
          "text": "10898B"
        },
        {
          "key": "C",
          "text": "41512B"
        },
        {
          "key": "D",
          "text": "10658B"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "4 byte cuối `29 A2 00 00` đọc theo Little-Endian là `0x0000A229` = `10×4096 + 2×256 + 2×16 + 9 = 41,513` bytes (`41513B`).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0318",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Kích thước file nằm ở **4 byte cuối (byte 28..31)** của phần tử Root 32B, lưu theo chuẩn **Little-Endian** (đảo ngược byte trước khi đổi sang hệ 10).",
      "extId": "root_hex_decode"
    },
    {
      "question": "Một phần tử Root có nội dung:\n424F4F54 20202020 494E4900 00000000\n00000000 0000198F 0AB50400 29A20000\n→ Tên của file là:",
      "options": [
        {
          "key": "A",
          "text": "BOOT.INI"
        },
        {
          "key": "B",
          "text": "BOOS.COM"
        },
        {
          "key": "C",
          "text": "BOOT.EXE"
        },
        {
          "key": "D",
          "text": "BOON.HMH"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "8 byte đầu `42 4F 4F 54 20 20 20 20` = `\"BOOT    \"`; 3 byte tiếp `49 4E 49` = `\"INI\"` → Tên file là **`BOOT.INI`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0319",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Tên file chuẩn 8.3 nằm ở **11 byte đầu** (`8 byte tên + 3 byte phần mở rộng`) mã ASCII (`0x20` là dấu cách).",
      "extId": "root_hex_decode"
    },
    {
      "question": "Thông tin của 18 bytes đầu tiên của bảng FAT12 như sau:\nFF0 FFF 006 FFF 002 000 00A 10A 000 ABA 003 000\nDanh sách cluster tạo nên file là:",
      "options": [
        {
          "key": "A",
          "text": "4-6-2-10-3"
        },
        {
          "key": "B",
          "text": "4-2-10-6-3"
        },
        {
          "key": "C",
          "text": "4-2-6-10-3"
        },
        {
          "key": "D",
          "text": "4-2-10-3-6"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Đánh chỉ số các phần tử 12-bit từ 0: `[0]=FF0, [1]=FFF, [2]=006, [3]=FFF, [4]=002, [5]=000, [6]=00A, ..., [10]=003`. Xuất phát từ `4`: `FAT[4]=2 → FAT[2]=6 → FAT[6]=10(00A) → FAT[10]=3 → FAT[3]=FFF` (kết thúc) → Chuỗi: **`4-2-6-10-3`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0320",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Trong FAT12, mỗi phần tử chiếm **12 bit (3 chữ số hex)** đánh chỉ số từ `0, 1, 2...`. Từ cluster đầu, tra giá trị tại chỉ số đó để nhảy tiếp tới khi gặp `FFF` (EOC).",
      "extId": "root_hex_decode"
    },
    {
      "question": "Phát biểu sau là tính chất nào của HĐH: “Hạn chế ảnh hưởng sai sót vô tình hay cố ý”?",
      "options": [
        {
          "key": "A",
          "text": "Bảo vệ."
        },
        {
          "key": "B",
          "text": "Thuận tiện."
        },
        {
          "key": "C",
          "text": "Tin cậy và chuẩn xác."
        },
        {
          "key": "D",
          "text": "Hiệu quả."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "'Hạn chế ảnh hưởng của các sai sót vô tình hay cố ý' (cô lập lỗi để một chương trình lỗi hoặc mã độc không làm hỏng dữ liệu của tiến trình khác hay làm sập HĐH) thuộc về tính chất Bảo vệ (Protection).\n📌 **Kiến thức liên quan:** Tính chất Bảo vệ vừa ngăn truy nhập trái phép, vừa cô lập phạm vi lan truyền lỗi nhờ không gian địa chỉ ảo tách biệt.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0321",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Vai trò dưới đây là của nguyên lí nào của HĐH: “Người dùng không cần biết đầy đủ hoặc sâu về hệ thống”?",
      "options": [
        {
          "key": "A",
          "text": "Bảng tham số điều khiển"
        },
        {
          "key": "B",
          "text": "Giá trị chuẩn"
        },
        {
          "key": "C",
          "text": "Macroprocessor"
        },
        {
          "key": "D",
          "text": "Phủ chức năng."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nhờ Nguyên lí Giá trị chuẩn (Default), hệ thống tự thiết lập sẵn các tham số ngầm định phù hợp, nên người dùng không cần biết đầy đủ hoặc sâu về cấu trúc bên trong hệ thống vẫn có thể thao tác và sử dụng hiệu quả.\n📌 **Kiến thức liên quan:** Ví dụ khi gọi lệnh biên dịch hoặc in ấn mà không truyền tùy chọn, HĐH/chương trình tự dùng cấu hình mặc định.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0322",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong FAT16, vùng hệ thống (system area) bao gồm:",
      "options": [
        {
          "key": "A",
          "text": "MB, BS, FAT1, FAT2"
        },
        {
          "key": "B",
          "text": "MB, BS, FAT1, FAT2, ROOT"
        },
        {
          "key": "C",
          "text": "MB, BS, ROOT"
        },
        {
          "key": "D",
          "text": "MB, BS, FAT, ROOT"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong **FAT16**, vùng hệ thống (System Area) bao gồm **MB (Master Boot), BS (Boot Sector), FAT1, FAT2, ROOT** (B). Khác với FAT32 (`Q0273`), thư mục gốc ROOT của FAT16 có kích thước cố định và nằm ngay sau bảng FAT2 trong vùng hệ thống.\n📌 **Kiến thức liên quan:** Bố cục đĩa FAT16: `[MBR] → [Boot Sector] → [FAT1] → [FAT2 (bản sao dự phòng)] → [ROOT] → [DATA Area]`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0323",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Nguyên lí Giá trị chuẩn còn có cách gọi tên khác là Nguyên tắc ngầm định (default), đúng hay sai?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phát biểu Đúng. Nguyên lí Giá trị chuẩn còn được gọi là Nguyên tắc ngầm định (Default principle), nghĩa là hệ thống cung cấp sẵn giá trị mặc định cho các tham số không được người dùng khai báo tường minh.\n📌 **Kiến thức liên quan:** Nguyên lí này góp phần nâng cao tính thuận tiện (Convenience) — một trong 5 tính chất chung của HĐH.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0324",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong vai trò đảm bảo độc lập của Phòng đệm, ‘độc lập’ ở đây bao gồm:",
      "options": [
        {
          "key": "A",
          "text": "Thông tin và phương tiện mang."
        },
        {
          "key": "B",
          "text": "Lưu trữ và xử lí."
        },
        {
          "key": "C",
          "text": "Bản ghi logic và vật lí."
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Vai trò **đảm bảo độc lập** của kỹ thuật phòng đệm (buffering) bao gồm cả 3 phương diện:\n- Độc lập giữa **thông tin và phương tiện mang** (A).\n- Độc lập giữa **lưu trữ và xử lý** (B).\n- Độc lập giữa **bản ghi logic** (chương trình xử lý) và **bản ghi vật lý** (khối trên đĩa/thiết bị) (C).\n⇒ Chọn **D (Cả 3 đều đúng)**.\n📌 **Kiến thức liên quan:** 3 vai trò kinh điển của phòng đệm trong giáo trình HĐH: (1) Giảm số lần truy cập vật lý, (2) Thực hiện song song trao đổi I/O và xử lý, (3) Đảm bảo độc lập giữa trao đổi và xử lý.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0325",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Đâu không phải là vai trò của SPOOL:",
      "options": [
        {
          "key": "A",
          "text": "Cho phép khai thác tối ưu thiết bị ngoại vi"
        },
        {
          "key": "B",
          "text": "Tăng độ an toàn thông tin"
        },
        {
          "key": "C",
          "text": "Giải phóng hệ thống khỏi sự ràng buộc về số lượng thiết bị."
        },
        {
          "key": "D",
          "text": "Tạo ra kĩ thuật lập trình mới, cho phép giảm số lần duyệt file trong khi xử lý."
        },
        {
          "key": "E",
          "text": "Tăng hiệu suất hệ thống."
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Theo bảng liệt kê vai trò chuẩn trong giáo trình BKHN, 'Tăng hiệu suất hệ thống' không nằm trong danh sách gạch đầu dòng định nghĩa riêng của kỹ thuật này nên được chọn làm đáp án loại trừ. Trên thực tế vận hành HĐH, cả buffering và SPOOL đều giúp tăng thông lượng/hiệu suất chung nhờ chồng lấn CPU và I/O.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0326",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "BitShutdown = 1 nếu ra khỏi hệ thống đúng cách, đúng hay sai?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng (A)** — Trong phần tử `FAT[1]` của FAT16, cờ `BitShutdown` (`ClnShutBitMask`, bit 15) được đặt bằng **`1`** nếu hệ thống đã tắt/ngắt kết nối ổ đĩa đúng cách (clean volume), và bằng **`0`** nếu tắt đột ngột (dirty volume — khi khởi động lại HĐH sẽ chạy `CHKDSK`/`ScanDisk`).\n📌 **Kiến thức liên quan:** Kết hợp với `BitDiskError` ở bit 14 (`Q0299`, `Q0354`, `Q0355`): cả hai bit đều mang logic \"1 = bình thường/không lỗi, 0 = có sự cố\".",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0327",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fat_system_details"
    },
    {
      "question": "Từ phần tử thứ mấy trở đi, mỗi phần tử trong FAT tương ứng với một cluster và ngược lại?",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "4"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Bắt đầu từ phần tử thứ **2** (B), mỗi phần tử `FAT[i]` tương ứng 1-1 với cluster dữ liệu thứ `i` trong vùng Data Area. Hai phần tử đầu tiên `FAT[0]` và `FAT[1]` được dành riêng cho hệ thống (`FAT[0]` lưu Media Descriptor mô tả loại đĩa, `FAT[1]` lưu EOC và các bit trạng thái Shutdown/DiskError).\n📌 **Kiến thức liên quan:** Vì lý do này, số hiệu cluster dữ liệu đầu tiên trên mọi đĩa FAT luôn là **cluster 2**, không bao giờ có cluster 0 hoặc 1 trong vùng dữ liệu.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0328",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Giá trị của phần tử trong bảng FAT32 là bao nhiêu thì chỉ ra bad cluster?",
      "options": [
        {
          "key": "A",
          "text": "0FFFFFF8"
        },
        {
          "key": "B",
          "text": "0FFFFFFF"
        },
        {
          "key": "C",
          "text": "FFFFFFFF"
        },
        {
          "key": "D",
          "text": "0FFFFFF7"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong bảng **FAT32**, giá trị **`0x0FFFFFF7`** (D) đánh dấu một **bad cluster** (cluster bị hỏng, không được cấp phát). Các giá trị `0x0FFFFFF8` đến `0x0FFFFFFF` đánh dấu kết thúc chuỗi cluster (End-Of-Chain).\n📌 **Kiến thức liên quan:** Giá trị bad cluster qua các phiên bản FAT: FAT12 = `0xFF7`, FAT16 = `0xFFF7`, FAT32 = `0x0FFFFFF7` (4 bit cao nhất của FAT32 là bit dự trữ nên bỏ qua khi so sánh).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0329",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Với hệ thống FAT16, bảng phân vùng (Master Boot) bắt đầu từ địa chỉ nào?",
      "options": [
        {
          "key": "A",
          "text": "1CDh"
        },
        {
          "key": "B",
          "text": "2BEh"
        },
        {
          "key": "C",
          "text": "1BEh"
        },
        {
          "key": "D",
          "text": "000h"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong Master Boot Record (MBR — 512 byte tại sector đầu tiên của đĩa cứng), **bảng phân vùng (Partition Table)** dài 64 byte (4 phân vùng × 16 byte) luôn bắt đầu tại địa chỉ offset **`1BEh`** (`0x1BE = 446`) → chọn **C**.\n📌 **Kiến thức liên quan:** Cấu trúc chuẩn 512 byte của MBR: `0x000–0x1BD` (446B mã khởi động Bootstrap), `0x1BE–0x1FD` (64B bảng phân vùng), `0x1FE–0x1FF` (2B chữ ký `55 AA`).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0330",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "fat_system_details"
    },
    {
      "question": "Quản lý bộ nhớ trong IBM PC có mấy mức ưu tiên (Privilege Levels) và mức thấp nhất/cao nhất là?",
      "options": [
        {
          "key": "A",
          "text": "3 (1/3)"
        },
        {
          "key": "B",
          "text": "3 (0/2)"
        },
        {
          "key": "C",
          "text": "4 (1/4)"
        },
        {
          "key": "D",
          "text": "4 (0/3)"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cơ chế bảo vệ bộ nhớ của IBM PC (kiến trúc Intel x86) chia thành **4 mức ưu tiên (Ring 0 đến Ring 3)**, trong đó **0** là mức ưu tiên cao nhất (Kernel) và **3** là mức ưu tiên thấp nhất (ứng dụng người dùng).\n📌 **Kiến thức liên quan:** Các HĐH hiện đại như Linux và Windows chủ yếu dùng 2 mức: Ring 0 (Kernel mode) và Ring 3 (User mode).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0331",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "“Từng module được biên tập riêng biệt, khi thực hiện chỉ việc nạp module đầu tiên vào bộ nhớ” là đặc điểm của\ncấu trúc chương trình nào?",
      "options": [
        {
          "key": "A",
          "text": "Cấu trúc động"
        },
        {
          "key": "B",
          "text": "Cấu trúc tuyến tính"
        },
        {
          "key": "C",
          "text": "Cấu trúc overlay"
        },
        {
          "key": "D",
          "text": "Cấu trúc phân trang"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đây là đặc trưng của **cấu trúc động (dynamic loading)**: các module được biên tập riêng biệt trên đĩa, khi chạy chỉ nạp module chính đầu tiên vào RAM; các module khác chỉ được nạp khi có lời gọi tới chúng.\n📌 **Kiến thức liên quan:** Cấu trúc động giúp tiết kiệm RAM (những hàm ít dùng như xử lý lỗi có thể không bao giờ cần nạp), nhưng làm tăng thời gian thực thi do phải nạp khi chạy.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0332",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Ý kiến nào không phải là nhược điểm của cấu trúc động?",
      "options": [
        {
          "key": "A",
          "text": "Tốn bộ nhớ"
        },
        {
          "key": "B",
          "text": "Thời gian thực hiện lớn"
        },
        {
          "key": "C",
          "text": "Kém linh động"
        },
        {
          "key": "D",
          "text": "Đòi hỏi người dùng phải hiểu cơ chế của hệ thống."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Ưu điểm chính của **cấu trúc động** là **tiết kiệm bộ nhớ** (chỉ nạp module khi cần gọi), nên \"Tốn bộ nhớ\" **không phải** là nhược điểm của nó. Các nhược điểm thực sự gồm: thời gian thực hiện lớn (do nạp động lúc chạy), kém linh động và đòi hỏi người lập trình phải tổ chức gọi/nạp rõ ràng.\n📌 **Kiến thức liên quan:** So sánh với cấu trúc tuyến tính: tuyến tính chạy nhanh nhưng tốn bộ nhớ; cấu trúc động tiết kiệm bộ nhớ nhưng chạy chậm hơn.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0333",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Trong cấu trúc phần tử của bảng phân vùng, khi đánh địa chỉ vật lí đầu, cần sử dụng bao nhiêu bit để đánh số\nhiệu sector/cylinder?",
      "options": [
        {
          "key": "A",
          "text": "6bit/10bit"
        },
        {
          "key": "B",
          "text": "8bit/8bit"
        },
        {
          "key": "C",
          "text": "10bit/6bit"
        },
        {
          "key": "D",
          "text": "4bit/12bit"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong mỗi phần tử 16 byte của **bảng phân vùng MBR**, địa chỉ CHS đầu (3 byte: byte 1–3) được bố trí như sau:\n- Byte 1: **Head** (8 bit).\n- Byte 2: 6 bit thấp là **Sector** (`6 bit`, giá trị 1–63); 2 bit cao ghép với Byte 3 tạo thành **Cylinder** (`2 + 8 = 10 bit`, giá trị 0–1023).\n⇒ Số bit cho sector/cylinder là **6bit/10bit** (chọn A).\n📌 **Kiến thức liên quan:** Cấu trúc 1 entry bảng phân vùng MBR (16B): `Boot flag (1B) | Start CHS (3B) | Type (1B) | End CHS (3B) | Start LBA (4B) | Total Sectors (4B)`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0334",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Cấu trúc một phần tử của bảng phân vùng như sau, tính số sector của phân vùng này:\n800001F9 0BFEBF30 B9093D00 387B4C00",
      "options": [
        {
          "key": "A",
          "text": "3701580"
        },
        {
          "key": "B",
          "text": "5012280"
        },
        {
          "key": "C",
          "text": "8388609"
        },
        {
          "key": "D",
          "text": "5689008"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "4 byte cuối là `38 7B 4C 00` đọc theo Little-Endian (đảo ngược thứ tự byte) thành `0x004C7B38` = `4×16^5 + 12×16^4 + 7×16^3 + 11×16^2 + 3×16 + 8 = 5,012,280` sectors.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0335",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Trong phần tử Partition Table 16 byte, **4 byte cuối cùng** (Little-Endian) biểu diễn tổng số sector của phân vùng.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Kích thước một sector thường là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "128B"
        },
        {
          "key": "B",
          "text": "256B"
        },
        {
          "key": "C",
          "text": "512B"
        },
        {
          "key": "D",
          "text": "4KB"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Kích thước truyền thống và phổ biến nhất của một **sector** trên đĩa cứng/đĩa mềm là **512 bytes** (chọn C). (Các ổ đĩa hiện đại chuẩn Advanced Format dùng 4KB nhưng trong kiến trúc chuẩn x86/MBR và giáo trình HĐH chuẩn là 512B).\n📌 **Kiến thức liên quan:** Sector là đơn vị đọc/ghi vật lý nhỏ nhất trên đĩa; hệ thống file gom nhiều sector thành 1 **cluster/block** (ví dụ 4KB = 8 sectors × 512B).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0336",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trong chế độ quản lí bộ nhớ phân đoạn kết hợp phân trang, SCB gồm các thành phần nào (theo đúng thứ tự):",
      "options": [
        {
          "key": "A",
          "text": "Dấu hiệu nạp PCB, địa chỉ nạp PCB, độ dài PCB."
        },
        {
          "key": "B",
          "text": "Độ dài PCB, địa chỉ nạp PCB, dấu hiệu nạp PCB."
        },
        {
          "key": "C",
          "text": "Dấu hiệu nạp PCB, độ dài PCB, địa chỉ nạp PCB."
        },
        {
          "key": "D",
          "text": "Địa chỉ nạp PCB, độ dài PCB, dấu hiệu nạp PCB."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình BKHN, trong chế độ phân đoạn kết hợp phân trang, mỗi mục nhập của bảng đoạn (**SCB** — Segment Control Block) quản lý một bảng trang (**PCB** — Page Control Block của đoạn đó) với 3 trường theo thứ tự: **Dấu hiệu nạp PCB, địa chỉ nạp PCB, độ dài PCB**.\n📌 **Kiến thức liên quan:** Lưu ý ký hiệu \"PCB\" trong chương quản lý bộ nhớ BKHN là Page Control Block (bảng quản lý trang), khác với Process Control Block ở chương tiến trình.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0337",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Đâu không phải đặc điểm của chế độ phân trang?",
      "options": [
        {
          "key": "A",
          "text": "Không cần phân phối bộ nhớ liên tục."
        },
        {
          "key": "B",
          "text": "Bị phân đoạn ngoài."
        },
        {
          "key": "C",
          "text": "Không sử dụng chung module giữa các chương trình."
        },
        {
          "key": "D",
          "text": "Bảng PCB có thể rất lớn."
        },
        {
          "key": "E",
          "text": "Hiệu quả không phụ thuộc vào cấu trúc chương trình nguồn."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Chế độ **phân trang (Paging)** sử dụng các khung trang kích thước cố định nên **không bị phân mảnh ngoài (phân đoạn ngoài)** — chỉ bị phân mảnh trong ở trang cuối. Do đó B là phát biểu không đúng.\n📌 **Kiến thức liên quan:** Trong ký hiệu giáo trình BKHN, \"bảng PCB\" ở đây là bảng quản lý trang (Page Control Block), có thể rất lớn nếu không gian địa chỉ lớn.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0338",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "PCB là cấu trúc dữ liệu quản lý tiến trình (PID, trạng thái, thanh ghi, con trỏ file, lập lịch...), không chứa mã khởi động (Bootstrap) hay dữ liệu bên ngoài tiến trình.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Trong chế độ quản lí bộ nhớ theo module, để đọc/ghi dữ liệu cần mấy lần truy nhập?",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "4"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong quản lý bộ nhớ theo **module (phân đoạn)** (không có cache phần cứng), mỗi thao tác đọc/ghi dữ liệu cần **2 lần truy nhập bộ nhớ**: lần 1 tra bảng đoạn (Segment Table) để lấy địa chỉ cơ sở và kiểm tra giới hạn; lần 2 truy nhập dữ liệu tại địa chỉ vật lý.\n📌 **Kiến thức liên quan:** Phân trang 1 mức cũng cần 2 lần truy nhập; phân đoạn kết hợp phân trang cần 3 lần.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0339",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Trong chế độ phân trang, để đọc/ghi dữ liệu cần mấy lần truy nhập?",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "2"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "4"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong chế độ **phân trang 1 mức** (khi không có TLB), để đọc/ghi dữ liệu cần **2 lần truy nhập bộ nhớ**: lần 1 truy cập bảng trang trong RAM để tìm số hiệu khung trang; lần 2 truy cập dữ liệu tại khung trang vật lý tương ứng.\n📌 **Kiến thức liên quan:** Khi có TLB hit, số lần truy nhập RAM giảm xuống chỉ còn 1 lần.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0340",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Đâu là đặc điểm của chế độ quản lí bộ nhớ theo module?",
      "options": [
        {
          "key": "A",
          "text": "Không cần phân phối bộ nhớ liên tục."
        },
        {
          "key": "B",
          "text": "Tồn tại hiện tượng phân đoạn ngoài."
        },
        {
          "key": "C",
          "text": "Hiệu quả phụ thuộc vào cấu trúc chương trình nguồn."
        },
        {
          "key": "D",
          "text": "Dễ dàng dùng chung module giữa các chương trình."
        },
        {
          "key": "E",
          "text": "Tất cả các ý trên."
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Quản lý bộ nhớ theo **module (phân đoạn)** có đầy đủ cả 4 đặc điểm: không cần cấp phát liên tục cả chương trình (chỉ liên tục trong từng module), bị phân mảnh ngoài do kích thước module khác nhau, hiệu quả phụ thuộc cách chia module từ chương trình nguồn, và dễ dàng chia sẻ dùng chung module.\n📌 **Kiến thức liên quan:** Khắc phục phân mảnh ngoài của phân đoạn bằng cách kết hợp phân đoạn với phân trang (Segmented Paging).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0341",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Kích thước file là:",
      "options": [
        {
          "key": "A",
          "text": "3034B"
        },
        {
          "key": "B",
          "text": "2749B"
        },
        {
          "key": "C",
          "text": "2855B"
        },
        {
          "key": "D",
          "text": "3603B"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "4 byte cuối `BD 0A 00 00` theo Little-Endian là `0x00000ABD` = `10×256 + 11×16 + 13 = 2749B`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0342",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Lấy **4 byte cuối (`BD 0A 00 00`)** đảo ngược theo Little-Endian rồi đổi từ hệ 16 sang hệ 10.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Số hiệu cluster bắt đầu là:",
      "options": [
        {
          "key": "A",
          "text": "16430"
        },
        {
          "key": "B",
          "text": "11840"
        },
        {
          "key": "C",
          "text": "19720"
        },
        {
          "key": "D",
          "text": "13093"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Byte 26..27 là `40 2E` → đảo Little-Endian thành `0x2E40` = `2×4096 + 14×256 + 4×16 = 11,840`.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0343",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Số hiệu cluster bắt đầu (2 byte thấp) nằm ngay trước trường kích thước file (**byte 26..27**: `40 2E`), đọc theo Little-Endian.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Thời điểm (h/m/s) tạo file:",
      "options": [
        {
          "key": "A",
          "text": "11h28m6s"
        },
        {
          "key": "B",
          "text": "12h28m12s"
        },
        {
          "key": "C",
          "text": "9h38m14s"
        },
        {
          "key": "D",
          "text": "8h34m16s"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Byte 14–15 (Creation Time, little-endian) là `86 5B` → `0x5B86` = `01011_011100_00110₂` → Giờ `11`, Phút `28`, Giây `6×2 = 12` → giá trị giải mã đúng là `11h28m12s`. (Lưu ý: đề gốc BKHN gõ nhầm phương án B thành `12h28m12s` lệch 1 giờ, còn A quên nhân 2 số giây).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0344",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Tên file là:",
      "options": [
        {
          "key": "A",
          "text": "SYSTEMS.SYS"
        },
        {
          "key": "B",
          "text": "READBST.H"
        },
        {
          "key": "C",
          "text": "READMBR.C"
        },
        {
          "key": "D",
          "text": "LOOPBCS.P"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "`52 45 41 44 4D 42 52 20` = `\"READMBR \"`; phần mở rộng `43 20 20` = `\"C  \"` → Tên file là **`READMBR.C`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0345",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Đổi 8 byte đầu (tên chính) và 3 byte kế (phần mở rộng) từ mã hex ASCII sang ký tự (`0x20` là khoảng trắng).",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Ngày (d/m/y) truy nhập cuối là:",
      "options": [
        {
          "key": "A",
          "text": "06/05/2011"
        },
        {
          "key": "B",
          "text": "04/08/2012"
        },
        {
          "key": "C",
          "text": "05/05/2011"
        },
        {
          "key": "D",
          "text": "15/05/2011"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "2 byte ngày `A5 3E` → `0x3EA5` = `0011111_0101_00101₂` → Năm = `31 + 1980 = 2011`, Tháng = `5`, Ngày = `5` → **`05/05/2011`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0346",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Trường ngày (`A5 3E`) đọc theo Little-Endian là `0x3EA5`; tách 16 bit theo `7 bit (Năm−1980) | 4 bit Tháng | 5 bit Ngày`.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Ngày (d/m/y) tạo file là:",
      "options": [
        {
          "key": "A",
          "text": "06/05/2011"
        },
        {
          "key": "B",
          "text": "05/05/2011"
        },
        {
          "key": "C",
          "text": "05/02/2012"
        },
        {
          "key": "D",
          "text": "15/05/2011"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "2 byte ngày `A5 3E` → `0x3EA5` = `0011111_0101_00101₂` → Năm = `31 + 1980 = 2011`, Tháng = `5`, Ngày = `5` → **`05/05/2011`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0347",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Trường ngày (`A5 3E`) đọc theo Little-Endian là `0x3EA5`; tách 16 bit theo `7 bit (Năm−1980) | 4 bit Tháng | 5 bit Ngày`.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Thời điểm (h/m/s) cập nhật cuối là:",
      "options": [
        {
          "key": "A",
          "text": "13h09m14s"
        },
        {
          "key": "B",
          "text": "13h09m15s"
        },
        {
          "key": "C",
          "text": "15h14m30s"
        },
        {
          "key": "D",
          "text": "15h14m28s"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Byte 22..23 `CF 79` → `0x79CF` = `01111_001110_01111₂` → Giờ `01111₂ = 15`, Phút `001110₂ = 14`, Giây/2 `01111₂ = 15` (`×2 = 30s`) → **`15h14m30s`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0348",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Giờ cập nhật cuối nằm ở **byte 22..23 (`CF 79`)**: đảo Little-Endian thành `0x79CF`, tách 16 bit theo `5 bit Giờ | 6 bit Phút | 5 bit (Giây/2)`.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Cấu trúc một phần tử ROOT cho như sau:\n52454144 4D425220 43202020 003C865B\nA53EA53E 0000CF79 A53E402E BD0A0000\n→ Ngày (d/m/y) cập nhật cuối là:",
      "options": [
        {
          "key": "A",
          "text": "05/05/2011"
        },
        {
          "key": "B",
          "text": "04/08/2012"
        },
        {
          "key": "C",
          "text": "07/05/2011"
        },
        {
          "key": "D",
          "text": "15/05/2011"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "2 byte ngày `A5 3E` → `0x3EA5` = `0011111_0101_00101₂` → Năm = `31 + 1980 = 2011`, Tháng = `5`, Ngày = `5` → **`05/05/2011`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0349",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Trường ngày (`A5 3E`) đọc theo Little-Endian là `0x3EA5`; tách 16 bit theo `7 bit (Năm−1980) | 4 bit Tháng | 5 bit Ngày`.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Trong bảng tham số đĩa hệ thống FAT, Bootsector mở rộng luôn có giá trị là bao nhiêu?",
      "options": [
        {
          "key": "A",
          "text": "24h"
        },
        {
          "key": "B",
          "text": "29h"
        },
        {
          "key": "C",
          "text": "2Eh"
        },
        {
          "key": "D",
          "text": "32h"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong cấu trúc Boot Sector (BPB mở rộng) của hệ thống file **FAT** (offset `0x26` ở FAT12/16, `0x42` ở FAT32), trường **Extended Boot Signature (dấu hiệu Bootsector mở rộng)** luôn có giá trị **`29h` (`0x29`)** để báo hiệu rằng 3 trường phía sau (Volume Serial Number, Volume Label, File System Type) là hợp lệ (chọn B).\n📌 **Kiến thức liên quan:** Phân biệt **MBR Signature** cuối sector 0 (`55AAh`) với **FAT Extended Boot Signature** (`29h`) trong Boot Sector của phân vùng FAT.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0350",
      "chapter": 5,
      "topic": "Phần cứng đĩa cứng & Tính dung lượng",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trong kĩ thuật quản lí phân chương (vùng) động, các vùng nhớ sau còn trống có kích thước như sau:\n100k, 250k, 260k, 300k, 200k, 260k. Vùng nhớ nào sẽ được chọn để nạp chương trình có kích thước 210k theo giải\nthuật Worst Fit:",
      "options": [
        {
          "key": "A",
          "text": "250k"
        },
        {
          "key": "B",
          "text": "300k"
        },
        {
          "key": "C",
          "text": "260k"
        },
        {
          "key": "D",
          "text": "100k"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong các vùng trống `100K, 250K, 260K, 300K, 200K, 260K`, vùng lớn nhất đủ chứa `210K` là **`300K`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0351",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Worst Fit duyệt toàn bộ danh sách vùng trống và chọn **vùng lớn nhất** để phần dư còn lại đủ lớn.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Thông tin 18 bytes đầu tiên của bảng FAT12 như sau:\nFF0 FFF FF0 005 FFF 004 009 003 007 008 ABC FF3\nCho biết số hiệu cluster bắt đầu là 6. Danh sách cluster tạo nên file là:",
      "options": [
        {
          "key": "A",
          "text": "6-8-9-7-3-4-5"
        },
        {
          "key": "B",
          "text": "6-7-3-5-4-8-9"
        },
        {
          "key": "C",
          "text": "6-9-8-7-3-5-4"
        },
        {
          "key": "D",
          "text": "6-7-5-4-8-9-3"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Chỉ số FAT12: `[3]=005, [4]=FFF, [5]=004, [6]=009, [7]=003, [8]=007, [9]=008`. Bắt đầu từ `6`: `FAT[6]=9 → FAT[9]=8 → FAT[8]=7 → FAT[7]=3 → FAT[3]=5 → FAT[5]=4 → FAT[4]=FFF` (EOC) → Chuỗi: **`6-9-8-7-3-5-4`**.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0352",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Đánh số thứ tự từng cụm 3 chữ số hex từ `0` (`FAT[0], FAT[1], ...`), bắt đầu từ `FAT[6]` và lần theo con trỏ tới khi gặp `FFF`.",
      "extId": "root_hex_decode"
    },
    {
      "question": "Chương trình dịch thực hiện ở chế độ:",
      "options": [
        {
          "key": "A",
          "text": "Độc quyền"
        },
        {
          "key": "B",
          "text": "Không độc quyền"
        },
        {
          "key": "C",
          "text": "Thực"
        },
        {
          "key": "D",
          "text": "Bảo vệ"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Chương trình dịch (Compiler)** là một chương trình hệ thống chạy ở không gian người dùng (user space), không phải một phần của nhân HĐH, nên nó thực hiện ở chế độ **Không độc quyền / Không đặc quyền (User mode)**.\n📌 **Kiến thức liên quan:** Khi compiler cần đọc/ghi tệp mã nguồn hoặc tệp thực thi, nó phải gọi system call để chuyển sang Kernel mode nhờ HĐH thực hiện.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0353",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Trong FAT16, BitDiskError là bit nào trong xyztFF8 (x,y,z,t là các bit)",
      "options": [
        {
          "key": "A",
          "text": "x"
        },
        {
          "key": "B",
          "text": "y"
        },
        {
          "key": "C",
          "text": "z"
        },
        {
          "key": "D",
          "text": "t"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong `FAT[1]` của FAT16 (16 bit có dạng `xyzt 1111 1111 1000₂` hay `xyztFF8` với `x,y,z,t` là 4 bit cao nhất từ bit 15 xuống bit 12): bit 15 (`x`) là `BitShutdown`, còn bit 14 (**`y`**) là **`BitDiskError`** (`HrdErrBitMask`, mặt nạ `0x4000`) → chọn **B**.\n📌 **Kiến thức liên quan:** `BitDiskError = 1` nghĩa là không có lỗi truy cập đĩa ở lần dùng trước; `= 0` nghĩa là đã gặp lỗi I/O đĩa.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0354",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Trong FAT16, BitShutdown là bit nào trong xyztFF8 (x,y,z,t là các bit)",
      "options": [
        {
          "key": "A",
          "text": "x"
        },
        {
          "key": "B",
          "text": "y"
        },
        {
          "key": "C",
          "text": "z"
        },
        {
          "key": "D",
          "text": "t"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong `FAT[1]` của FAT16 (`xyztFF8` với `x,y,z,t` là bit 15, 14, 13, 12): bit cao nhất — bit 15 (**`x`**) — là **`BitShutdown`** (`ClnShutBitMask`, mặt nạ `0x8000`) → chọn **A**.\n📌 **Kiến thức liên quan:** `BitShutdown = 1` biểu thị hệ thống đã ngắt ổ đĩa/tắt máy đúng cách; `= 0` biểu thị volume ở trạng thái \"dirty\" cần kiểm tra lỗi đĩa.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0355",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Trong phần tử FAT32, trường lưu thông tin kích thước của FAT có offset:",
      "options": [
        {
          "key": "A",
          "text": "1Ch"
        },
        {
          "key": "B",
          "text": "24h"
        },
        {
          "key": "C",
          "text": "0Eh"
        },
        {
          "key": "D",
          "text": "16h"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong Boot Sector (BPB) của **FAT32**, trường `BPB_FATSz16` tại offset `16h` được đặt bằng `0`, còn trường kích thước thực của một bảng FAT là `BPB_FATSz32` (4 byte, tính theo sector) nằm tại offset **`24h`** (`0x24`) → chọn **B**.\n📌 **Kiến thức liên quan:** Phân biệt offset kích thước FAT: FAT12/FAT16 dùng `16h` (`Q0303`), còn FAT32 dùng `24h` (`Q0356`).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0356",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Ai tạo ra SPOOL, người đó xử lí kết thúc, đúng hay sai?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng (chọn A).** Trong nguyên tắc tổ chức kỹ thuật **SPOOL** (Simultaneous Peripheral Operation On-Line), thành phần/tiến trình nào khởi tạo yêu cầu SPOOL thì chính nó chịu trách nhiệm xử lý giai đoạn kết thúc (giải phóng file đệm, hoàn tất trạng thái I/O).\n📌 **Kiến thức liên quan:** SPOOL tách quá trình trao đổi với thiết bị chậm (như máy in) qua đĩa trung gian, gồm 2 giai đoạn chính: thực hiện và xử lý kết thúc.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0357",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Trong tổ chức SPOOL, với mỗi phép trao đổi vào ra, hệ thống tạo ra mấy chương trình kênh?",
      "options": [
        {
          "key": "A",
          "text": "5"
        },
        {
          "key": "B",
          "text": "4"
        },
        {
          "key": "C",
          "text": "3"
        },
        {
          "key": "D",
          "text": "2"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong tổ chức **SPOOL**, mỗi phép trao đổi vào/ra được tách thành **2 chương trình kênh (channel programs)** độc lập (chọn D): (1) một chương trình kênh trao đổi dữ liệu giữa thiết bị ngoại vi và đĩa trung gian (spooling disk), và (2) một chương trình kênh trao đổi giữa đĩa trung gian với bộ nhớ chính.\n📌 **Kiến thức liên quan:** Nhờ tách thành 2 chương trình kênh qua đĩa tốc độ cao, tiến trình người dùng không phải chờ thiết bị ngoại vi tốc độ chậm (như máy in).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0358",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "SPOOL có can thiệp vào chương trình người dùng không?",
      "options": [
        {
          "key": "A",
          "text": "Có"
        },
        {
          "key": "B",
          "text": "Không"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Không (chọn B).** Kỹ thuật **SPOOL** hoạt động hoàn toàn **trong suốt (transparent)** ở mức hệ điều hành: chương trình người dùng chỉ thực hiện các lệnh đọc/ghi thiết bị bình thường mà không cần biết hay chỉnh sửa mã nguồn để làm việc với SPOOL.\n📌 **Kiến thức liên quan:** SPOOL tạo ra các thiết bị ảo (virtual devices), cho phép nhiều tiến trình chia sẻ thiết bị độc quyền (như máy in) mà không xung đột.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0359",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "SPOOL có mấy giai đoạn, là những giai đoạn nào?",
      "options": [
        {
          "key": "A",
          "text": "3 giai đoạn: khởi tạo, thực hiện, kết thúc."
        },
        {
          "key": "B",
          "text": "4 giai đoạn: khởi tạo, thực hiện, xử lí, kết thúc."
        },
        {
          "key": "C",
          "text": "2 giai đoạn: thực hiện, xử lí kết thúc."
        },
        {
          "key": "D",
          "text": "3 giai đoạn: khởi tạo, xử lí, kết thúc."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong giáo trình Nguyên lý HĐH (BKHN), hoạt động của **SPOOL** gồm **2 giai đoạn: thực hiện và xử lý kết thúc** (chọn C). Giai đoạn thực hiện tiến hành trao đổi dữ liệu qua đĩa trung gian; giai đoạn xử lý kết thúc hoàn tất trạng thái và giải phóng tài nguyên sau khi trao đổi xong.\n📌 **Kiến thức liên quan:** Kỹ thuật SPOOL (Simultaneous Peripheral Operation On-Line) thường được áp dụng cho máy in (print spooler) và các thiết bị tuần tự tốc độ chậm.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0360",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Phép trao đổi vào ra của các thiết bị ngoại vi được thực hiện thao nguyên lí nào?",
      "options": [
        {
          "key": "A",
          "text": "Bảng tham số điều khiển"
        },
        {
          "key": "B",
          "text": "Phủ chức năng."
        },
        {
          "key": "C",
          "text": "Hai loại tham số"
        },
        {
          "key": "D",
          "text": "Macroprocessor"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Phép trao đổi vào/ra của các thiết bị ngoại vi được thực hiện theo nguyên lý **Macroprocessor** (chọn D) — sử dụng các lệnh macro I/O chuẩn hóa để dịch yêu cầu vào/ra mức cao thành chuỗi thao tác điều khiển thiết bị tương ứng.\n📌 **Kiến thức liên quan:** Các nguyên lý quản lý thiết bị ngoại vi trong giáo trình HĐH: Bảng tham số điều khiển (lưu cấu hình hệ thống), Phủ chức năng, Hai loại tham số và Macroprocessor.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0361",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Thiết bị ngoại vi trong các máy tính thế hệ I và II có hạn chế gì?",
      "options": [
        {
          "key": "A",
          "text": "Tốc độ"
        },
        {
          "key": "B",
          "text": "Chủng loại"
        },
        {
          "key": "C",
          "text": "Số lượng"
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ở các máy tính thế hệ I và II, thiết bị ngoại vi bị hạn chế ở cả 3 yếu tố: **tốc độ** rất chậm, **chủng loại** ít ỏi và **số lượng** giới hạn (chọn D — Cả 3 đều đúng). CPU thường phải trực tiếp điều khiển ngoại vi và chờ đợi lâu.\n📌 **Kiến thức liên quan:** Từ thế hệ III trở đi, sự ra đời của bộ điều khiển thiết bị (device controller), kênh I/O, ngắt (interrupt) và DMA giúp giải phóng CPU và mở rộng đa dạng thiết bị ngoại vi.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0362",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Nguyên lí hai loại tham số gồm hai tham số nào?",
      "options": [
        {
          "key": "A",
          "text": "Tham số địa chỉ và tham số dữ liệu"
        },
        {
          "key": "B",
          "text": "Tham số dữ liệu và tham số khoá"
        },
        {
          "key": "C",
          "text": "Tham số vị trí và tham số khoá."
        },
        {
          "key": "D",
          "text": "Tham số địa chỉ và tham số vị trí."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Nguyên lí hai loại tham số trong thiết kế giao diện lệnh/lời gọi hệ thống gồm: Tham số vị trí (positional parameters — xác định ý nghĩa dựa vào thứ tự xuất hiện) và Tham số khóa (keyword parameters — xác định bằng tên khóa/cờ như `-o`, `--help`).\n📌 **Kiến thức liên quan:** Sự kết hợp hai loại tham số giúp câu lệnh vừa ngắn gọn cho các đối số bắt buộc, vừa linh hoạt cho các tùy chọn mở rộng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0363",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Theo nguyên lí bảng tham số điều khiển, bảng tham số cấu hình hệ thống được lưu trữ ở đâu?",
      "options": [
        {
          "key": "A",
          "text": "ROM"
        },
        {
          "key": "B",
          "text": "Đĩa cứng"
        },
        {
          "key": "C",
          "text": "CMOS"
        },
        {
          "key": "D",
          "text": "RAM"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo nguyên lý **bảng tham số điều khiển**, bảng tham số cấu hình phần cứng của hệ thống (loại ổ đĩa, thứ tự boot, ngày giờ, thiết lập ngoại vi...) được lưu trữ trong bộ nhớ **CMOS** (chọn C) để không bị mất khi tắt máy và vẫn có thể chỉnh sửa được.\n📌 **Kiến thức liên quan:** CMOS là bộ nhớ RAM tiêu thụ điện cực thấp được nuôi bằng pin trên bo mạch chủ; khi khởi động, BIOS đọc bảng tham số từ CMOS để thiết lập phần cứng.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0364",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Phát biểu sau là của nguyên lí nào: “Hệ thống tự tạo ra chương trình và thực hiện chương trình tạo ra”?",
      "options": [
        {
          "key": "A",
          "text": "Bảng tham số điều khiển"
        },
        {
          "key": "B",
          "text": "Macroprocessor"
        },
        {
          "key": "C",
          "text": "Phủ chức năng."
        },
        {
          "key": "D",
          "text": "Hai loại tham số."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Nguyên lí Macroprocessor cho phép hệ thống nhận đầu vào dạng mô tả/lệnh tổng quát rồi tự động sinh ra đoạn chương trình hoàn chỉnh (mã đích/tập lệnh) và tiến hành thực hiện chương trình vừa tạo ra đó.\n📌 **Kiến thức liên quan:** Kỹ thuật này giúp tự động hóa các tác vụ lặp lại, giảm công sức lập trình thủ công (tương tự cơ chế macro trong Assembly/C hoặc script sinh mã).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0365",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "“Đảm bảo thuận tiện cho người dùng” là vai trò của nguyên lí nào của HĐH:",
      "options": [
        {
          "key": "A",
          "text": "Nguyên lí phủ chức năng."
        },
        {
          "key": "B",
          "text": "Nguyên lí giá trị chuẩn"
        },
        {
          "key": "C",
          "text": "Nguyên lí macroprocessor"
        },
        {
          "key": "D",
          "text": "Nguyên lí bảng tham số điều khiển."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Vai trò chính của Nguyên lí phủ chức năng là đảm bảo sự thuận tiện cho người dùng, bằng cách cung cấp nhiều phương thức và công cụ khác nhau để thực hiện cùng một công việc tùy theo thói quen và trình độ của từng người.\n📌 **Kiến thức liên quan:** Phân biệt: Nguyên lí Giá trị chuẩn giúp người dùng không cần biết sâu về hệ thống, còn Nguyên lí Phủ chức năng tạo sự thuận tiện qua nhiều cách thao tác.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0366",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Với các đĩa từ, CD, bảng tham số được ghi ở đâu?",
      "options": [
        {
          "key": "A",
          "text": "Header"
        },
        {
          "key": "B",
          "text": "System area"
        },
        {
          "key": "C",
          "text": "Data area"
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Bảng tham số đĩa (như BIOS Parameter Block — BPB chứa số byte/sector, số sector/cluster, kích thước FAT...) được lưu trong Boot Sector nằm ở **vùng hệ thống (System area)** (B), tách biệt với vùng dữ liệu (Data area) của người dùng.\n📌 **Kiến thức liên quan:** Mọi phân vùng đĩa đều chia làm 2 phần lớn: **System area** (chứa thông tin quản lý/cấu trúc hệ thống file) và **Data area** (chứa dữ liệu tập tin người dùng).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0367",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Chương trình mồi là như nhau với mỗi hệ điều hành?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đề BKHN chọn Đúng (A) với hàm ý chương trình mồi phần cứng trong BIOS ROM (POST/IPL đọc MBR) là giống nhau bất kể cài HĐH nào. Lưu ý nếu xét Bootloader của từng HĐH (GRUB cho Linux, Windows Boot Manager, MS-DOS IO.SYS) thì mỗi HĐH có bootloader riêng (Sai).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0368",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "bios_mbr_boot"
    },
    {
      "question": "Kích thước của phần tử MCB trong chế độ Protected Mode là:",
      "options": [
        {
          "key": "A",
          "text": "16B"
        },
        {
          "key": "B",
          "text": "32B"
        },
        {
          "key": "C",
          "text": "8B"
        },
        {
          "key": "D",
          "text": "4B"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong chế độ bảo vệ (Protected Mode) của kiến trúc x86 (IBM PC), mỗi phần tử mô tả đoạn nhớ (Segment Descriptor trong GDT/LDT, được giáo trình BKHN gọi là phần tử MCB trong Protected Mode) có kích thước cố định là 8 byte (64 bit), lưu địa chỉ cơ sở (base), giới hạn (limit) và cờ quyền truy cập.\n📌 **Kiến thức liên quan:** Khác với Real Mode (MCB của MS-DOS là 16 byte), Protected Mode dùng descriptor 8 byte để hỗ trợ bảo vệ bộ nhớ và không gian địa chỉ 32-bit.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0369",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Có mấy lớp giải thuật chống bế tắc, là những giải thuật nào?",
      "options": [
        {
          "key": "A",
          "text": "2 (phòng ngừa, nhận biết và khắc phục)"
        },
        {
          "key": "B",
          "text": "3 (phòng ngừa, dự báo và tránh, nhận biết và khắc phục)"
        },
        {
          "key": "C",
          "text": "3 (phòng ngừa, điều hoà, nhận biết, khắc phục)"
        },
        {
          "key": "D",
          "text": "2 (điều hoà, nhận biết và khắc phục)"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Có 3 lớp giải thuật chống bế tắc chính: (1) Phòng ngừa (Prevention — phá vỡ 1 trong 4 điều kiện cần), (2) Dự báo và tránh (Avoidance — kiểm tra trạng thái an toàn như Banker), và (3) Nhận biết và khắc phục (Detection & Recovery — cho phép xảy ra rồi phát hiện và gỡ bỏ).\n📌 **Kiến thức liên quan:** Ngoài 3 lớp này, nhiều HĐH phổ thông (Linux, Windows) còn dùng chiến lược thứ 4 là 'Thuật toán Đà điểu' (Ostrich algorithm — bỏ qua deadlock nếu quá hiếm).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0370",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Trong thiết kế và xây dựng hệ thống, nguyên lí Tập trung là của hệ thống nào?",
      "options": [
        {
          "key": "A",
          "text": "Windows"
        },
        {
          "key": "B",
          "text": "UNIX"
        },
        {
          "key": "C",
          "text": "IBM OS"
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong thiết kế và xây dựng hệ điều hành (giáo trình BKHN), nguyên lí Tập trung (thiết kế quy chuẩn từ trên xuống bởi một tổ chức/nhóm chủ đạo) được áp dụng trong cả 3 hệ thống thương mại/chuẩn hóa lớn là Windows, UNIX và IBM OS.\n📌 **Kiến thức liên quan:** Nguyên lí Tập trung đối lập với nguyên lí Thử và sai (phát triển mở, cải tiến liên tục từ cộng đồng như Linux).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0371",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong thiết kế và xây dựng hệ thống, nguyên lí Thử và sai là của hệ thống nào?",
      "options": [
        {
          "key": "A",
          "text": "IBM OS"
        },
        {
          "key": "B",
          "text": "UNIX"
        },
        {
          "key": "C",
          "text": "Linux"
        },
        {
          "key": "D",
          "text": "Windows"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Linux là đại diện tiêu biểu cho nguyên lí Thử và sai (Trial and Error / mô hình Bazaar) trong thiết kế và xây dựng hệ thống: mã nguồn mở được phát triển theo hướng tiến hóa liên tục, cộng đồng cùng thử nghiệm, phát hiện lỗi và đóng góp bản vá nhanh chóng.\n📌 **Kiến thức liên quan:** Các hệ thống đóng/tổ chức chặt như Windows, IBM OS, UNIX truyền thống thiên về nguyên lí Tập trung.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0372",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong IBM PC có bao nhiêu loại sự kiện?",
      "options": [
        {
          "key": "A",
          "text": "7 loại"
        },
        {
          "key": "B",
          "text": "128 loại"
        },
        {
          "key": "C",
          "text": "256 loại"
        },
        {
          "key": "D",
          "text": "3 loại"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Kiến trúc IBM PC (họ x86) định nghĩa tổng cộng 256 loại sự kiện/ngắt (đánh số từ INT 00h đến INT FFh), bao gồm ngắt phần cứng (IRQ), ngoại lệ CPU (exception) và ngắt phần mềm (software interrupt như BIOS INT 10h, DOS INT 21h).\n📌 **Kiến thức liên quan:** 256 loại ngắt này tương ứng với 256 con trỏ (mỗi con trỏ 4 byte) trong bảng vector ngắt (IVT) kích thước 1KB.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0373",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Cơ chế “sự kiện và ngắt” được áp dụng cho các máy tính từ thế hệ thứ mấy?",
      "options": [
        {
          "key": "A",
          "text": "Thế hệ I"
        },
        {
          "key": "B",
          "text": "Thế hệ III"
        },
        {
          "key": "C",
          "text": "Thế hệ II"
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Cơ chế 'sự kiện và ngắt' (Interrupt) được áp dụng rộng rãi từ máy tính thế hệ III (gắn liền với mạch tích hợp IC, dòng IBM System/360 và HĐH đa chương/chia sẻ thời gian), cho phép CPU không phải chờ đợi thụ động khi thiết bị I/O hoạt động.\n📌 **Kiến thức liên quan:** Nhờ cơ chế ngắt kết hợp với DMA và Spooling ở thế hệ III, hiệu suất sử dụng CPU tăng vượt bậc trong hệ thống đa chương (Multiprogramming).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0374",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Với người lập trình, chương trình và thực hiện chương trình là ánh xạ từ tên sang giá trị ?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Phát biểu Đúng. Trong cách tiếp cận của giáo trình Nguyên lý HĐH (BKHN), với người lập trình, một chương trình là tập các tên gọi (biến, hàm, tệp) và quá trình thực hiện chương trình chính là ánh xạ từ không gian tên (name space) sang giá trị cụ thể tại thời điểm chạy.\n📌 **Kiến thức liên quan:** Quá trình ánh xạ địa chỉ (tên biến → địa chỉ logic → địa chỉ vật lý) do trình biên dịch, trình liên kết và MMU phối hợp thực hiện.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0375",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Bộ nhớ logic bị giới hạn về kích thước ?",
      "options": [
        {
          "key": "A",
          "text": "Sai"
        },
        {
          "key": "B",
          "text": "Đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đề BKHN chọn Sai (A) với ý bộ nhớ logic không bị giới hạn bởi dung lượng RAM vật lý thực tế (nhờ bộ nhớ ảo). Về mặt kiến trúc CPU, không gian địa chỉ logic vẫn có giới hạn tối đa theo số bit địa chỉ (ví dụ 2^32 = 4GB ở 32-bit).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0376",
      "chapter": 4,
      "topic": "Quản lý Bộ nhớ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Cho bảng thông tin của các tiến trình\nThứ tự      Thời điểm kích hoạt           Thời gian hoạt động (ms)\np1                   3                              37\np2                   10                             20\np3                   24                             14\nThời gian chờ đợi trung bình (ms) theo giải thuật Round Robin với thời gian lượng tử 20ms là:",
      "options": [
        {
          "key": "A",
          "text": "25"
        },
        {
          "key": "B",
          "text": "25.67"
        },
        {
          "key": "C",
          "text": "36.67"
        },
        {
          "key": "D",
          "text": "25.33"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Lưu ý tính chuẩn theo công thức Waiting = Turnaround − Burst: P1(3..23, 43..60) chờ 20 ms; P2(23..43) chờ 13 ms; P3(60..74) chờ 36 ms → TB = 23.0 ms. Theo đáp án gốc bộ đề BKHN chọn D (25.33 ms, do tính P2 từ t=3).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0377",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Đâu không phải là đặc điểm của thuật giải FCFS (First Come – First Serve)?",
      "options": [
        {
          "key": "A",
          "text": "Thời gian chờ trung bình nhỏ"
        },
        {
          "key": "B",
          "text": "Không cần input bổ sung"
        },
        {
          "key": "C",
          "text": "Đơn giản"
        },
        {
          "key": "D",
          "text": "Mọi tiến trình đều kết thúc được"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**FCFS (First-Come, First-Served)** có ưu điểm là đơn giản (C), không cần tham số đầu vào bổ sung (B) và không gây starvation nên mọi tiến trình đều kết thúc được (D). Tuy nhiên, FCFS **không có thời gian chờ trung bình nhỏ** (**A**) vì dễ gặp **hiệu ứng đoàn tàu (convoy effect)** khi tiến trình dài chạy trước làm nhiều tiến trình ngắn phải chờ lâu.\n📌 **Kiến thức liên quan:** Để tối ưu thời gian chờ trung bình, cần dùng SJF hoặc SRTF thay cho FCFS.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0378",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Đâu không phải là đặc điểm của thuật giải SJF (Shortest Job First)?",
      "options": [
        {
          "key": "A",
          "text": "Non-preemptive (độc quyền)"
        },
        {
          "key": "B",
          "text": "Dễ dàng dự báo thời điểm phục vụ tiến trình"
        },
        {
          "key": "C",
          "text": "Tiến trình dài có nguy cơ không kết thúc được."
        },
        {
          "key": "D",
          "text": "Thời gian chờ trung bình nhỏ."
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**SJF (Shortest Job First)** bản chuẩn là thuật toán non-preemptive (A), cho thời gian chờ trung bình nhỏ nhất (D), nhưng tiến trình dài có nguy cơ bị đói CPU / starvation (C). Điểm **không phải** đặc điểm của SJF là **dễ dàng dự báo thời điểm phục vụ** (**B**), bởi trên thực tế rất khó biết trước chính xác độ dài CPU burst tiếp theo của tiến trình.\n📌 **Kiến thức liên quan:** Trong thực tế, HĐH thường ước lượng CPU burst tiếp theo bằng trung bình hàm mũ (exponential averaging) dựa trên các burst trước đó.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0379",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Đâu là đặc điểm của thuật giải RR (Round Robin)?",
      "options": [
        {
          "key": "A",
          "text": "Mọi tiến trình đều kết thúc được."
        },
        {
          "key": "B",
          "text": "Không cần tham số lượng tử thời gian"
        },
        {
          "key": "C",
          "text": "Non-preemptive (độc quyền)"
        },
        {
          "key": "D",
          "text": "Thời gian chờ đợi trung bình lớn."
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Đặc điểm đúng của **Round Robin (RR)** là **mọi tiến trình đều kết thúc được** (**A** — công bằng, không bị starvation vì mỗi tiến trình đều luân phiên nhận CPU theo lượng tử thời gian `q`). Các ý còn lại sai vì RR bắt buộc cần tham số lượng tử thời gian `q` (B sai), thuộc loại preemptive/không độc quyền (C sai), và không mặc nhiên có thời gian chờ lớn (D sai).\n📌 **Kiến thức liên quan:** RR đặc biệt phù hợp cho hệ thống chia sẻ thời gian (time-sharing) cần thời gian phản hồi nhanh.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0380",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Đâu không phải là giải thuật điều độ cấp thấp?",
      "options": [
        {
          "key": "A",
          "text": "Khoá trong"
        },
        {
          "key": "B",
          "text": "Kiểm tra và xác lập"
        },
        {
          "key": "C",
          "text": "Semaphore"
        },
        {
          "key": "D",
          "text": "Dự báo và phòng ngừa."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Ba giải thuật điều độ cấp thấp gồm: **Khóa trong** (A), **Kiểm tra và xác lập / Test-and-Set** (B) và **Semaphore** (C). Còn **Dự báo và phòng ngừa** (**D**) thuộc nhóm chiến lược xử lý **bế tắc (Deadlock)** (như phòng ngừa deadlock và tránh deadlock bằng thuật toán Banker), không phải giải thuật điều độ cấp thấp.\n📌 **Kiến thức liên quan:** Phân biệt 2 mảng kiến thức: Đồng bộ tiến trình (Synchronization: Locks, TSL, Semaphore, Monitor) và Xử lý bế tắc (Deadlock: Prevention, Avoidance, Detection & Recovery).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0381",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Công cụ điều độ cấp cao nằm ngoài tiến trình được điều độ, do hệ thống đảm nhiệm ?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng**. Các công cụ điều độ cấp cao (như **Monitor** trong ngôn ngữ lập trình/trình biên dịch hoặc cơ chế đồng bộ do hệ thống quản lý) nằm ngoài mã xử lý khóa thủ công của tiến trình và được hệ thống/trình biên dịch đảm nhiệm tự động tính loại trừ tương hỗ.\n📌 **Kiến thức liên quan:** Điều này giúp giảm thiểu lỗi lập trình thường gặp ở công cụ cấp thấp (như quên gọi `signal()` hoặc gọi sai thứ tự `wait()` dẫn đến deadlock).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0382",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Công cụ điều độ cấp thấp được cài đặt ngay vào trong tiến trình được điều độ ?",
      "options": [
        {
          "key": "A",
          "text": "Sai"
        },
        {
          "key": "B",
          "text": "Đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Đúng**. Các công cụ điều độ cấp thấp (khóa trong, Test-and-Set, Semaphore) được lập trình viên cài đặt trực tiếp vào mã nguồn của các tiến trình cần đồng bộ (trước và sau vùng găng).\n📌 **Kiến thức liên quan:** Do cài trực tiếp trong từng tiến trình, nếu chỉ một tiến trình quên thực hiện giao thức khóa/mở khóa đúng quy định thì toàn bộ cơ chế đồng bộ sẽ bị phá vỡ.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0383",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Trong lớp giải thuật phòng ngừa, để chống tài nguyên găng ta có thể:",
      "options": [
        {
          "key": "A",
          "text": "Tổ chức hệ thống tài nguyên logic"
        },
        {
          "key": "B",
          "text": "Tổ chức 2 mức truy nhập"
        },
        {
          "key": "C",
          "text": "Tổ chức SPOOL"
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong lớp giải thuật phòng ngừa, để chống điều kiện có tài nguyên găng (Mutual Exclusion), HĐH có thể áp dụng cả 3 kỹ thuật: tổ chức hệ thống tài nguyên logic (ảo hóa), tổ chức 2 mức truy nhập (phân tách đọc/ghi), và tổ chức SPOOL (dùng bộ đệm đĩa trung gian như cho máy in để nhiều tiến trình cùng ghi đồng thời).\n📌 **Kiến thức liên quan:** Dù có các kỹ thuật này, trên thực tế Mutual Exclusion vẫn là điều kiện khó loại bỏ hoàn toàn nhất đối với nhiều tài nguyên đặc thù.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0384",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "“Mỗi tài nguyên găng được đặt tương ứng với 1 biến nguyên đặc biệt” là đặc điểm của giải thuật điều độ nào?",
      "options": [
        {
          "key": "A",
          "text": "Khoá trong"
        },
        {
          "key": "B",
          "text": "Semaphore"
        },
        {
          "key": "C",
          "text": "Kiểm tra và xác lập"
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Semaphore (do Dijkstra đề xuất) là giải thuật điều độ gắn mỗi tài nguyên găng với một biến nguyên đặc biệt (giá trị biểu thị số đơn vị tài nguyên còn rảnh) và chỉ cho phép thao tác qua hai phép toán nguyên tử P (down/wait) và V (up/signal).\n📌 **Kiến thức liên quan:** Semaphore nhị phân (0/1) tương đương Mutex lock dùng cho loại trừ tương hỗ; Semaphore đếm (counting semaphore) quản lý nhiều bản sao tài nguyên.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0385",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "deadlock_core"
    },
    {
      "question": "Giải thuật “Người chủ ngân hàng” thuộc lớp giải thuật chống bế tắc nào sau đây?",
      "options": [
        {
          "key": "A",
          "text": "Nhận biết và khắc phục"
        },
        {
          "key": "B",
          "text": "Phòng ngừa"
        },
        {
          "key": "C",
          "text": "Dự báo và tránh"
        },
        {
          "key": "D",
          "text": "Cả 3 đều sai."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Giải thuật 'Người chủ ngân hàng' (Banker's Algorithm do Dijkstra đề xuất) thuộc lớp Dự báo và tránh bế tắc (Deadlock Avoidance): trước khi cấp phát tài nguyên, hệ thống mô phỏng kiểm tra xem trạng thái mới có còn an toàn (safe state — tồn tại chuỗi thực thi hoàn tất mọi tiến trình) hay không.\n📌 **Kiến thức liên quan:** Nhược điểm của Banker là đòi hỏi tiến trình phải khai báo trước nhu cầu tài nguyên tối đa (Max), điều khó biết trước trong thực tế.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0386",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Trong máy IBM 360/370 có bao nhiêu loại sự kiện?",
      "options": [
        {
          "key": "A",
          "text": "128"
        },
        {
          "key": "B",
          "text": "7"
        },
        {
          "key": "C",
          "text": "64"
        },
        {
          "key": "D",
          "text": "256"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo giáo trình Nguyên lý HĐH (BKHN), dòng máy tính lớn IBM 360/370 phân chia và hỗ trợ 7 loại sự kiện/ngắt (như ngắt giám sát SVC, ngắt chương trình, ngắt vào/ra, ngắt ngoài, ngắt kiểm tra máy, ngắt khởi động lại...).\n📌 **Kiến thức liên quan:** So sánh dễ nhớ: IBM 360/370 có 7 loại sự kiện, còn IBM PC (x86) mở rộng thành bảng 256 vector ngắt.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0387",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Trong các đáp án dưới đây, đâu là cấu hình trong hệ thống nhiều processor?",
      "options": [
        {
          "key": "A",
          "text": "Cấu hình phân cấp"
        },
        {
          "key": "B",
          "text": "Liên kết linh hoạt"
        },
        {
          "key": "C",
          "text": "Đẳng cấu"
        },
        {
          "key": "D",
          "text": "Cả 3 đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cả 3 đều là các mô hình cấu hình trong hệ thống đa bộ xử lý (Multiprocessor): **Cấu hình phân cấp** (Master–Slave / Asymmetric), **Liên kết linh hoạt** (Loosely coupled), và **Đẳng cấu** (Symmetric Multiprocessing — SMP).\n📌 **Kiến thức liên quan:** Hệ thống đa nhân hiện đại phổ biến nhất là cấu hình **SMP (Đẳng cấu)**, trong đó mọi CPU đều bình đẳng, chia sẻ chung bộ nhớ chính và cùng chạy một bản sao HĐH.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0388",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Trong xử lý ngắt của IBM PC, ngắt thường trú chương trình là?",
      "options": [
        {
          "key": "A",
          "text": "INT 20"
        },
        {
          "key": "B",
          "text": "INT 11"
        },
        {
          "key": "C",
          "text": "INT 27"
        },
        {
          "key": "D",
          "text": "INT 13"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong hệ thống ngắt MS-DOS trên IBM PC, INT 27h là ngắt dùng để kết thúc chương trình nhưng vẫn giữ mã chương trình thường trú trong bộ nhớ (TSR — Terminate and Stay Resident). Còn INT 20h là kết thúc chương trình thông thường, INT 13h là dịch vụ đĩa của BIOS, INT 11h kiểm tra danh sách thiết bị.\n📌 **Kiến thức liên quan:** Các chương trình thường trú (TSR) như bộ gõ tiếng Việt đời cũ hoặc driver DOS dùng INT 27h để luôn sẵn sàng xử lý ngắt bàn phím.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0389",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Trong xử lý ngắt của IBM PC, ngắt kiểm tra chương trình là?",
      "options": [
        {
          "key": "A",
          "text": "INT 20"
        },
        {
          "key": "B",
          "text": "INT 13"
        },
        {
          "key": "C",
          "text": "INT 26"
        },
        {
          "key": "D",
          "text": "INT 11"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong bảng ngắt MS-DOS trên IBM PC, INT 20h là ngắt kết thúc chương trình (Terminate Program — một số bản đề gốc BKHN ghi nhầm chữ 'kết thúc' thành 'kiểm tra') nhằm giải phóng bộ nhớ và trả quyền điều khiển về cho HĐH. Còn INT 13h quản lý đĩa, INT 26h ghi trực tiếp sector đĩa, INT 11h kiểm tra thiết bị.\n📌 **Kiến thức liên quan:** Ghi nhớ cặp ngắt DOS hay thi: INT 20h (kết thúc chương trình) và INT 27h (thường trú chương trình).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0390",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Trong xử lý ngắt của IBM PC, kích thước một con trỏ ngắt là?",
      "options": [
        {
          "key": "A",
          "text": "4KB"
        },
        {
          "key": "B",
          "text": "16KB"
        },
        {
          "key": "C",
          "text": "4B"
        },
        {
          "key": "D",
          "text": "16B"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong chế độ thực (Real Mode) của IBM PC (x86 16-bit), mỗi con trỏ ngắt trong bảng vector ngắt (IVT) lưu địa chỉ dạng Segment:Offset gồm 2 byte đoạn (CS) và 2 byte độ lệch (IP), nên kích thước một con trỏ ngắt là 4 byte (4B).\n📌 **Kiến thức liên quan:** Với 256 ngắt và mỗi con trỏ 4 byte, tổng kích thước bảng vector ngắt là 256 × 4B = 1024B = 1KB (từ địa chỉ 00000h đến 003FFh).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0391",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Trong xử lý ngắt của IBM PC, kích thước một vector ngắt là?",
      "options": [
        {
          "key": "A",
          "text": "4KB"
        },
        {
          "key": "B",
          "text": "32B"
        },
        {
          "key": "C",
          "text": "1KB"
        },
        {
          "key": "D",
          "text": "16KB"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bảng vector ngắt (Interrupt Vector Table - IVT, thường được đề BKHN gọi tắt là 'vector ngắt') của IBM PC gồm 256 mục cho 256 loại ngắt, mỗi mục là một con trỏ địa chỉ 4 byte (Segment:Offset), nên tổng kích thước là 256 × 4B = 1024B = 1KB.\n📌 **Kiến thức liên quan:** Bảng này luôn nằm cố định tại 1KB đầu tiên của bộ nhớ RAM (địa chỉ vật lý 0x00000–0x003FF).",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0392",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "“Khi chuyển lớp, cần phải giải phóng tài nguyên lớp cũ” là cách gọi của nguyên tắc nào trong lớp giải thuật\nphòng ngừa?",
      "options": [
        {
          "key": "A",
          "text": "Nguyên tắc phân phối"
        },
        {
          "key": "B",
          "text": "Nguyên tắc xử lý"
        },
        {
          "key": "C",
          "text": "Nguyên tắc điều độ"
        },
        {
          "key": "D",
          "text": "Nguyên tắc phòng ngừa"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong lớp giải thuật phòng ngừa (phá vỡ điều kiện chờ đợi vòng tròn bằng cách phân lớp/đánh số thứ tự tài nguyên theo phương pháp Havender), quy tắc 'khi chuyển sang xin tài nguyên ở lớp khác thì cần giải phóng tài nguyên lớp cũ' được gọi là Nguyên tắc phân phối.\n📌 **Kiến thức liên quan:** Việc áp đặt thứ tự cấp phát tài nguyên toàn cục đảm bảo đồ thị cấp phát không thể hình thành chu trình khép kín.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0393",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Công cụ để chống xếp hàng chờ đợi trong lớp giải thuật phòng ngừa là?",
      "options": [
        {
          "key": "A",
          "text": "Điểm gác (control points)"
        },
        {
          "key": "B",
          "text": "Điểm tựa (adjacency points)"
        },
        {
          "key": "C",
          "text": "Điểm ngắt (break points)"
        },
        {
          "key": "D",
          "text": "Cả a và c đều đúng."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Theo giáo trình Nguyên lý HĐH (BKHN), để chống xếp hàng chờ đợi trong lớp giải thuật phòng ngừa bế tắc, hệ thống sử dụng cả hai công cụ là Điểm gác (control points — kiểm soát luồng yêu cầu tài nguyên) và Điểm ngắt (break points — cho phép tạm dừng/giải phóng tài nguyên khi có nguy cơ tắc nghẽn).\n📌 **Kiến thức liên quan:** Kết hợp kiểm soát phân phối và cơ chế điểm gác/điểm ngắt giúp phá vỡ điều kiện Hold-and-Wait và Circular Wait.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0394",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Trong phương pháp kiểm tra và xác lập, IBM PC sử dụng nhóm lệnh BTS (Binary Test and Set) đúng hay sai?",
      "options": [
        {
          "key": "A",
          "text": "Sai"
        },
        {
          "key": "B",
          "text": "Đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Phát biểu Đúng. Trong phương pháp kiểm tra và xác lập (Test-and-Set) để đồng bộ hóa tiến trình ở mức phần cứng, kiến trúc x86/IBM PC cung cấp lệnh nguyên tử BTS (Bit Test and Set — giáo trình BKHN gọi là Binary Test and Set) để vừa kiểm tra vừa đặt bit khóa trong một thao tác không thể bị ngắt.\n📌 **Kiến thức liên quan:** Các lệnh phần cứng nguyên tử như TSL, XCHG, BTS là nền tảng để xây dựng khóa xoay (spinlock) và mutex.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0395",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_hw_interrupts"
    },
    {
      "question": "Quản lý tài nguyên cho tiến trình con bao gồm Hệ thống quản lý tài nguyên tập trung và Hệ thống quản lý tài\nnguyên phân tán?",
      "options": [
        {
          "key": "A",
          "text": "Đúng"
        },
        {
          "key": "B",
          "text": "Sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Đúng**. Việc quản lý và phân bổ tài nguyên cho các tiến trình con có thể được tổ chức theo hai mô hình chính: **Hệ thống quản lý tài nguyên tập trung** (HĐH quản lý toàn bộ tài nguyên chung) và **Hệ thống quản lý tài nguyên phân tán** (tiến trình cha chia sẻ/cấp phát lại một phần tài nguyên của mình cho tiến trình con).\n📌 **Kiến thức liên quan:** Trong thực tế, tiến trình con có thể chia sẻ toàn bộ, chia sẻ một phần, hoặc không chia sẻ tài nguyên với tiến trình cha tùy theo thiết kế HĐH.",
      "examSets": [],
      "sources": [
        "tonghop_BKHN.pdf"
      ],
      "id": "Q0396",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fork_exit_zombie"
    },
    {
      "question": "Hệ điều hành là chương trình hoạt động giữa người sử dụng với :",
      "options": [
        {
          "key": "A",
          "text": "Phần mềm của máy tính"
        },
        {
          "key": "B",
          "text": "Phần cứng của máy tính"
        },
        {
          "key": "C",
          "text": "Các chương trình ứng dụng"
        },
        {
          "key": "D",
          "text": "CPU và bộ nhớ"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Hệ điều hành đóng vai trò là lớp phần mềm trung gian nằm giữa người sử dụng (cùng các chương trình ứng dụng) và phần cứng của máy tính, giúp quản lý tài nguyên phần cứng và cung cấp giao diện thuận tiện cho người dùng.\n📌 **Kiến thức liên quan:** Trong mô hình phân tầng máy tính: Phần cứng → Hệ điều hành → Chương trình ứng dụng → Người sử dụng.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0397",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Trong việc phân loại mô hình hệ điều hành, loại có nhiều bộ xử lí cùng chia sẻ hệ thống đường truyền, dữ liệu, đồng hồ, bộ nhớ, các thiết bị ngoại vi thuộc dạng :",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống xử lí đa chương"
        },
        {
          "key": "B",
          "text": "Hệ thống xử lí đa nhiệm"
        },
        {
          "key": "C",
          "text": "Hệ thống xử lí song song"
        },
        {
          "key": "D",
          "text": "Hệ thống xử lí phân tán"
        },
        {
          "key": "E",
          "text": "Hệ thống xử lí thời gian thực"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Hệ thống xử lý song song (Multiprocessor/Tightly-coupled) có nhiều CPU dùng chung bus, đồng hồ, bộ nhớ và thiết bị ngoại vi. (Đáp án E 'Thời gian thực' trong tài liệu gốc bị nhầm).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0398",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 1: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "os_intro_arch"
    },
    {
      "question": "Máy tính có thể lưu trữ thông tin trong nhiều dạng thiết bị vật lí khác nhau như băng từ, đĩa từ,.. Để thống nhất cách truy xuất hệ thống lưu trữ trong máy tính, hệ điều hành định nghĩa một đơn vị lưu trữ là :",
      "options": [
        {
          "key": "A",
          "text": "Thư mục"
        },
        {
          "key": "B",
          "text": "Partition"
        },
        {
          "key": "C",
          "text": "FAT"
        },
        {
          "key": "D",
          "text": "Tập tin"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Để che giấu sự khác biệt vật lý giữa các thiết bị lưu trữ (đĩa từ, SSD, băng từ, CD...) và cung cấp một giao diện truy xuất đồng nhất, hệ điều hành định nghĩa đơn vị lưu trữ logic gọi là **Tập tin (File)** (D).\n📌 **Kiến thức liên quan:** Tập tin là một tập hợp thông tin có liên quan được đặt tên và lưu trữ bền vững trên bộ nhớ ngoài; hệ điều hành ánh xạ tập tin logic xuống các khối vật lý của từng loại thiết bị.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0399",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Ở hệ điều hành có cấu trúc phân lớp, tập hợp các lời gọi hệ thống được tạo ra bởi:",
      "options": [
        {
          "key": "A",
          "text": "Lớp phần cứng"
        },
        {
          "key": "B",
          "text": "Lớp giao tiếp với người sử dụng"
        },
        {
          "key": "C",
          "text": "Lớp ứng dụng"
        },
        {
          "key": "D",
          "text": "Lớp kế lớp phần cứng - hạt nhân"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong hệ điều hành có cấu trúc phân lớp (Layered Architecture), lớp hạt nhân (kernel) nằm ngay sát trên lớp phần cứng đảm nhiệm tương tác trực tiếp với thiết bị và cung cấp tập hợp các lời gọi hệ thống (system calls) cho các lớp phía trên sử dụng.\n📌 **Kiến thức liên quan:** Ưu điểm của cấu trúc phân lớp (như hệ thống THE của Dijkstra) là dễ kiểm chứng và gỡ lỗi, nhưng nhược điểm là hiệu năng giảm khi yêu cầu phải đi qua nhiều lớp.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0400",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "syscall_trap_shell"
    },
    {
      "question": "Lời gọi hệ thống là lệnh do hệ điều hành cung cấp dùng để giao tiếp giữa hệ điều hành và:",
      "options": [
        {
          "key": "A",
          "text": "Tiến trình"
        },
        {
          "key": "B",
          "text": "Chương trình ứng dụng"
        },
        {
          "key": "C",
          "text": "Phần cứng máy tính"
        },
        {
          "key": "D",
          "text": "Người sử dụng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Lời gọi hệ thống (System call)** là giao diện do HĐH cung cấp để một **tiến trình** (đang chạy ở User mode) giao tiếp và yêu cầu dịch vụ từ nhân HĐH (ở Kernel mode) như đọc/ghi file, tạo tiến trình, cấp phát bộ nhớ.\n📌 **Kiến thức liên quan:** Khi tiến trình gọi system call, CPU thực thi lệnh `trap` (software interrupt) để chuyển sang chế độ đặc quyền một cách an toàn.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0401",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "Trong các cấu trúc của hệ điều hành sau đây cấu trúc nào tương thích dễ dàng với mô hình hệ thống phân tán",
      "options": [
        {
          "key": "A",
          "text": "Cấu trúc đơn giản"
        },
        {
          "key": "B",
          "text": "Cấu trúc theo lớp"
        },
        {
          "key": "C",
          "text": "Cấu trúc máy ảo"
        },
        {
          "key": "D",
          "text": "Cấu trúc Client-Server"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cấu trúc Client-Server (gắn với vi nhân Microkernel) tương thích dễ dàng nhất với hệ thống phân tán vì client và server giao tiếp bằng truyền thông điệp (message passing) độc lập với vị trí vật lý — có thể chạy trên cùng một máy hoặc trên các máy khác nhau qua mạng.\n📌 **Kiến thức liên quan:** So với kiến trúc nguyên khối (Monolithic) hay phân lớp (Layered), Client-Server tăng độ tin cậy và khả năng mở rộng mạng nhưng có chi phí truyền thông điệp cao hơn.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0402",
      "chapter": 1,
      "topic": "Tổng quan HĐH, System Call & Phần cứng",
      "multi": false,
      "hint": "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
      "extId": "os_intro_arch"
    },
    {
      "question": "Câu nào sau đây là không chính xác :",
      "options": [
        {
          "key": "A",
          "text": "Tiến trình là một chương trình đang ở trong bộ nhớ"
        },
        {
          "key": "B",
          "text": "Tiến trình là một chương trình đang xử lí, sở hữu một không gian địa chỉ, một\ncon trỏ\nlệnh, một tập các thanh ghi và stack"
        },
        {
          "key": "C",
          "text": "Tiến trình tự quyết định thời điểm cần dừng hoạt động đang xử lí để phục vụ tiến\ntrình\nkhác."
        },
        {
          "key": "D",
          "text": "Các tiến trình có thể liên lạc với nhau không thông qua hệ điều hành."
        },
        {
          "key": "E",
          "text": "Câu c,d là đúng"
        },
        {
          "key": "F",
          "text": "Câu a,b là đúng"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Đề hỏi câu **không chính xác**:\n- **A và B đúng**: Tiến trình là chương trình đang nạp trong bộ nhớ và đang xử lý, sở hữu không gian địa chỉ, PC, tập thanh ghi và stack.\n- **C sai**: Tiến trình không tự quyết định thời điểm dừng để nhường CPU trong hệ điều hành đa nhiệm preemptive — việc đó do **bộ lập lịch (Scheduler)** của HĐH quyết định.\n- **D sai**: Các tiến trình có không gian địa chỉ cô lập nên việc liên lạc (IPC: pipe, message passing, shared memory, socket) đều phải thiết lập **thông qua HĐH**.\n→ Vì cả C và D đều không chính xác nên chọn **E (Câu c, d là đúng)**.\n📌 **Kiến thức liên quan:** Cô lập không gian địa chỉ là nguyên tắc bảo vệ cốt lõi giữa các tiến trình; mọi cơ chế IPC đều cần nhân HĐH hỗ trợ khởi tạo.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0403",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Phân biệt vùng nhớ tiến trình: Text segment chứa mã lệnh thực thi (read-only, kích thước cố định); Data segment chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể tăng/swap).",
      "extId": "process_pcb_state"
    },
    {
      "question": "”Tiến trình yêu cầu một tài nguyên nhưng chưa được đáp ứng vì tài nguyên chưa sẵn sàng, hoặc tiến trình phải chờ một sự kiện hay thao tác nhập xuất ” thuộc dạng chuyển trạng thái nào sau đây:",
      "options": [
        {
          "key": "A",
          "text": "Running -> Ready"
        },
        {
          "key": "B",
          "text": "Ready -> Running"
        },
        {
          "key": "C",
          "text": "Running -> Blocked"
        },
        {
          "key": "D",
          "text": "Blocked -> Ready"
        },
        {
          "key": "E",
          "text": "Running -> End"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi tiến trình đang thực thi (**Running**) yêu cầu tài nguyên chưa sẵn sàng hoặc chờ thao tác I/O / sự kiện hoàn tất, nó không thể tiếp tục dùng CPU nên chuyển sang trạng thái bị chặn (**Blocked**) → chuyển trạng thái **`Running -> Blocked`**.\n📌 **Kiến thức liên quan:** Khi thao tác I/O hoặc sự kiện hoàn tất, HĐH chuyển tiến trình theo hướng `Blocked -> Ready` (không chuyển thẳng sang `Running`).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0404",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Khi một tiến trình người dùng gọi đến một lời gọi hệ thống, tiến trình của hệ điều hành xử lí lời gọi này hoạt động theo chế độ:",
      "options": [
        {
          "key": "A",
          "text": "Không đặc quyền"
        },
        {
          "key": "B",
          "text": "Đặc quyền"
        },
        {
          "key": "C",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi tiến trình người dùng (chạy ở chế độ không đặc quyền / User mode) gọi một lời gọi hệ thống (system call), CPU thực hiện lệnh `trap` để chuyển sang **chế độ Đặc quyền (Kernel mode)** cho nhân HĐH xử lý yêu cầu một cách an toàn, rồi trả về User mode khi xong.\n📌 **Kiến thức liên quan:** Nhờ cơ chế chuyển đổi chế độ này, chương trình người dùng có thể dùng dịch vụ phần cứng gián tiếp mà không được phép tự truy cập trực tiếp phần cứng.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0405",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
      "extId": "process_pcb_state"
    },
    {
      "question": "Giả tiến trình A sinh ra tiểu trình B, C, câu nào sau đây là không chính xác :",
      "options": [
        {
          "key": "A",
          "text": "Tiểu trình B và C không sử dụng chung con trỏ lệnh"
        },
        {
          "key": "B",
          "text": "Tiểu trình B và C không sử dụng chung tập thanh ghi"
        },
        {
          "key": "C",
          "text": "Tiểu trình B và C không sử dụng chung stack"
        },
        {
          "key": "D",
          "text": "Tiểu trình B và C không sử dụng chung không gian địa chỉ."
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Đề hỏi phát biểu **không chính xác**: Hai tiểu trình (thread) B và C cùng thuộc tiến trình A có **con trỏ lệnh riêng** (A đúng), **tập thanh ghi riêng** (B đúng), **stack riêng** (C đúng), nhưng chúng **dùng chung không gian địa chỉ** của tiến trình A. Do đó **D** (\"không sử dụng chung không gian địa chỉ\") là **sai**.\n📌 **Kiến thức liên quan:** Đây là điểm khác biệt căn bản giữa tạo luồng (thread) và tạo tiến trình mới (process).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0406",
      "chapter": 2,
      "topic": "Luồng (Threads) & Đa luồng",
      "multi": false,
      "hint": "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
      "extId": "threads_models"
    },
    {
      "question": "PCB (tài liệu gốc in nhầm DCB) là một vùng nhớ lưu trữ các thông tin mô tả về tiến trình, nó có nhiều thành phần. Thông tin về danh sách các tài nguyên hệ thống mà tiến trình đang sử dụng thuộc loại thành phần nào sau đây :",
      "options": [
        {
          "key": "A",
          "text": "Định danh của tiến trình"
        },
        {
          "key": "B",
          "text": "Trạng thái của tiến trình"
        },
        {
          "key": "C",
          "text": "Thông tin giao tiếp"
        },
        {
          "key": "D",
          "text": "Ngữ cảnh của tiến trình"
        },
        {
          "key": "E",
          "text": "Thông tin thống kê"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Trong cấu trúc PCB, danh sách các tài nguyên hệ thống mà tiến trình đang nắm giữ (bộ nhớ, tệp đang mở, thiết bị I/O...) thuộc thành phần **Ngữ cảnh của tiến trình (Process Context)** (cùng với trạng thái thanh ghi, thông tin quản lý bộ nhớ).\n📌 **Kiến thức liên quan:** Các nhóm thông tin chính trong PCB gồm: Định danh (PID), Trạng thái tiến trình, Ngữ cảnh thực thi & tài nguyên, Thông tin lập lịch, Thông tin giao tiếp và Thống kê.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0407",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "PCB là cấu trúc dữ liệu quản lý tiến trình (PID, trạng thái, thanh ghi, con trỏ file, lập lịch...), không chứa mã khởi động (Bootstrap) hay dữ liệu bên ngoài tiến trình.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Khi một tiến trình kết thúc xử lí, hệ điều hành huỷ bỏ nó bằng một số hoạt động, hoạt động nào sau là không cần thiết :",
      "options": [
        {
          "key": "A",
          "text": "Huỷ bỏ định danh của tiến trình."
        },
        {
          "key": "B",
          "text": "Thu hồi các tài nguyên cấp phát cho tiến trình"
        },
        {
          "key": "C",
          "text": "Huỷ tiến trình ra khỏi tất cả các danh sách quản lí của hệ thống"
        },
        {
          "key": "D",
          "text": "Huỷ bỏ PCB của tiến trình"
        },
        {
          "key": "E",
          "text": "câu b,c là đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo ngân hàng câu hỏi gốc chọn A: tài nguyên và mục trong danh sách điều phối phải thu hồi ngay, còn PCB bị hủy (kéo theo giải phóng PID) sau khi tiến trình cha nhận trạng thái kết thúc qua `wait()` (nếu chưa gọi `wait()`, tiến trình thành zombie giữ lại PID/exit code).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0408",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "PCB là cấu trúc dữ liệu quản lý tiến trình (PID, trạng thái, thanh ghi, con trỏ file, lập lịch...), không chứa mã khởi động (Bootstrap) hay dữ liệu bên ngoài tiến trình.",
      "extId": "fork_exit_zombie"
    },
    {
      "question": "Hệ điều hành sử dụng các thành phần nào sau đây của nó để chuyển đổi ngữ cảnh và trao CPU cho một tiến trình khác (đối với tiến trình đang thực thi)",
      "options": [
        {
          "key": "A",
          "text": "Bộ điều phối"
        },
        {
          "key": "B",
          "text": "Bộ phân phối"
        },
        {
          "key": "C",
          "text": "Khối quản lí tiến trình"
        },
        {
          "key": "D",
          "text": "Khối quản lí tài nguyên"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Bộ phân phối (Dispatcher)** là thành phần trực tiếp thực hiện **chuyển đổi ngữ cảnh (context switch)**, chuyển từ Kernel mode sang User mode và nhảy tới đúng địa chỉ lệnh để trao CPU cho tiến trình mới. (Phân biệt với **Bộ điều phối / Scheduler**, vốn chỉ làm nhiệm vụ *chọn* tiến trình tiếp theo từ hàng đợi Ready).\n📌 **Kiến thức liên quan:** Thời gian để Dispatcher dừng một tiến trình và khởi chạy tiến trình khác gọi là **Dispatch latency**.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0409",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Để các tiến trình chia sẻ CPU một cách công bằng, không có tiến trình nào phải chờ đợi vô hạn để được cấp CPU, hệ điều hành dùng thành phần nào để giải quyết vấn đề này:",
      "options": [
        {
          "key": "A",
          "text": "Bộ điều phối"
        },
        {
          "key": "B",
          "text": "Khối quản lí tiến trình"
        },
        {
          "key": "C",
          "text": "Khối quản lí tài nguyên"
        },
        {
          "key": "D",
          "text": "Bộ phân phối"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Bộ điều phối (Scheduler)** là thành phần quyết định tiến trình nào trong hàng đợi Ready sẽ được cấp CPU tiếp theo theo chính sách lập lịch nhằm đảm bảo tính công bằng, tránh để tiến trình chờ đợi vô hạn (starvation) và tối ưu hiệu suất hệ thống.\n📌 **Kiến thức liên quan:** Trong HĐH có 3 cấp điều phối: Long-term (Job scheduler), Medium-term (Swapper) và Short-term (CPU scheduler).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0410",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Giải thuật điều phối đơn giản và dễ cài đặt nhưng không thích hợp với các hệ thống nhiều người dùng thuộc loại :",
      "options": [
        {
          "key": "A",
          "text": "Điều phối độc quyền"
        },
        {
          "key": "B",
          "text": "Điều phối không độc quyền"
        },
        {
          "key": "C",
          "text": "Không câu nào đúng"
        },
        {
          "key": "D",
          "text": "Cả hai câu đều đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Điều phối độc quyền (Non-preemptive scheduling)** (như FCFS, SJF) đơn giản, ít chi phí chuyển ngữ cảnh và dễ cài đặt, nhưng **không thích hợp với hệ thống nhiều người dùng / tương tác** vì một tiến trình chạy lâu có thể chiếm giữ CPU liên tục làm các người dùng khác phải chờ quá lâu.\n📌 **Kiến thức liên quan:** Hệ thống nhiều người dùng / chia sẻ thời gian bắt buộc phải dùng **điều phối không độc quyền (Preemptive)** như Round Robin hoặc Multilevel Feedback Queue.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0411",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Nguyên lí phân phối độc quyền thường thích hợp với các hệ xử lí :",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống xử lí theo thời gian thực"
        },
        {
          "key": "B",
          "text": "Hệ thống đa chương"
        },
        {
          "key": "C",
          "text": "Hệ thống chia sẻ tương tác"
        },
        {
          "key": "D",
          "text": "Hệ thống xử lí theo lô"
        },
        {
          "key": "E",
          "text": "không câu nào đúng"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Nguyên lý phân phối **độc quyền (Non-preemptive)** cho phép tiến trình giữ CPU đến khi xong hoặc tự nhường (chờ I/O), giảm tối đa chi phí context switch nên phù hợp nhất với **hệ thống xử lý theo lô (Batch systems)** — nơi ưu tiên thông lượng (throughput) hơn thời gian phản hồi tức thời.\n📌 **Kiến thức liên quan:** Ngược lại, hệ thống tương tác (Interactive) và thời gian thực (Real-time) yêu cầu lập lịch không độc quyền (Preemptive).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0412",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "cpu_scheduling"
    },
    {
      "question": "Tiến trình đang thực thi sẽ chuyển về loại danh sách nào khi xảy ra sự kiện đợi một thao tác nhập/xuất hoàn tất, yêu cầu tài nguyên dữ liệu chưa được thỏa mãn, yêu cầu tạm dừng:",
      "options": [
        {
          "key": "A",
          "text": "Danh sách sẵn sàng (Ready list)"
        },
        {
          "key": "B",
          "text": "Danh sách tác vụ (Job list)"
        },
        {
          "key": "C",
          "text": "Danh sách chờ đợi (Waiting list)"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi tiến trình đang chạy (Running) phải đợi thao tác I/O hoàn tất, chờ tài nguyên chưa sẵn sàng hoặc tạm dừng chờ sự kiện, nó chuyển sang trạng thái **Waiting/Blocked** và được đưa vào **Danh sách chờ đợi (Waiting list)** (chọn C). Khi sự kiện/I/O hoàn tất, HĐH mới chuyển nó về Ready list.\n📌 **Kiến thức liên quan:** Vòng đời tiến trình 3 trạng thái chính: `Running → Blocked/Waiting` (khi chờ I/O), `Blocked/Waiting → Ready` (khi nhận ngắt hoàn tất I/O), `Ready → Running` (khi bộ lập lịch chọn).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0413",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trong toàn bộ hệ thống hệ điều hành sử dụng bao nhiêu danh sách sẵn sàng:",
      "options": [
        {
          "key": "A",
          "text": "2 danh sách"
        },
        {
          "key": "B",
          "text": "1 danh sách"
        },
        {
          "key": "C",
          "text": "Một danh sách cho mỗi tiến trình"
        },
        {
          "key": "D",
          "text": "Một danh sách cho một cho mỗi tài nguyên (thiết bị ngoại vi)"
        },
        {
          "key": "E",
          "text": "Câu c,d là đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong mô hình HĐH chuẩn (đơn CPU), toàn hệ thống chỉ duy trì **1 danh sách sẵn sàng (Ready queue)** chứa các tiến trình đã đủ tài nguyên và chỉ còn chờ CPU; trong khi đó mỗi thiết bị ngoại vi/tài nguyên sẽ có một hàng đợi chờ (device/waiting queue) riêng.\n📌 **Kiến thức liên quan:** Trên hệ thống có lập lịch đa mức ưu tiên (Multilevel Queue), Ready queue có thể được tổ chức logic thành nhiều hàng đợi con theo mức ưu tiên nhưng vẫn thuộc chung hệ thống hàng đợi Ready của CPU.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0414",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Chức năng điều phối tác vụ của hệ điều hành được kích hoạt khi :",
      "options": [
        {
          "key": "A",
          "text": "Hệ thống tạo lập một tiến trình"
        },
        {
          "key": "B",
          "text": "Tiến trình kết thúc xử lí"
        },
        {
          "key": "C",
          "text": "Xảy ra ngắt"
        },
        {
          "key": "D",
          "text": "Câu a,b đúng"
        },
        {
          "key": "E",
          "text": "Câu b,c đúng"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "'Điều phối tác vụ' (Job Scheduling / Long-term scheduler) quyết định nạp thêm tiến trình vào bộ nhớ/hàng đợi sẵn sàng, nên được kích hoạt khi hệ thống tạo tiến trình mới hoặc khi một tiến trình kết thúc (khác với Short-term CPU scheduler chạy khi có ngắt/chờ I/O).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0415",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Khi một tiến trình được tạo ra mà bộ nhớ chưa đủ chỗ nó sẽ được chèn vào danh sách :",
      "options": [
        {
          "key": "A",
          "text": "Danh sách tác vụ(Job list)"
        },
        {
          "key": "B",
          "text": "Danh sách sẵn sàng(Ready list)"
        },
        {
          "key": "C",
          "text": "Danh sách chờ (waiting list)"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi tiến trình mới được tạo nhưng bộ nhớ chính chưa đủ chỗ để nạp, nó sẽ được đặt vào **Danh sách tác vụ (Job list / Job queue)** nằm trên bộ nhớ phụ (đĩa) chờ bộ điều phối dài hạn (Long-term scheduler) nạp vào RAM rồi mới đưa sang Ready list.\n📌 **Kiến thức liên quan:** Ba hàng đợi chính trong quản lý tiến trình gồm: Job queue (mọi tiến trình trong hệ thống), Ready queue (tiến trình trong RAM chờ CPU) và Device/Waiting queue (tiến trình chờ I/O).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0416",
      "chapter": 2,
      "topic": "Lập lịch CPU (Scheduling)",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Phương pháp nhanh nhất để trao đổi thông tin giữa các tiến trình",
      "options": [
        {
          "key": "A",
          "text": "Đường ống"
        },
        {
          "key": "B",
          "text": "Vùng nhớ chia sẻ"
        },
        {
          "key": "C",
          "text": "Trao đổi thông điệp"
        },
        {
          "key": "D",
          "text": "Socket"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Vùng nhớ chia sẻ (Shared Memory)** là phương pháp IPC **nhanh nhất** vì sau khi HĐH ánh xạ cùng một vùng RAM vật lý vào không gian địa chỉ của các tiến trình, việc đọc/ghi dữ liệu diễn ra trực tiếp với tốc độ bộ nhớ mà không cần sao chép dữ liệu qua nhân HĐH ở mỗi lần trao đổi.\n📌 **Kiến thức liên quan:** Tuy nhanh nhất nhưng Shared Memory đòi hỏi lập trình viên phải tự đồng bộ truy cập (bằng Semaphore/Mutex), khác với Pipe hay Message Passing vốn được nhân HĐH đồng bộ sẵn.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0417",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Kĩ thuật nào sau đây không thể áp dụng hiệu quả trong hệ thống phân tán",
      "options": [
        {
          "key": "A",
          "text": "Đường ống (Pipe)"
        },
        {
          "key": "B",
          "text": "Vùng nhớ chia sẻ"
        },
        {
          "key": "C",
          "text": "Trao đổi thông điệp"
        },
        {
          "key": "D",
          "text": "Socket"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Đường ống (Pipe) và Vùng nhớ chia sẻ (Shared memory) đòi hỏi bộ nhớ/nhân dùng chung trên cùng máy nên không áp dụng hiệu quả cho hệ phân tán; Message passing và Socket mới dùng cho hệ phân tán.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0418",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Kĩ thuật nào sau đây là liên lạc trực tiếp giữa hai tiến trình",
      "options": [
        {
          "key": "A",
          "text": "Đường ống (Pipe)"
        },
        {
          "key": "B",
          "text": "Vùng nhớ chia sẻ"
        },
        {
          "key": "C",
          "text": "Trao đổi thông điệp"
        },
        {
          "key": "D",
          "text": "Socket"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Theo giáo trình nguồn ngân hàng 414 câu, Đường ống vô danh (Anonymous Pipe) nối trực tiếp luồng dữ liệu giữa hai tiến trình quan hệ cha-con (chọn A). Lưu ý theo thuật ngữ chặt chẽ của Silberschatz (Chương 3): Direct communication thuộc mô hình Message Passing (`send(P, msg)`/`receive(Q, msg)`), còn Pipe là kênh đệm FIFO qua nhân HĐH.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0419",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 2: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "semaphore_ipc"
    },
    {
      "question": "Khi giải quyết bài toán miền găng, điều kiện nào sau đây là không cần thiết:",
      "options": [
        {
          "key": "A",
          "text": "Không có hai tiến trình nào ở trong miền găng cùng một lúc"
        },
        {
          "key": "B",
          "text": "Phải giả thiết tốc độ các tiến trình, cũng như về số lượng bộ xử lí"
        },
        {
          "key": "C",
          "text": "Một tiến trình bên ngoài miền găng không được ngăn cản các tiến trình khác\nvào miền găng"
        },
        {
          "key": "D",
          "text": "Không có tiến trình nào phải chờ vô hạn để được vào miền găng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch.2), một giải pháp tốt cho bài toán miền găng phải thỏa mãn 4 điều kiện:\n1. Không có hai tiến trình cùng ở trong miền găng cùng lúc (A).\n2. **Không được đặt giả thiết nào về tốc độ hay số lượng CPU** (nên **B** nói ngược lại \"Phải giả thiết...\" là **sai / không cần thiết**).\n3. Tiến trình bên ngoài miền găng không được ngăn cản tiến trình khác vào miền găng (C).\n4. Không có tiến trình nào phải chờ vô hạn để vào miền găng (D).\n📌 **Kiến thức liên quan:** Bất kỳ giải pháp nào phụ thuộc vào tốc độ CPU sẽ thất bại khi chạy trên phần cứng nhanh hơn hoặc hệ đa nhân.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0420",
      "chapter": 2,
      "topic": "Tiến trình, PCB & Trạng thái",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Trong các giải pháp đồng bộ tiến trình sau, giải pháp nào vi phạm điều kiện “Không có hai tiến trình cùng ở trong miền găng cùng lúc”.",
      "options": [
        {
          "key": "A",
          "text": "Sử dụng biến cờ hiệu"
        },
        {
          "key": "B",
          "text": "Sử dụng luân phiên"
        },
        {
          "key": "C",
          "text": "Giải pháp Peterson"
        },
        {
          "key": "D",
          "text": "Câu b,c là đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Giải pháp **sử dụng biến cờ hiệu (Lock variable)** đơn giản (`while (lock != 0); lock = 1;`) **vi phạm điều kiện loại trừ tương hỗ**: tiến trình P0 có thể kiểm tra thấy `lock == 0`, nhưng trước khi kịp gán `lock = 1` thì bị chuyển ngữ cảnh sang P1; P1 cũng thấy `lock == 0`, gán `lock = 1` và vào CS, sau đó P0 chạy lại cũng gán `lock = 1` và cùng vào CS. Ngược lại, **luân phiên** (strict alternation) và **Peterson** đều đảm bảo loại trừ tương hỗ.\n📌 **Kiến thức liên quan:** Luân phiên đảm bảo Mutual Exclusion nhưng vi phạm điều kiện 3 (tiến trình ngoài CS chặn tiến trình kia); Peterson thỏa mãn đầy đủ cả 4 điều kiện cho 2 tiến trình.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0421",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Trong các giải pháp đồng bộ tiến trình sau, giải pháp nào giải quyết được vấn đề truy xuất độc quyền trên các máy tính có một hay nhiều bộ xử lí chia sẻ một vùng nhớ chung",
      "options": [
        {
          "key": "A",
          "text": "Trao đổi thông điệp"
        },
        {
          "key": "B",
          "text": "Monitor"
        },
        {
          "key": "C",
          "text": "Semaphore"
        },
        {
          "key": "D",
          "text": "Sleep và Wakeup"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        },
        {
          "key": "F",
          "text": "Câu b,c là đúng"
        }
      ],
      "correct": [
        "F"
      ],
      "explanation": "Trên các máy tính đơn hoặc đa bộ xử lý chia sẻ vùng nhớ chung, **Monitor (B)** và **Semaphore (C)** đều giải quyết trọn vẹn bài toán truy xuất độc quyền (mutual exclusion) mà không bị busy waiting hay lost wakeup → chọn **F (Câu b, c là đúng)**. (Sleep và Wakeup đơn thuần gặp lỗi Lost Wakeup; Trao đổi thông điệp hướng tới hệ không dùng chung bộ nhớ / phân tán).\n📌 **Kiến thức liên quan:** Semaphore là công cụ cấp thấp dễ gây lỗi nếu lập trình sai thứ tự `wait`/`signal`; Monitor là cấu trúc cấp cao đóng gói dữ liệu dùng chung cùng các thủ tục đồng bộ an toàn hơn.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0422",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "sync_busy_waiting"
    },
    {
      "question": "Trong các giải pháp sau, giải pháp nào tiến trình đang chờ nhưng vẫn chiếm dụng CPU",
      "options": [
        {
          "key": "A",
          "text": "Sleep and Wakeup"
        },
        {
          "key": "B",
          "text": "Monitor"
        },
        {
          "key": "C",
          "text": "Semaphore"
        },
        {
          "key": "D",
          "text": "Busy waiting"
        },
        {
          "key": "E",
          "text": "Trao đổi thông điệp"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "**Busy waiting (chờ tích cực / spinlock)** là kỹ thuật trong đó tiến trình liên tục kiểm tra điều kiện trong một vòng lặp (ví dụ `while (turn != 0);` hay vòng lặp TSL) nên vẫn **chiếm dụng CPU** dù đang chờ. Ngược lại, Sleep & Wakeup, Semaphore, Monitor và Trao đổi thông điệp đều đưa tiến trình vào trạng thái Blocked (ngủ) để nhường CPU cho tiến trình khác.\n📌 **Kiến thức liên quan:** Busy waiting chỉ hợp lý trên hệ đa nhân khi thời gian chờ cực ngắn (ngắn hơn chi phí context switch).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0423",
      "chapter": 2,
      "topic": "Đồng bộ tiến trình & IPC",
      "multi": false,
      "hint": "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
      "extId": "process_pcb_state"
    },
    {
      "question": "Trong các biện pháp ngăn chặn tắc nghẽn sau, biện pháp nào dễ ảnh hưởng đến việc bảo vệ tính toàn vẹn dữ liệu của hệ thống:",
      "options": [
        {
          "key": "A",
          "text": "Tiến trình phải yêu cầu tất cả các tài nguyên trước khi xử lí"
        },
        {
          "key": "B",
          "text": "Khi một tiến trình yêu cầu một tài nguyên mới và bị từ chối, nó phải giải phóng\ntài nguyên đang bị chiếm giữ, sau đó được cấp phát trở lại cùng lần với tài nguyên\nmới"
        },
        {
          "key": "C",
          "text": "Cho phép hệ thống thu hồi tài nguyên từ các tiến trình bị khoá và cấp phát trở lại\ncho tiến trình khi nó thoát khỏi tình trạng bị khoá."
        },
        {
          "key": "D",
          "text": "Câu a và b đúng"
        },
        {
          "key": "E",
          "text": "Câu b và c đúng"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Các biện pháp (B) buộc tiến trình giải phóng tài nguyên đang giữ khi yêu cầu mới bị từ chối và (C) cho phép hệ thống cưỡng bức thu hồi tài nguyên từ tiến trình đang bị khóa đều phá vỡ điều kiện No Preemption; việc thu hồi giữa chừng khi dữ liệu đang được cập nhật dở dang (như ghi tệp, in ấn, cập nhật cơ sở dữ liệu) rất dễ làm mất tính toàn vẹn dữ liệu.\n📌 **Kiến thức liên quan:** Do đó thu hồi tài nguyên chỉ khả thi với tài nguyên dễ lưu/khôi phục trạng thái như thanh ghi CPU hoặc khung trang RAM.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0424",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Để ngăn chặn tắc nghẽn chúng ta phải đảm bảo tối thiểu một trong các điều kiện gây ra tắc nghẽn không được xảy ra, trong các điều kiện sau điều kiện nào là khó có khả năng thực hiện được :",
      "options": [
        {
          "key": "A",
          "text": "Có sử dụng tài nguyên không thể chia sẻ"
        },
        {
          "key": "B",
          "text": "Sự chiếm giữ và yêu cầu thêm tài nguyên không thể chia sẻ"
        },
        {
          "key": "C",
          "text": "Không thu hồi được tài nguyên từ tiến trình đang giữ chúng"
        },
        {
          "key": "D",
          "text": "Tồn tại một chu kì trong đồ thị cấp phát tài nguyên"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Điều kiện A ('Có sử dụng tài nguyên không thể chia sẻ' — Mutual Exclusion) là khó loại bỏ nhất trên thực tế, vì nhiều tài nguyên vật lý và logic (như máy in, ổ ghi, biến mutex) về bản chất không thể cho phép nhiều tiến trình sử dụng đồng thời mà không gây hỏng dữ liệu.\n📌 **Kiến thức liên quan:** Vì vậy các thuật toán phòng ngừa bế tắc thực tế thường tập trung phá vỡ 3 điều kiện còn lại (Hold-and-Wait, No Preemption, hoặc Circular Wait).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0425",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Trong đồ thị cấp phát tài nguyên, tài nguyên được thể hiện bằng :",
      "options": [
        {
          "key": "A",
          "text": "Hình tròn"
        },
        {
          "key": "B",
          "text": "Hình thoi"
        },
        {
          "key": "C",
          "text": "Hình vuông"
        },
        {
          "key": "D",
          "text": "Hình tam giác"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Trong đồ thị cấp phát tài nguyên (Resource Allocation Graph - RAG), mỗi loại tài nguyên được biểu diễn bằng hình vuông (hoặc hình chữ nhật, bên trong có các chấm biểu thị số thể hiện/instance của tài nguyên đó).\n📌 **Kiến thức liên quan:** Trong RAG, cạnh hướng từ Tiến trình → Tài nguyên là cạnh yêu cầu (request edge), còn cạnh từ Tài nguyên → Tiến trình là cạnh đã cấp phát (assignment edge).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0426",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 3: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "deadlock_core"
    },
    {
      "question": "Trong đồ thị cấp phát tài nguyên, tiến trình được thể hiện bằng :",
      "options": [
        {
          "key": "A",
          "text": "Hình tròn"
        },
        {
          "key": "B",
          "text": "Hình thoi"
        },
        {
          "key": "C",
          "text": "Hình vuông"
        },
        {
          "key": "D",
          "text": "Hình tam giác"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong đồ thị cấp phát tài nguyên (Resource Allocation Graph - RAG), mỗi tiến trình được biểu diễn bằng một hình tròn (còn tài nguyên là hình vuông).\n📌 **Kiến thức liên quan:** Nếu mỗi loại tài nguyên chỉ có 1 thể hiện (single instance), sự tồn tại của một chu trình trong RAG là điều kiện cần và đủ để kết luận hệ thống đang bị bế tắc (deadlock).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0427",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 3: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "deadlock_core"
    },
    {
      "question": "Để ngăn chặn một tắc nghẽn chỉ cần:",
      "options": [
        {
          "key": "A",
          "text": "Có sử dụng tài nguyên không thể chia sẻ"
        },
        {
          "key": "B",
          "text": "Sự chiếm giữ và yêu cầu thêm tài nguyên không thể chia sẻ"
        },
        {
          "key": "C",
          "text": "Không thu hồi được tài nguyên từ tiến trình đang giữ chúng"
        },
        {
          "key": "D",
          "text": "Tồn tại một chu kì trong đồ thị cấp phát tài nguyên"
        },
        {
          "key": "E",
          "text": "Một trong các điều kiện trên không xảy ra"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Bế tắc (Deadlock) chỉ có thể xảy ra khi ĐỒNG THỜI thỏa mãn cả 4 điều kiện cần (Coffman): Mutual Exclusion (A), Hold-and-Wait (B), No Preemption (C) và Circular Wait (D). Do đó, để ngăn chặn bế tắc, hệ điều hành chỉ cần đảm bảo ít nhất MỘT trong 4 điều kiện trên không thể xảy ra (E).\n📌 **Kiến thức liên quan:** Đây là nguyên lý nền tảng của toàn bộ lớp giải thuật Phòng ngừa bế tắc (Deadlock Prevention).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0428",
      "chapter": 3,
      "topic": "Bế tắc (Deadlock) & Thuật toán xử lý",
      "multi": false,
      "hint": "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
      "extId": "deadlock_handling"
    },
    {
      "question": "Địa chỉ thực tế mà trình quản lí bộ nhớ nhìn thấy và thao tác là:",
      "options": [
        {
          "key": "A",
          "text": "Địa chỉ logic"
        },
        {
          "key": "B",
          "text": "Địa chỉ vật lí"
        },
        {
          "key": "C",
          "text": "Không gian địa chỉ"
        },
        {
          "key": "D",
          "text": "Không gian vật lí"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Địa chỉ vật lý (Physical address)** là địa chỉ thực tế trên thanh RAM mà bộ quản lý bộ nhớ (trình quản lý bộ nhớ / bộ điều khiển RAM) nhìn thấy và thao tác trực tiếp, còn CPU phát sinh địa chỉ logic (ảo).\n📌 **Kiến thức liên quan:** MMU (Memory Management Unit) chuyển đổi địa chỉ logic thành địa chỉ vật lý tại thời điểm thực thi.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0429",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Tập hợp tất cả địa chỉ ảo phát sinh bởi một chương trình gọi là:",
      "options": [
        {
          "key": "A",
          "text": "Không gian địa chỉ"
        },
        {
          "key": "B",
          "text": "Không gian vật lí"
        },
        {
          "key": "C",
          "text": "Địa chỉ vật lí"
        },
        {
          "key": "D",
          "text": "Địa chỉ logic"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Tập hợp tất cả các địa chỉ logic (ảo) phát sinh bởi một chương trình được gọi là **không gian địa chỉ (Address space / Logical address space)**.\n📌 **Kiến thức liên quan:** Tập hợp các địa chỉ vật lý tương ứng với không gian địa chỉ logic gọi là không gian địa chỉ vật lý (Physical address space).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0430",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Vào thời điểm nào sau đây tiến trình chỉ thao tác trên địa chỉ ảo, không bao giờ thấy được các địa chỉ vật lí",
      "options": [
        {
          "key": "A",
          "text": "Thời điểm biên dịch"
        },
        {
          "key": "B",
          "text": "Thời điểm nạp"
        },
        {
          "key": "C",
          "text": "Thời điểm xử lí"
        },
        {
          "key": "D",
          "text": "Câu a,b là đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Khi ánh xạ địa chỉ (address binding) được thực hiện tại **thời điểm xử lý (execution time)** nhờ phần cứng MMU, tiến trình chỉ luôn thao tác trên địa chỉ logic (ảo) và không bao giờ nhìn thấy địa chỉ vật lý thật.\n📌 **Kiến thức liên quan:** Nếu binding tại thời điểm biên dịch (compile time) hoặc nạp (load time), địa chỉ logic và địa chỉ vật lý trùng nhau.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0431",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong việc cấp phát vùng nhớ liên tục cho tiến trình, mô hình nào cho phép di chuyển tiến trình trong bộ nhớ sau khi nạp :",
      "options": [
        {
          "key": "A",
          "text": "Mô hình Linker-Loader"
        },
        {
          "key": "B",
          "text": "Mô hình Base-Limit"
        },
        {
          "key": "C",
          "text": "Cả hai câu đều đúng"
        },
        {
          "key": "D",
          "text": "Cả hai câu đều sai"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Mô hình Base-Limit cho phép tái định vị động (di chuyển tiến trình trong RAM sau khi nạp) chỉ bằng cách cập nhật giá trị thanh ghi Base.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0432",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Hiện tượng phân mảnh là :",
      "options": [
        {
          "key": "A",
          "text": "Vùng nhớ bị phân thành nhiều vùng không liên tục"
        },
        {
          "key": "B",
          "text": "Vùng nhớ trống được dồn lại từ các mảnh bộ nhớ nhỏ rời rạc"
        },
        {
          "key": "C",
          "text": "Tổng vùng nhớ trống đủ để thỏa mãn nhu cầu nhưng các vùng nhớ này lại không\nliên tục\nnên không đủ để cấp cho tiến trình khác"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Phân mảnh ngoài (External fragmentation)** xảy ra khi tổng dung lượng các vùng nhớ trống đủ lớn để đáp ứng yêu cầu cấp phát, nhưng chúng bị chia cắt rời rạc không liên tục nên không thể cấp cho tiến trình mới.\n📌 **Kiến thức liên quan:** Khắc phục phân mảnh ngoài bằng nén bộ nhớ (Compaction) hoặc sử dụng cơ chế phân trang (Paging).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0433",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kĩ thuật cấp phát vùng nhớ phân đoạn một địa chỉ ảo được thể hiện bởi:",
      "options": [
        {
          "key": "A",
          "text": "Bộ <s,d> trong đó s là số hiệu phân đoạn, d là địa chỉ tương đối trong s"
        },
        {
          "key": "B",
          "text": "Bộ <base, limit > với base là chỉ số nền, limit là chỉ số giới hạn"
        },
        {
          "key": "C",
          "text": "Không câu nào đúng"
        },
        {
          "key": "D",
          "text": "Cả hai câu đều đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong kỹ thuật **phân đoạn (Segmentation)**, địa chỉ logic có cấu trúc 2 chiều `<s, d>`, trong đó `s` là số hiệu phân đoạn (segment number) và `d` là độ dịch chuyển (offset) bên trong phân đoạn đó (phải thỏa `d < limit[s]`).\n📌 **Kiến thức liên quan:** Bộ `<base, limit>` là nội dung lưu trong mỗi dòng của bảng phân đoạn để tính địa chỉ vật lý = `base[s] + d`.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0434",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Thuật toán chọn vùng trống đầu tiên đủ lớn để nạp tiến trình là:",
      "options": [
        {
          "key": "A",
          "text": "First-fit"
        },
        {
          "key": "B",
          "text": "Best-fit"
        },
        {
          "key": "C",
          "text": "Worst-fit"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**First-fit** duyệt danh sách các vùng trống từ đầu và chọn ngay **vùng trống đầu tiên đủ lớn** để chứa tiến trình. Thuật toán này nhanh nhưng dễ dồn nhiều mảnh trống nhỏ ở đầu bộ nhớ.\n📌 **Kiến thức liên quan:** So sánh: First-fit (đầu tiên đủ lớn), Next-fit (từ vị trí cấp phát trước), Best-fit (nhỏ nhất đủ lớn), Worst-fit (lớn nhất).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0435",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Thuật toán chọn vùng trống đầu tự do nhỏ nhất nhưng đủ lớn để nạp tiến trình là:",
      "options": [
        {
          "key": "A",
          "text": "First-fit"
        },
        {
          "key": "B",
          "text": "Best-fit"
        },
        {
          "key": "C",
          "text": "Worst-fit"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Best-fit** duyệt toàn bộ danh sách vùng trống (nếu chưa sắp xếp) để chọn **vùng trống nhỏ nhất nhưng vẫn đủ lớn** cho tiến trình, nhằm giữ lại các vùng lớn, nhưng thường để lại nhiều mảnh thừa quá nhỏ không dùng được.\n📌 **Kiến thức liên quan:** First-fit thường nhanh hơn Best-fit và trong nhiều mô phỏng thực tế cho hiệu quả tương đương hoặc tốt hơn.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0436",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Thuật toán chọn vùng trống đầu tự do lớn nhất để nạp tiến trình là:",
      "options": [
        {
          "key": "A",
          "text": "First-fit"
        },
        {
          "key": "B",
          "text": "Best-fit"
        },
        {
          "key": "C",
          "text": "Worst-fit"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Worst-fit** luôn chọn **vùng trống lớn nhất** hiện có để nạp tiến trình, với kỳ vọng phần bộ nhớ thừa ra sau khi cắt vẫn đủ lớn để cấp phát cho tiến trình khác.\n📌 **Kiến thức liên quan:** Trên thực tế, mô phỏng cho thấy Worst-fit thường kém hiệu quả hơn cả First-fit và Best-fit về tỷ lệ tận dụng bộ nhớ.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0437",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Trong kĩ thuật phân trang, nếu kích thước không gian địa chỉ là 2^m, kích thước trang là 2^n, câu nào sau đây phát biểu chính xác:",
      "options": [
        {
          "key": "A",
          "text": "n-m bit cao của địa chỉ ảo biểu diễn số hiệu trang và n bit thấp cho biết địa chỉ\ntương đối\ntrong trang"
        },
        {
          "key": "B",
          "text": "m-n bit thấp của địa chỉ ảo biểu diễn số hiệu trang và n bit cao cho biết địa chỉ\ntương đối\ntrong trang"
        },
        {
          "key": "C",
          "text": "m-n bit cao của địa chỉ ảo biểu diễn số hiệu trang và n bit thấp cho biết địa chỉ\ntương đối\ntrong trang"
        },
        {
          "key": "D",
          "text": "Câu b,c đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Không gian 2^m cần m bit địa chỉ; mỗi trang 2^n cần n bit thấp cho offset; m − n bit cao còn lại biểu diễn số hiệu trang.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0438",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Xét cơ chế MMU trong kĩ thuật phân trang với địa ảo có dạng <p,d> để chuyển đổi địa chỉ này sang địa chỉ vật lí, MMU dùng bảng trang, phát biểu nào sau đây là chính xác:",
      "options": [
        {
          "key": "A",
          "text": "Phần tử thứ d trong bảng trang lưu số hiệu khung trang trong bộ nhớ vật lí đang\nchứa\ntrang p"
        },
        {
          "key": "B",
          "text": "Phần tử thứ p trong bảng trang lưu số hiệu khung trang trong bộ nhớ vật lí đang\nchứa\ntrang d"
        },
        {
          "key": "C",
          "text": "Phần tử thứ p+d trong bảng trang lưu số hiệu khung trang trong bộ nhớ vật lí\nđang chứa\ntrang p"
        },
        {
          "key": "D",
          "text": "Phần tử thứ p trong bảng trang lưu số hiệu khung trang trong bộ nhớ vật lí đang\nchứa\ntrang p"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Với địa chỉ ảo `<p, d>` (p là số hiệu trang, d là offset), MMU dùng `p` làm chỉ số tra vào bảng trang: **phần tử thứ `p` lưu số hiệu khung trang `f`** đang chứa trang `p` trong RAM, sau đó ghép `<f, d>` tạo địa chỉ vật lý.\n📌 **Kiến thức liên quan:** Độ dịch chuyển `d` (offset) không hề thay đổi trong quá trình dịch địa chỉ.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0439",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Kĩ thuật cấp phát nào sau đây loại bỏ được hiện tượng phân mảnh ngoại vi",
      "options": [
        {
          "key": "A",
          "text": "Phân trang."
        },
        {
          "key": "B",
          "text": "Phân đoạn"
        },
        {
          "key": "C",
          "text": "Cấp phát liên tục"
        },
        {
          "key": "D",
          "text": "Câu a,b là đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Paging chia bộ nhớ thành frame cố định nên loại bỏ phân mảnh ngoài nhưng gây phân mảnh nội. Cấp phát động (First/Best/Worst Fit) và Segmentation gây phân mảnh ngoài.\n→ Đáp án đúng: Phân trang..",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0440",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Giả sử bộ nhớ chính được phân vùng có kích thước theo thứ tự là 600k, 500k, 200k, 300k, các tiến trình theo thứ tự yêu cầu cấp phát có kích thước 212K, 417K, 112K, 426K .Nếu sử dụng thuật toán Best-fit quá trình cấp phát bộ nhớ sẽ như thể nào :",
      "options": [
        {
          "key": "A",
          "text": "212K->600K, 417K->500K,112K->300K,426K->200K"
        },
        {
          "key": "B",
          "text": "212K->600K, 417K->500K,112K->200K,426K->300K"
        },
        {
          "key": "C",
          "text": "212K->300K, 417K->500K, 112K->200K, 426K->600K"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Best-fit chọn vùng trống nhỏ nhất đủ chứa: 212K→300K, 417K→500K, 112K→200K, 426K→600K.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0441",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "memory_allocation_fit"
    },
    {
      "question": "Xét không gian địa chỉ có 8 trang, mỗi trang có kích thước 1K ánh xạ vào bộ nhớ có 32 khung trang, Hỏi phải dùng bao nhiêu bít để thể hiện địa chỉ logic của không gian địa chỉ này",
      "options": [
        {
          "key": "A",
          "text": "32bit"
        },
        {
          "key": "B",
          "text": "8 bit"
        },
        {
          "key": "C",
          "text": "24bit"
        },
        {
          "key": "D",
          "text": "13bit"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Không gian logic gồm `8 = 2^3` trang (3 bit trang), mỗi trang `1 KB = 2^10 B` (10 bit offset) → cần `3 + 10 = 13 bit`.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0442",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Số bit địa chỉ logic = `log2(Số trang logic) + log2(Kích thước 1 trang)`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Xét không gian địa chỉ có 8 trang, mỗi trang có kích thước 1K ánh xạ vào bộ nhớ có 32 khung trang, Hỏi phải dùng bao nhiêu bít để thể hiện địa chỉ vật lí của không gian địa chỉ này",
      "options": [
        {
          "key": "A",
          "text": "32bit"
        },
        {
          "key": "B",
          "text": "8 bit"
        },
        {
          "key": "C",
          "text": "15 bit (không gian 2^15 byte)"
        },
        {
          "key": "D",
          "text": "13bit"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Bộ nhớ vật lý có `32 = 2^5` khung trang (5 bit khung), mỗi khung `1 KB = 2^10 B` (10 bit offset) → cần `5 + 10 = 15 bit`.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0443",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Số bit địa chỉ vật lý = `log2(Số khung trang vật lý) + log2(Kích thước 1 khung)`.",
      "extId": "paging_multilevel_tlb"
    },
    {
      "question": "Điều kiện một phân đoạn có thể thuộc không gian địa chỉ của 2 tiến trình:",
      "options": [
        {
          "key": "A",
          "text": "Không thể được"
        },
        {
          "key": "B",
          "text": "Các phần tử trong bảng phân đoạn của hai tiến trình này cùng chỉ đến một vị trí\nvật lí\nnhất"
        },
        {
          "key": "C",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Để hai tiến trình dùng chung một phân đoạn (ví dụ đoạn mã thư viện), chỉ cần **các mục nhập tương ứng trong bảng phân đoạn của hai tiến trình cùng trỏ tới một vùng địa chỉ vật lý** (cùng giá trị `base` và `limit`).\n📌 **Kiến thức liên quan:** Phân đoạn giúp chia sẻ mã/dữ liệu tự nhiên hơn phân trang vì mỗi đoạn tương ứng trực tiếp với một đơn vị logic (hàm, mảng, thư viện).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0444",
      "chapter": 4,
      "topic": "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn",
      "multi": false,
      "hint": "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
      "extId": "segmentation_program_struct"
    },
    {
      "question": "Thuật toán thay thế trang mà chọn trang lâu được sử dụng nhất trong tương lai thuộc loại :",
      "options": [
        {
          "key": "A",
          "text": "FIFO"
        },
        {
          "key": "B",
          "text": "LRU"
        },
        {
          "key": "C",
          "text": "Tối ưu"
        },
        {
          "key": "D",
          "text": "NRU"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Thuật toán Tối ưu (Optimal / Belady's algorithm)** chọn thay thế trang sẽ có thời gian lâu nhất mới được sử dụng lại trong tương lai, cho số lỗi trang ít nhất có thể.\n📌 **Kiến thức liên quan:** Optimal không thể cài đặt trong thực tế (vì HĐH không biết trước tương lai) nhưng được dùng làm chuẩn mực để đánh giá các thuật toán khác.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0445",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Trong thuật toán thay thế trang “cơ hội thứ hai nâng cao” trang được chọn là trang :",
      "options": [
        {
          "key": "A",
          "text": "Trang đầu tiên được tìm thấy trong lớp có độ ưu tiên thấp nhất và khác rỗng."
        },
        {
          "key": "B",
          "text": "Trang đầu tiên được tìm thấy trong lớp có độ ưu tiên cao nhất và khác rỗng ."
        },
        {
          "key": "C",
          "text": "Trang cuối cùng được tìm thấy trong lớp có độ ưu tiên thấp nhất và khác rỗng"
        },
        {
          "key": "D",
          "text": "Trang cuối cùng được tìm thấy trong lớp có độ ưu tiên cao nhất và khác rỗng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thuật toán **Cơ hội thứ hai nâng cao (Enhanced Second-Chance)** xét cặp bit `(R, M)` để chia trang thành 4 lớp ưu tiên từ thấp đến cao: `(0,0) < (0,1) < (1,0) < (1,1)`. Khi cần thay trang, thuật toán chọn **trang đầu tiên gặp được trong lớp có độ ưu tiên thấp nhất khác rỗng**.\n📌 **Kiến thức liên quan:** Việc ưu tiên đuổi trang có `M = 0` trước `M = 1` giúp giảm số lần phải ghi trang bẩn ra đĩa.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0446",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "page_replacement"
    },
    {
      "question": "Thuật toán thay thế trang dùng thời điểm cuối cùng trang được truy xuất là thuật toán :",
      "options": [
        {
          "key": "A",
          "text": "FIFO"
        },
        {
          "key": "B",
          "text": "LRU"
        },
        {
          "key": "C",
          "text": "Tối ưu"
        },
        {
          "key": "D",
          "text": "NRU"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**LRU (Least Recently Used)** dựa trên thời điểm truy xuất cuối cùng của mỗi trang và thay thế trang có lần truy cập gần nhất nằm xa nhất trong quá khứ.\n📌 **Kiến thức liên quan:** LRU thỏa mãn tính chất ngăn xếp (stack algorithm) nên không gặp nghịch lý Belady như FIFO.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0447",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Thuật toán thay thế trang dùng thời điểm trang sẽ được sử dụng là thuật toán :",
      "options": [
        {
          "key": "A",
          "text": "FIFO"
        },
        {
          "key": "B",
          "text": "LRU"
        },
        {
          "key": "C",
          "text": "Tối ưu"
        },
        {
          "key": "D",
          "text": "NRU"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Thuật toán Tối ưu (Optimal)** sử dụng thông tin về thời điểm trang **sẽ được sử dụng trong tương lai**, chọn đuổi trang lâu được dùng lại nhất.\n📌 **Kiến thức liên quan:** So sánh: FIFO dùng thời điểm nạp; LRU dùng thời điểm truy cập gần nhất trong quá khứ; Optimal dùng thời điểm truy cập trong tương lai.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0448",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Bit Dirty trong cấu trúc của 1 phần tử bảng trang có ý nghĩa :",
      "options": [
        {
          "key": "A",
          "text": "Cho biết trang nào đã được truy xuất đến và trang nào không"
        },
        {
          "key": "B",
          "text": "Cho biết trang đó có tồn tại trong bộ nhớ hay không."
        },
        {
          "key": "C",
          "text": "Cho biết trang đó đã bị thay đổi hay chưa để cập nhật trang trên đĩa."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Bit Dirty (Modified bit — M)** cho biết trang trong RAM đã bị ghi sửa nội dung kể từ khi nạp vào hay chưa. Nếu `M = 1`, HĐH bắt buộc phải ghi cập nhật trang ra đĩa trước khi thay thế; nếu `M = 0`, có thể bỏ qua bước ghi đĩa.\n📌 **Kiến thức liên quan:** Bit Reference (R) cho biết trang có được truy xuất không; bit Valid/Present cho biết trang có mặt trong RAM không.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0449",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Gọi p là xác suất xảy ra 1 lỗi trang (0<p<1) p= 0: không có lỗi trang nào p=1: mỗi truy xuất sinh ra một lỗi trang ma : thời gian truy xuất bộ nhớ swapin, swapout là thời gian hoán chuyển trang Thời gian thực hiện 1 lần truy xuất bộ nhớ sẽ là :",
      "options": [
        {
          "key": "A",
          "text": "EAT= p*ma + (1-p)*(swapin+swapout);"
        },
        {
          "key": "B",
          "text": "EAT= (1-p)*ma + p*(swapin+swapout);"
        },
        {
          "key": "C",
          "text": "EAT= p*ma + (1-p)*(swapout-swapout)"
        },
        {
          "key": "D",
          "text": "Câu a,b là sai"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Công thức Effective Access Time (Silberschatz): EAT = (1 − p)×ma + p×(page_fault_time). Khi xảy ra lỗi trang (xác suất p) tốn thời gian hoán chuyển trang (swapout + swapin); bản PDF gốc gõ nhầm lặp 'swapout+swapout'.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0450",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Với thuật toán thay thế trang FIFO sử dụng 3 khung trang, số hiệu các trang đi vào lần lượt là: 1,2,3,4,1,2 như bảng sau 1 1 2 12 3 123 4 423 1 413 2 412 Số lỗi trang là",
      "options": [
        {
          "key": "A",
          "text": "6 lỗi"
        },
        {
          "key": "B",
          "text": "5 lỗi"
        },
        {
          "key": "C",
          "text": "4 lỗi"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Lần lượt với 3 khung trống: `1`(lỗi 1: `[1]`), `2`(lỗi 2: `[1,2]`), `3`(lỗi 3: `[1,2,3]`), `4`(lỗi 4, thay `1`: `[4,2,3]`), `1`(lỗi 5, thay `2`: `[4,1,3]`), `2`(lỗi 6, thay `3`: `[4,1,2]`) → **6 lỗi trang**.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0451",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Với 3 khung trống ban đầu theo FIFO, trang nào vào RAM sớm nhất sẽ bị đuổi ra trước.",
      "extId": "page_replacement"
    },
    {
      "question": "Với thuật toán thay thế trang LRU sử dụng 3 khung trang, số hiệu các trang đi vào lần lượt là: 7,0,1,2,0,3 như bảng sau 7 7 0 70 1 701 Số lỗi trang là",
      "options": [
        {
          "key": "A",
          "text": "4 lỗi"
        },
        {
          "key": "B",
          "text": "6 lỗi"
        },
        {
          "key": "C",
          "text": "5 lỗi"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Với 3 khung trống: `7`(lỗi 1), `0`(lỗi 2), `1`(lỗi 3 → `[7,0,1]`), `2`(lỗi 4, thay `7` → `[2,0,1]`), `0`(hit!), `3`(lỗi 5, thay `1` lâu dùng nhất → `[2,0,3]`) → tổng **5 lỗi trang**.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0452",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Theo dõi 3 khung trống ban đầu theo LRU: trang hit sẽ được cập nhật thành vừa dùng gần nhất.",
      "extId": "page_replacement"
    },
    {
      "question": "Các thuật toán sau thuật toán nào thuộc loại thuật toán thống kê:",
      "options": [
        {
          "key": "A",
          "text": "LFU"
        },
        {
          "key": "B",
          "text": "LRU"
        },
        {
          "key": "C",
          "text": "NRU"
        },
        {
          "key": "D",
          "text": "NFU"
        },
        {
          "key": "E",
          "text": "Câu a và d đúng"
        },
        {
          "key": "F",
          "text": "Câu a và b đúng"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "**LFU (Least Frequently Used)** và **NFU (Not Frequently Used)** đều thuộc nhóm **thuật toán thống kê (counting-based)** vì chúng duy trì bộ đếm số lần tham chiếu của từng trang để quyết định thay thế trang ít được dùng nhất.\n📌 **Kiến thức liên quan:** Để khắc phục nhược điểm bộ đếm NFU không bao giờ quên quá khứ, người ta cải tiến thành thuật toán **Aging** (dịch phải bộ đếm định kỳ).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0453",
      "chapter": 4,
      "topic": "Bộ nhớ ảo & Thay thế trang",
      "multi": false,
      "hint": "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
      "extId": "page_replacement"
    },
    {
      "question": "Số khung trang tối thiểu cần cấp phát cho một tiến trình được quy định bởi :",
      "options": [
        {
          "key": "A",
          "text": "Kiến trúc máy tính"
        },
        {
          "key": "B",
          "text": "Dung lượng bộ nhớ vật lí có thể sử dụng"
        },
        {
          "key": "C",
          "text": "Người lập trình"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Số khung trang tối thiểu cần cấp phát cho một tiến trình được quyết định bởi **kiến trúc máy tính (tập lệnh CPU)** — cụ thể là số trang tối đa mà một lệnh máy đơn lẻ có thể tham chiếu đồng thời (bao gồm trang chứa lệnh, các toán hạng nguồn/đích và địa chỉ gián tiếp). Nếu cấp ít hơn mức này, lệnh không thể hoàn thành và gây lặp vô hạn lỗi trang.\n📌 **Kiến thức liên quan:** Số khung trang tối đa phụ thuộc dung lượng RAM vật lý; còn số khung tối thiểu phụ thuộc kiến trúc tập lệnh.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0454",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Nếu tổng số khung trang yêu cầu của các tiến trình trong hệ thống vượt quá số khung trang có thể sử dụng, hệ điều hành sẽ :",
      "options": [
        {
          "key": "A",
          "text": "Huỷ bỏ tiến trình nào dùng nhiều khung trang nhất"
        },
        {
          "key": "B",
          "text": "Tạm dừng tiến trình nào đó giải phóng khung trang cho tiến trình khác hoàn tất"
        },
        {
          "key": "C",
          "text": "Huỷ bỏ tiền trình đang dùng ít khung trang nhất"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi tổng nhu cầu khung trang vượt quá RAM vật lý (nguy cơ xảy ra **thrashing**), HĐH sẽ **tạm dừng (suspend / swap out) một hoặc một số tiến trình** để thu hồi khung trang cấp cho các tiến trình còn lại hoàn tất, sau đó mới nạp lại tiến trình bị tạm dừng.\n📌 **Kiến thức liên quan:** Trong mô hình Working Set, HĐH kiểm soát mức độ đa chương để tổng kích thước tập làm việc của các tiến trình đang chạy không vượt quá số khung trang vật lý.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0455",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Trong các thuật toán sau thuật toán nào không là thuật toán cấp phát khung trang",
      "options": [
        {
          "key": "A",
          "text": "Cấp phát công bằng"
        },
        {
          "key": "B",
          "text": "Cấp phát theo tỉ lệ kích thước"
        },
        {
          "key": "C",
          "text": "Cấp phát theo thứ tự trước sau."
        },
        {
          "key": "D",
          "text": "Cấp phát theo độ ưu tiên."
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Các thuật toán cấp phát khung trang (frame allocation) chuẩn gồm: **cấp phát công bằng** (equal allocation — chia đều khung cho các tiến trình), **cấp phát theo tỷ lệ kích thước** (proportional allocation), và **cấp phát theo độ ưu tiên** (priority allocation). **Cấp phát theo thứ tự trước sau** không phải là thuật toán cấp phát khung trang.\n📌 **Kiến thức liên quan:** Ngoài cách chia số khung ban đầu, chính sách thay thế trang còn phân loại theo phạm vi Cục bộ (Local) và Toàn cục (Global).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0456",
      "chapter": 4,
      "topic": "Phân trang & Ánh xạ địa chỉ",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 4: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "page_fault_thrashing"
    },
    {
      "question": "Kiểu tập tin nào liên quan đến nhập xuất thông qua các thiết bị nhập xuất tuần tự như màn hình, máy in, card mạng",
      "options": [
        {
          "key": "A",
          "text": "Tập tin thường"
        },
        {
          "key": "B",
          "text": "Thư mục"
        },
        {
          "key": "C",
          "text": "Tập tin có kí tự đặc biệt"
        },
        {
          "key": "D",
          "text": "Tập tin khối"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo Tanenbaum (MOS Ch. 4.1.2), **tập tin ký tự đặc biệt (character special file)** (C) dùng để mô hình hóa các thiết bị vào/ra tuần tự theo dòng ký tự như màn hình/terminal, máy in, card mạng. (Tập tin khối — block special file — dùng cho thiết bị truy cập theo khối như ổ đĩa).\n📌 **Kiến thức liên quan:** Trong UNIX/Linux, các tập tin đặc biệt này nằm trong thư mục `/dev` (dùng `ls -l /dev` thấy ký tự đầu `c` cho character device và `b` cho block device).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0457",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Hệ điều hành nào sau phân biệt chữ thường, hoa đối với tập tin",
      "options": [
        {
          "key": "A",
          "text": "MS-DOS"
        },
        {
          "key": "B",
          "text": "UNIX"
        },
        {
          "key": "C",
          "text": "WINDOW"
        },
        {
          "key": "D",
          "text": "Câu a,c là đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Hệ điều hành UNIX/Linux phân biệt chữ hoa và chữ thường trong tên tập tin; MS-DOS và Windows thì không phân biệt.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0458",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Loại thư mục nào dễ tổ chức và khai thác nhưng gây khó khăn khi đặt tên tập tin không trùng nhau và người sử dụng không thể phân nhóm cho tập tin và tìm kiếm chậm",
      "options": [
        {
          "key": "A",
          "text": "Thư mục một cấp"
        },
        {
          "key": "B",
          "text": "Thư mục hai cấp"
        },
        {
          "key": "C",
          "text": "Thư mục đa cấp"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "**Thư mục một cấp (Single-level directory)** (A) chỉ có duy nhất một thư mục gốc chứa toàn bộ tập tin của hệ thống nên rất đơn giản, nhưng gặp các nhược điểm lớn: mọi tập tin phải đặt tên khác nhau (dễ trùng tên khi nhiều người dùng), không thể phân nhóm tập tin theo chủ đề và tìm kiếm tuyến tính chậm.\n📌 **Kiến thức liên quan:** Để khắc phục, các HĐH phát triển lên thư mục hai cấp (mỗi user một thư mục) và thư mục đa cấp dạng cây (tree-structured).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0459",
      "chapter": 6,
      "topic": "Thư mục, Đường dẫn Linux & Phân quyền",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Cách cài đặt hệ thống tập tin nào không cần dùng bảng FAT",
      "options": [
        {
          "key": "A",
          "text": "Cấp phát liên tục"
        },
        {
          "key": "B",
          "text": "Cấp phát không liên tục dùng danh sách liên kết"
        },
        {
          "key": "C",
          "text": "Cấp phát không liên tục dùng bảng chỉ mục"
        },
        {
          "key": "D",
          "text": "Cả a, b, c đều đúng (bản gốc 414 câu in thiếu c là 'Câu a,b là đúng')"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Cả 3 kỹ thuật: **Cấp phát liên tục (A)**, **Danh sách liên kết trực tiếp trên các khối (B)** và **Bảng chỉ mục / I-node (C)** đều **KHÔNG** sử dụng bảng FAT. (Lưu ý: tài liệu gốc ngân hàng 414 câu in sót ý `c` ở phương án D 'Câu a,b là đúng').",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0460",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "So sánh 4 cách cấp phát file: Liên tục (nhanh, bị phân mảnh ngoài); Danh sách liên kết (không phân mảnh ngoài, không cần FAT, truy cập ngẫu nhiên chậm); FAT (bảng ở RAM); I-node/chỉ mục (tốt cho hệ thống lớn).",
      "extId": "fat_system_details"
    },
    {
      "question": "Cách cài đặt hệ thống tập tin nào không bị lãng phí do phân mảnh ngoại vi, không cần dùng bảng FAT nhưng truy xuất ngẫu nhiên sẽ chậm và khó bảo vệ số hiệu khối tập tin",
      "options": [
        {
          "key": "A",
          "text": "Cấp phát liên tục"
        },
        {
          "key": "B",
          "text": "Cấp phát không liên tục dùng danh sách liên kết"
        },
        {
          "key": "C",
          "text": "Dùng bảng chỉ mục"
        },
        {
          "key": "D",
          "text": "Dùng FAT"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "**Cấp phát không liên tục dùng danh sách liên kết (Linked list allocation)** (B) lưu con trỏ tới block kế tiếp ngay trong mỗi block dữ liệu, nên không bị phân mảnh ngoài và không cần bảng FAT; tuy nhiên **truy xuất ngẫu nhiên rất chậm** (phải đọc tuần tự từng block trên đĩa) và **kém tin cậy** (chỉ cần hỏng 1 con trỏ là mất cả phần sau của file).\n📌 **Kiến thức liên quan:** Để khắc phục nhược điểm truy xuất ngẫu nhiên chậm của danh sách liên kết trên đĩa, MS-DOS đưa toàn bộ con trỏ vào bảng **FAT** nạp trên RAM; còn UNIX dùng cấu trúc **I-node**.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0461",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "So sánh 4 cách cấp phát file: Liên tục (nhanh, bị phân mảnh ngoài); Danh sách liên kết (không phân mảnh ngoài, không cần FAT, truy cập ngẫu nhiên chậm); FAT (bảng ở RAM); I-node/chỉ mục (tốt cho hệ thống lớn).",
      "extId": "fat_system_details"
    },
    {
      "question": "Cách cài đặt hệ thống tập tin nào sau đây hiệu quả cho việc quản lí những hệ thống tập tin lớn",
      "options": [
        {
          "key": "A",
          "text": "Cấp phát liên tục"
        },
        {
          "key": "B",
          "text": "Cấp phát không liên tục dùng FAT"
        },
        {
          "key": "C",
          "text": "Dùng cấu trúc I-node"
        },
        {
          "key": "D",
          "text": "Câu a,b là đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "**Cấu trúc I-node** (C) hiệu quả nhất cho hệ thống tập tin dung lượng lớn vì tại mỗi thời điểm, HĐH chỉ cần nạp i-node của **các tập tin đang mở** vào bộ nhớ RAM (thay vì phải nạp toàn bộ bảng FAT có kích thước tỉ lệ thuận với dung lượng đĩa), đồng thời hỗ trợ truy xuất ngẫu nhiên nhanh qua các con trỏ trực tiếp và gián tiếp.\n📌 **Kiến thức liên quan:** So sánh kích thước bộ nhớ RAM: với FAT, đĩa càng lớn bảng FAT càng phình to; với I-node, lượng RAM cần dùng chỉ phụ thuộc số file đang mở đồng thời.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0462",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "So sánh 4 cách cấp phát file: Liên tục (nhanh, bị phân mảnh ngoài); Danh sách liên kết (không phân mảnh ngoài, không cần FAT, truy cập ngẫu nhiên chậm); FAT (bảng ở RAM); I-node/chỉ mục (tốt cho hệ thống lớn).",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Với một đĩa 1 Gb kích thước một khối là 4K, nếu quản lí khối trống dùng vector bit thì kích thước vector bit là bao nhiêu:",
      "options": [
        {
          "key": "A",
          "text": "2 khối"
        },
        {
          "key": "B",
          "text": "4 khối"
        },
        {
          "key": "C",
          "text": "8 khối"
        },
        {
          "key": "D",
          "text": "16 khối"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Số khối đĩa = `1 GB / 4 KB = 2^30 / 2^12 = 2^18` khối → Bitmap cần `2^18 bits = 2^15 bytes = 32 KB` = `32 KB / 4 KB = 8 khối`.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0463",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Tính tổng số khối trên đĩa (`Dung lượng đĩa ÷ Kích thước khối`), mỗi khối tốn `1 bit` → đổi kích thước bitmap ra byte rồi chia cho `4KB`.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Với một đĩa 20M kích thước một khối là 1K, nếu quản lí khối trống dùng DSLK cần bao nhiêu khối để quản lí đĩa này bao nhiêu:",
      "options": [
        {
          "key": "A",
          "text": "20 khối"
        },
        {
          "key": "B",
          "text": "40 khối"
        },
        {
          "key": "C",
          "text": "80 khối"
        },
        {
          "key": "D",
          "text": "16 khối"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Đĩa 20 MB với khối 1 KB có 20 × 1024 = 20.480 khối (< 2^16 = 65.536), nên mỗi con trỏ khối cần 16 bit = 2 byte. Tổng dung lượng quản lý theo danh sách/bảng = 20.480 × 2 byte = 40 KB = 40 khối (1 KB/khối).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0464",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Trong hệ thống tập tin của MS-DOS sector đầu tiên, track 0, side 0 đối với đĩa cứng thông tin về :",
      "options": [
        {
          "key": "A",
          "text": "Boot sector"
        },
        {
          "key": "B",
          "text": "Bảng partition (MBR)"
        },
        {
          "key": "C",
          "text": "Bảng FAT"
        },
        {
          "key": "D",
          "text": "Dữ liệu thường"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trên **đĩa cứng**, sector đầu tiên của đĩa (Track 0, Side/Head 0, Sector 1 — tức LBA 0) là **Master Boot Record (MBR)** chứa mã mồi khởi động và **bảng phân vùng (Partition Table)** (B). *(Phân biệt: trên đĩa mềm không chia phân vùng, vị trí này là Boot Sector).*\n📌 **Kiến thức liên quan:** Khi khởi động, BIOS đọc MBR (512B), tìm phân vùng Active trong bảng phân vùng (offset `1BEh`), rồi mới nạp Boot Sector của phân vùng đó.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0465",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "fat_system_details"
    },
    {
      "question": "Trong bảng FAT của hệ thống tập tin MS-DOS người ta mô tả loại đĩa bằng cách :",
      "options": [
        {
          "key": "A",
          "text": "Dùng 2 entry đầu tiên của bảng FAT"
        },
        {
          "key": "B",
          "text": "Dùng 1 entry đầu tiên của bảng FAT"
        },
        {
          "key": "C",
          "text": "Dùng entry của bảng thư mục RDET"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Trong hệ thống tập tin FAT của MS-DOS, **2 phần tử (entry) đầu tiên của bảng FAT** (`FAT[0]` và `FAT[1]`) không cấp phát cho dữ liệu mà được dùng để mô tả loại đĩa/phương tiện lưu trữ (byte đầu của `FAT[0]` là **Media Descriptor**, ví dụ `0xF8` cho đĩa cứng, `0xF0` cho đĩa mềm) và các cờ trạng thái hệ thống → chọn **A**.\n📌 **Kiến thức liên quan:** Do `FAT[0]` và `FAT[1]` đã được dành riêng, vùng dữ liệu của đĩa luôn đánh số bắt đầu từ cluster 2 (`Q0328`).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0466",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fat_system_details"
    },
    {
      "question": "Đối với hệ thống mở một tập tin, MS-DOS tìm các thông tin về tập tin ở:",
      "options": [
        {
          "key": "A",
          "text": "Bảng FAT"
        },
        {
          "key": "B",
          "text": "Bảng thư mục"
        },
        {
          "key": "C",
          "text": "Boot sector"
        },
        {
          "key": "D",
          "text": "Tất cả đều sai"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Khi mở một tập tin, MS-DOS trước tiên tra cứu tên tập tin trong **bảng thư mục (Directory Table / RDET)** (B) để lấy các thông tin quản lý của tập tin như thuộc tính, kích thước và số hiệu cluster bắt đầu (rồi mới tra bảng FAT nếu cần đọc dữ liệu).\n📌 **Kiến thức liên quan:** Chu trình đọc file trên FAT: Bảng thư mục (tìm metadata & cluster đầu) → Bảng FAT (lần chuỗi cluster) → Data area (đọc dữ liệu).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0467",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Đối với tập tin của WINDOW NTFS Partition, với partition có kích thước từ 8->16 Gb thì số sector trên một cluster là :",
      "options": [
        {
          "key": "A",
          "text": "8 Sector"
        },
        {
          "key": "B",
          "text": "16 Sector"
        },
        {
          "key": "C",
          "text": "32 Sector"
        },
        {
          "key": "D",
          "text": "64 Sector"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Theo bảng kích thước cluster mặc định của **Windows NT 3.51** (được trích dẫn trong giáo trình Nguyên lý HĐH kinh điển): phân vùng NTFS từ **8 GB → 16 GB** có kích thước cluster là `16 KB`, tương ứng `16 KB / 512 B =` **32 Sector** (C). *(Bảng tham khảo NT 3.51: 2–4 GB = 8 sector/4 KB; 4–8 GB = 16 sector/8 KB; 8–16 GB = 32 sector/16 KB; 16–32 GB = 64 sector/32 KB. Lưu ý thực tế: từ Windows NT 4.0/2000/10/11 trở đi, NTFS giới hạn mặc định ở **4 KB = 8 sector** cho phân vùng đến 16 TB để hỗ trợ nén NTFS).*\n📌 **Kiến thức liên quan:** 1 sector tiêu chuẩn = 512 bytes, nên số sector/cluster = (Kích thước cluster tính bằng byte) / 512.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0468",
      "chapter": 6,
      "topic": "Cấp phát file, FAT, I-node & Bitmap",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "fs_allocation_methods"
    },
    {
      "question": "Trong cấu trúc partition của WINDOW NTFS thông tin về tập tin và thư mục trên partition này được lưu trong:",
      "options": [
        {
          "key": "A",
          "text": "Partition bootsector"
        },
        {
          "key": "B",
          "text": "Master File Table (MFT)"
        },
        {
          "key": "C",
          "text": "Các tập tin hệ thống"
        },
        {
          "key": "D",
          "text": "Vùng các tập tin"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Trong cấu trúc phân vùng **Windows NTFS**, toàn bộ thông tin về tập tin và thư mục (tên, thuộc tính, quyền bảo mật, danh sách vị trí dữ liệu — thậm chí cả dữ liệu của file rất nhỏ) đều được lưu dưới dạng các bản ghi trong **Master File Table (MFT)** (B).\n📌 **Kiến thức liên quan:** MFT đóng vai trò tương tự kết hợp cả bảng thư mục (Root) lẫn bảng I-node/FAT; mỗi bản ghi MFT thường có kích thước cố định 1 KB.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0469",
      "chapter": 6,
      "topic": "Cấu trúc Root, Boot Sector & Hex",
      "multi": false,
      "hint": "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
      "extId": "freespace_bitmap_linux"
    },
    {
      "question": "Tạo, huỷ, mở ,đóng, đọc, ghi … là các tác vụ cần thiết để hệ điều hành:",
      "options": [
        {
          "key": "A",
          "text": "Quản lí tập tin"
        },
        {
          "key": "B",
          "text": "Quản lí bộ nhớ"
        },
        {
          "key": "C",
          "text": "Quản lí tiến trình"
        },
        {
          "key": "D",
          "text": "Quản lí mạng"
        },
        {
          "key": "E",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Các tác vụ tạo (`create`), hủy (`delete`), mở (`open`), đóng (`close`), đọc (`read`), ghi (`write`)... là các lời gọi hệ thống cơ bản thuộc chức năng **Quản lý tập tin (File Management)** (A) của hệ điều hành.\n📌 **Kiến thức liên quan:** Quản lý tập tin cung cấp các phép toán chuẩn trên file (create, delete, open, close, read, write, seek, get/set attributes) và trên thư mục (mkdir, rmdir, readdir, rename, link, unlink).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0470",
      "chapter": 6,
      "topic": "Cấu trúc File & Hệ thống tập tin",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 6: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "fs_concepts_open"
    },
    {
      "question": "Thiết bị nào sau đây không là thiết bị nhập/xuất tuần tự :",
      "options": [
        {
          "key": "A",
          "text": "Màn hình"
        },
        {
          "key": "B",
          "text": "Bàn phím"
        },
        {
          "key": "C",
          "text": "Chuột"
        },
        {
          "key": "D",
          "text": "Card mạng"
        },
        {
          "key": "E",
          "text": "Đĩa"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "**Đĩa (E)** là thiết bị **khối (block device)** hỗ trợ **truy cập ngẫu nhiên (random access)** theo từng địa chỉ sector/block độc lập, KHÔNG phải thiết bị nhập/xuất tuần tự. Màn hình, bàn phím, chuột và card mạng đều là các thiết bị **character** hoạt động theo dòng ký tự tuần tự.\n📌 **Kiến thức liên quan:** Block device (truy cập ngẫu nhiên, có `seek`) vs Character device (truy cập tuần tự, không `seek`).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0471",
      "chapter": 5,
      "topic": "Quản lý Vào/Ra & Đĩa",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Vân chuyển DMA được thực hiện bởi :",
      "options": [
        {
          "key": "A",
          "text": "Bộ điều khiển thiết bị"
        },
        {
          "key": "B",
          "text": "CPU"
        },
        {
          "key": "C",
          "text": "Bộ nhớ trong"
        },
        {
          "key": "D",
          "text": "Câu a,b là sai"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Quá trình vận chuyển dữ liệu **DMA** (Direct Memory Access) được thực hiện trực tiếp bởi **Bộ điều khiển thiết bị / Bộ điều khiển DMA** (chọn A). CPU chỉ cần khởi tạo địa chỉ bộ nhớ, số byte và hướng truyền cho bộ điều khiển DMA, sau đó DMA tự trao đổi với RAM và chỉ báo ngắt CPU khi hoàn tất.\n📌 **Kiến thức liên quan:** DMA giúp loại bỏ việc CPU phải sao chép từng byte giữa thanh ghi thiết bị và RAM, giảm tải mạnh cho CPU trong các tác vụ I/O đĩa tốc độ cao.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0472",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "dma_interrupt_polling"
    },
    {
      "question": "Ví dụ trong ngôn ngữ lập trình C câu lệnh Count = Write(fd,buffer,nbytes); thuộc phần mềm xuất nhập nào sau đây:",
      "options": [
        {
          "key": "A",
          "text": "Điều khiển thiết bị"
        },
        {
          "key": "B",
          "text": "Phần mềm nhập xuất phạm vi người sử dụng"
        },
        {
          "key": "C",
          "text": "Phần mềm nhập xuất độc lập với thiết bị"
        },
        {
          "key": "D",
          "text": "Câu b,c là đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Câu lệnh C `count = write(fd, buffer, nbytes);` gọi hàm bao (wrapper) trong thư viện chuẩn C liên kết trực tiếp vào chương trình người dùng, nên thuộc lớp **Phần mềm nhập xuất phạm vi người sử dụng (User-space I/O software)** (chọn B). Hàm thư viện này sẽ đưa tham số vào thanh ghi và phát lời gọi hệ thống (trap) xuống kernel.\n📌 **Kiến thức liên quan:** Đây là ví dụ kinh điển trong Tanenbaum (MOS Ch.5.3.5) minh họa lớp cao nhất trong 4 lớp phần mềm I/O: User-space I/O software (thư viện I/O & spooling).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0473",
      "chapter": 5,
      "topic": "Nguyên lý I/O, DMA & 4 lớp phần mềm",
      "multi": false,
      "hint": "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
      "extId": "io_software_spool_buffer"
    },
    {
      "question": "Trong hệ thống I/O đĩa thời gian để đầu đọc đến đúng khối cần thiết trên một track gọi là :",
      "options": [
        {
          "key": "A",
          "text": "Seek time"
        },
        {
          "key": "B",
          "text": "Transfer time"
        },
        {
          "key": "C",
          "text": "Latency time"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "C"
      ],
      "explanation": "Thời gian để đĩa quay đưa đúng khối/sector cần đọc (trên track đã chọn) đến ngay dưới đầu từ gọi là **Latency time** (Rotational latency — thời gian trễ quay) (chọn C). Trung bình `Rotational latency = 1/2 vòng quay đĩa`.\n📌 **Kiến thức liên quan:** 3 thành phần thời gian truy xuất đĩa: (1) **Seek time** (di chuyển đầu từ đến đúng track/cylinder), (2) **Latency time** (chờ đĩa quay đến đúng sector), (3) **Transfer time** (đọc/ghi dữ liệu).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0474",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Trong hệ thống I/O đĩa thời gian để đầu đọc đến đúng track cần thiết trên một đĩa gọi là :",
      "options": [
        {
          "key": "A",
          "text": "Seek time"
        },
        {
          "key": "B",
          "text": "Transfer time"
        },
        {
          "key": "C",
          "text": "Latency time"
        },
        {
          "key": "D",
          "text": "Không câu nào đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Thời gian để cánh tay đọc/ghi di chuyển đầu từ đến đúng **track (cylinder)** cần thiết trên đĩa gọi là **Seek time** (thời gian tìm kiếm) (chọn A). Đây là thành phần tốn thời gian nhất trong tổng thời gian truy xuất đĩa HDD.\n📌 **Kiến thức liên quan:** Phân biệt: `Seek time` (đến đúng track/cylinder) vs `Latency time` (đĩa quay đến đúng sector trên track) vs `Transfer time` (truyền dữ liệu).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0475",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "Hãy liên hệ kiến thức cốt lõi của Chương 5: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất.",
      "extId": "disk_geometry_ssd"
    },
    {
      "question": "Khi hệ thống phải truy xuất dữ liệu khối lượng lớn thì thuật toán lập lịch nào sau đây là hiệu quả:",
      "options": [
        {
          "key": "A",
          "text": "FCFS"
        },
        {
          "key": "B",
          "text": "SSTF"
        },
        {
          "key": "C",
          "text": "SCAN"
        },
        {
          "key": "D",
          "text": "C-SCAN"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        },
        {
          "key": "F",
          "text": "Câu c,d là đúng"
        }
      ],
      "correct": [
        "F"
      ],
      "explanation": "Khi hệ thống có **khối lượng truy xuất đĩa lớn (heavy load)**, các thuật toán **SCAN** và **C-SCAN** (chọn **F — Câu c, d là đúng**) hiệu quả nhất vì chúng quét đầu từ có trật tự qua các cylinder, giảm thiểu quãng đường di chuyển lớn mà **không gây bỏ đói (starvation)** như SSTF hay di chuyển hỗn loạn như FCFS.\n📌 **Kiến thức liên quan:** So sánh lập lịch đĩa: FCFS (tốt khi tải nhẹ/liên tục), SSTF (seek ngắn nhưng dễ starvation), SCAN/C-SCAN (tối ưu cho hệ thống tải nặng, trong đó C-SCAN cho thời gian chờ đồng đều hơn).",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0476",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Khi hệ thống phải truy xuất dữ liệu có số khối liên tục thì thuật toán lập lịch nào sau đây là hiệu quả nhất:",
      "options": [
        {
          "key": "A",
          "text": "FCFS"
        },
        {
          "key": "B",
          "text": "SSTF"
        },
        {
          "key": "C",
          "text": "SCAN"
        },
        {
          "key": "D",
          "text": "C-SCAN"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        },
        {
          "key": "F",
          "text": "Câu c,d là đúng"
        }
      ],
      "correct": [
        "A"
      ],
      "explanation": "Khi hệ thống truy xuất các **khối dữ liệu nằm liên tục nhau** (sequential access), thứ tự đến trong hàng đợi đã thẳng hàng theo vị trí vật lý trên đĩa, nên **FCFS** (chọn A) phục vụ trực tiếp với tổng quãng đường seek tối ưu và chi phí tính toán lập lịch bằng 0.\n📌 **Kiến thức liên quan:** FCFS có độ phức tạp O(1), không gây starvation; chỉ kém hiệu quả khi các yêu cầu nằm rải rác ngẫu nhiên khắp mặt đĩa.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0477",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Ví dụ cần đọc các khối sau 98, 183, 37, 122, 14, 124, 65, 67 đầu đọc tại vị trí 53, dùng thuật toán lập lịch SCAN thì đầu đọc sẽ lần lượt qua các khối có thứ tự nào sau đây:",
      "options": [
        {
          "key": "A",
          "text": "53, 37, 14, 65, 67, 98, 122, 124, 183"
        },
        {
          "key": "B",
          "text": "53, 65, 67, 98, 122, 124, 183,37,14"
        },
        {
          "key": "C",
          "text": "53, 14, 37, 65, 67, 98, 122, 124, 183"
        },
        {
          "key": "D",
          "text": "53, 183, 124, 122, 98, 67, 65, 37, 14"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        },
        {
          "key": "F",
          "text": "Câu c,d là đúng"
        }
      ],
      "correct": [
        "E"
      ],
      "explanation": "Sắp xếp các khối: `14, 37, [53], 65, 67, 98, 122, 124, 183`. Vì đề bài **không chỉ định hướng di chuyển ban đầu** của đầu từ ở vị trí `53`, thuật toán **SCAN** có 2 trường hợp hợp lệ:\n- Nếu đi **giảm dần (DOWN)** trước: `53 → 37 → 14 → 65 → 67 → 98 → 122 → 124 → 183` (**A đúng**).\n- Nếu đi **tăng dần (UP)** trước: `53 → 65 → 67 → 98 → 122 → 124 → 183 → 37 → 14` (**B đúng**).\n⇒ Chọn **E (Câu a, b là đúng)**.\n📌 **Kiến thức liên quan:** Thuật toán SCAN (Elevator) luôn cần biết hướng di chuyển ban đầu; nếu đề bỏ ngỏ hướng thì cả hai chiều UP và DOWN đều hợp lệ.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0478",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Ví dụ cần đọc các khối sau 98, 183, 37, 122, 14, 124, 65, 67 đầu đọc tại vị trí 53, dùng thuật toán lập lịch C-SCAN thì đầu đọc sẽ lần lượt qua các khối có thứ tự nào sau đây:",
      "options": [
        {
          "key": "A",
          "text": "53, 37, 14, 65, 67, 98, 122, 124, 183"
        },
        {
          "key": "B",
          "text": "53, 65, 67, 98, 122, 124, 183,14,37"
        },
        {
          "key": "C",
          "text": "53, 14, 37, 65, 67, 98, 122, 124, 183"
        },
        {
          "key": "D",
          "text": "53, 183, 124, 122, 98, 67, 65, 37, 14"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        },
        {
          "key": "F",
          "text": "Câu c,d là đúng"
        }
      ],
      "correct": [
        "B"
      ],
      "explanation": "Sắp xếp các khối: `14, 37, [53], 65, 67, 98, 122, 124, 183`. Với thuật toán **C-SCAN (Circular SCAN)** xuất phát từ `53` theo chiều tăng dần (UP):\n- Phục vụ chiều UP: `53 → 65 → 67 → 98 → 122 → 124 → 183`.\n- Quay thẳng về đầu kia (biên 0) **không phục vụ** trên đường về, rồi tiếp tục quét chiều UP: `14 → 37`.\n⇒ Thứ tự phục vụ: **53, 65, 67, 98, 122, 124, 183, 14, 37** (chọn B).\n📌 **Kiến thức liên quan:** Khác với SCAN (phục vụ cả hai chiều đi và về), C-SCAN chỉ phục vụ theo một chiều duy nhất giúp thời gian chờ đồng đều hơn giữa các cylinder ở giữa và ở hai biên.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0479",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "C-SCAN: Quét một chiều tới biên đĩa, nhảy vòng về biên đầu kia không phục vụ lúc về, rồi quét tiếp cùng chiều.",
      "extId": "disk_scheduling"
    },
    {
      "question": "Ví dụ cần đọc các khối sau 98, 183, 37, 122, 14, 124, 65, 67 đầu đọc tại vị trí 53, dùng thuật toán lập lịch FCFS thì đầu đọc sẽ lần lượt qua các khối có thứ tự nào sau đây:",
      "options": [
        {
          "key": "A",
          "text": "53, 37, 14, 65, 67, 98, 122, 124, 183"
        },
        {
          "key": "B",
          "text": "53, 65, 67, 98, 122, 124, 183,37,14"
        },
        {
          "key": "C",
          "text": "53, 14, 37, 65, 67, 98, 122, 124, 183"
        },
        {
          "key": "D",
          "text": "53, 98, 183, 37, 122, 14, 124, 65, 67"
        },
        {
          "key": "E",
          "text": "Câu a,b là đúng"
        },
        {
          "key": "F",
          "text": "Câu c,d là đúng"
        }
      ],
      "correct": [
        "D"
      ],
      "explanation": "Thuật toán **FCFS (First-Come, First-Served)** phục vụ các yêu cầu theo **đúng thứ tự xuất hiện trong hàng đợi** mà không sắp xếp lại:\n- Bắt đầu từ `53`, lần lượt đi qua: `98 → 183 → 37 → 122 → 14 → 124 → 65 → 67`.\n⇒ Thứ tự: **53, 98, 183, 37, 122, 14, 124, 65, 67** (chọn D).\n📌 **Kiến thức liên quan:** FCFS công bằng tuyệt đối (không bỏ đói) nhưng thường cho tổng quãng đường di chuyển đầu từ lớn nhất khi các yêu cầu nằm rải rác ngẫu nhiên.",
      "examSets": [],
      "sources": [
        "ngan_hang_414.pdf"
      ],
      "id": "Q0480",
      "chapter": 5,
      "topic": "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)",
      "multi": false,
      "hint": "FCFS lập lịch đĩa: phục vụ các yêu cầu theo đúng thứ tự xuất hiện trong hàng đợi.",
      "extId": "disk_scheduling"
    }
  ]
};
