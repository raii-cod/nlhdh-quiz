#!/usr/bin/env python3
"""Parse, verify, fix known source errors, deduplicate, classify, and export OS quiz dataset."""

import json
import math
import os
import re
import subprocess
import xml.etree.ElementTree as ET
import zipfile
from collections import Counter

NLH_ROOT = "/home/rainy/NLH-H"
QUIZ_ROOT = "/home/rainy/nlhdh-quiz"

SOURCE_PRIORITY = {
    "ThiCK.txt": 100,
    "All_DeQ.txt": 95,
    "All_DeLH_HDHcki1.txt": 90,
    "All_midtermexam_k22_k23.txt": 85,
    "Chi_Thao.txt": 80,
    "GG_Form (1).txt": 75,
    "All_DeAlbum.txt": 70,
    "HN14.docx": 65,
    "tonghop_BKHN.pdf": 60,
    "ngan_hang_414.pdf": 55,
}

CHAPTER_META = [
    {
        "id": 1,
        "code": "Chương 1",
        "title": "Tổng quan về Hệ điều hành & Phần cứng",
        "shortTitle": "Tổng quan & Phần cứng",
        "description": "Chức năng hệ điều hành (máy mở rộng & quản lý tài nguyên), chế độ kép User/Kernel, System Call & Trap, kiến trúc HĐH (Monolithic, Layered, Microkernel, Client-Server), BIOS/CMOS/MBR & phần cứng CPU/Cache/Bus.",
        "color": "#3b82f6",
    },
    {
        "id": 2,
        "code": "Chương 2",
        "title": "Tiến trình, Luồng, Lập lịch CPU & Đồng bộ",
        "shortTitle": "Tiến trình & Lập lịch",
        "description": "Tiến trình (PCB, trạng thái Running/Ready/Blocked, fork/exit), Luồng (User-level vs Kernel-level, Local/Global scheduling), thuật toán lập lịch CPU (FCFS, SJF, SRTF, RR, Priority) và đồng bộ tiến trình (Critical Section, TSL, Sleep/Wakeup, Semaphore, Mutex).",
        "color": "#8b5cf6",
    },
    {
        "id": 3,
        "code": "Chương 3",
        "title": "Bế tắc (Deadlock)",
        "shortTitle": "Bế tắc (Deadlock)",
        "description": "Định nghĩa bế tắc & đói tài nguyên (Starvation), 4 điều kiện cần của Coffman, đồ thị cấp phát tài nguyên, 4 phương pháp xử lý (Ostrich, Phát hiện & Khắc phục, Tránh bế tắc Banker, Phòng ngừa phá vỡ điều kiện).",
        "color": "#ef4444",
    },
    {
        "id": 4,
        "code": "Chương 4",
        "title": "Quản lý Bộ nhớ & Bộ nhớ ảo",
        "shortTitle": "Quản lý Bộ nhớ",
        "description": "Thanh ghi Base/Limit, Swapping, phân mảnh nội/ngoại, cấp phát động (First/Next/Best/Worst Fit), Phân trang (Page table, PT1|PT2|offset, Present/Modified/Reference bits), thay thế trang (FIFO, Optimal, NRU, Second Chance, LRU, Aging) & Phân đoạn.",
        "color": "#10b981",
    },
    {
        "id": 5,
        "code": "Chương 5",
        "title": "Quản lý Vào/Ra (I/O) & Lập lịch đĩa",
        "shortTitle": "Vào/Ra & Đĩa",
        "description": "Thiết bị Block vs Character, kỹ thuật DMA & ngắt I/O, 4 lớp phần mềm Vào/Ra, hình học đĩa cứng (C×H×S×512B), Cylinder Skew, Format mức thấp và lập lịch đầu từ (FCFS, SSTF, SCAN/Elevator, C-SCAN, LOOK).",
        "color": "#f59e0b",
    },
    {
        "id": 6,
        "code": "Chương 6",
        "title": "Hệ thống File & Thư mục",
        "shortTitle": "Hệ thống File",
        "description": "Cấu trúc File & Magic Number, cấp phát không gian (Contiguous, Linked, FAT12/16/32, I-node), giải mã bảng FAT & phần tử Root 32B, Bitmap quản lý block trống, cấu trúc thư mục cây, lệnh Linux (cd, ls, rm) và phân quyền UNIX.",
        "color": "#06b6d4",
    },
]

KNOWLEDGE_CARDS = {
    1: [
        {
            "title": "2 Chức năng cốt lõi của Hệ điều hành",
            "points": [
                "**Máy mở rộng (Extended/Virtual Machine)**: Ẩn sự phức tạp của phần cứng bên dưới (thanh ghi, ngắt, ổ đĩa vật lý...), cung cấp giao diện tiện lợi và trừu tượng hóa dễ dùng cho lập trình viên & người dùng.",
                "**Trình quản lý tài nguyên (Resource Manager)**: Phân bổ, điều phối và bảo vệ tài nguyên (CPU, RAM, thiết bị I/O, file) một cách công bằng, hiệu quả giữa các tiến trình/người dùng cạnh tranh nhau.",
            ],
        },
        {
            "title": "Chế độ kép (Dual-mode) & Lời gọi hệ thống (System Call)",
            "points": [
                "**User mode (Mode bit = 1)** vs **Kernel/Supervisor mode (Mode bit = 0)**: Chương trình người dùng chạy ở User mode không được thực thi các lệnh đặc quyền hay truy cập trực tiếp phần cứng.",
                "**Lệnh Trap (Software Interrupt)**: Để chuyển điều khiển từ User mode sang Kernel mode yêu cầu dịch vụ HĐH, tiến trình phải thực thi lệnh **trap**.",
                "**5 bước thực thi System Call** (VD: `read(fd, buffer, nbytes)`): (1) Đặt các tham số vào stack → (2) Gọi thủ tục thư viện tương ứng → (3) Thực thi lệnh **trap** chuyển sang Kernel mode → (4) Kernel xác định mã system call qua bảng dispatch và thực thi handler → (5) Quay lại User mode và trả quyền điều khiển về sau lệnh gọi.",
            ],
        },
        {
            "title": "Kiến trúc Hệ điều hành & Khởi động (BIOS / MBR)",
            "points": [
                "**Monolithic**: Toàn bộ HĐH chạy trong kernel space, hiệu năng cao nhưng khó bảo trì.",
                "**Layered (Phân lớp)**: Chia thành nhiều tầng (tầng dưới phục vụ tầng trên; ví dụ THE). Lớp **giao tiếp/tạo tập lời gọi hệ thống** nằm ngay trên lớp phần cứng/hạt nhân.",
                "**Microkernel**: Kernel chỉ giữ phần tối giản nhất (IPC, lập lịch cơ bản); driver & file server chạy ở user mode để tăng độ ổn định.",
                "**Client-Server**: Các dịch vụ (file, process, memory...) chạy như các server ở **user mode**, giao tiếp với client bằng **truyền thông điệp (message passing)** — rất phù hợp cho hệ phân tán.",
                "**Khởi động BIOS → CMOS → MBR**: BIOS chứa phần mềm I/O mức thấp (trong Flash RAM/ROM), tra danh sách thiết bị boot trong **CMOS**, đọc **Sector 0 (MBR - 512B, chữ ký cuối `55AA`)**, kiểm tra **Partition Table (4 entry × 16B = 64B)** xem phân vùng nào có cờ **Active** rồi nạp Boot Sector của phân vùng đó.",
            ],
        },
        {
            "title": "Phần cứng CPU, Cache & Phân vùng bộ nhớ tiến trình",
            "points": [
                "**Chu kỳ CPU**: **Fetch** (nạp lệnh từ bộ nhớ tại PC) → **Decode** (giải mã kiểu lệnh & toán hạng) → **Execute** (thực thi lệnh).",
                "**Superscalar CPU**: Có nhiều đơn vị thực thi song song, cho phép thực thi **nhiều chỉ lệnh trong 1 chu kỳ clock**.",
                "**Thanh ghi đặc biệt**: `PC` (trỏ lệnh kế tiếp), `IR` (chứa lệnh đang thực thi), `SP` (trỏ đỉnh Stack), `PSW` (trạng thái chương trình & mode bit).",
                "**Các đoạn bộ nhớ của tiến trình**: **Text segment** chứa mã máy thực thi (thường *read-only*, kích thước cố định); **Data segment** chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể mở rộng/swap); **Stack** (biến cục bộ, địa chỉ trả về); **Heap** (cấp phát động).",
            ],
        },
    ],
    2: [
        {
            "title": "Tiến trình (Process), PCB & Các trạng thái",
            "points": [
                "**Tiến trình** là một chương trình *đang thực hiện* (thực thể chủ động), gồm mã lệnh, dữ liệu, stack, không gian địa chỉ và **PCB (Process Control Block)**.",
                "**PCB** lưu thông tin quản lý tiến trình (PID, trạng thái, thanh ghi PC/SP, thông tin lập lịch, file đang mở, tài nguyên...). *Lưu ý*: Bản thân mã nguồn/vùng nhớ chương trình hay Bootstrap program không nằm trong PCB.",
                "**3 trạng thái cơ bản**: **Running** (đang giữ CPU; trên hệ thống 1 CPU tại 1 thời điểm tối đa có **1** tiến trình Running), **Ready** (đủ điều kiện chạy, đang chờ CPU), **Blocked/Waiting** (đang chờ I/O hoặc sự kiện). *Không có* chuyển thẳng từ Blocked → Running (phải qua Ready).",
                "**System call `fork()` & `exit()`**: `fork()` tạo tiến trình con với bản sao không gian địa chỉ riêng (chỉ dùng chung vùng shared memory nếu khai báo); gọi `n` lần `fork()` liên tiếp tạo tổng cộng **`2^n`** tiến trình (tức thêm `2^n - 1` tiến trình con mới). Kết thúc bình thường trong Linux gọi `exit()`.",
            ],
        },
        {
            "title": "Luồng (Threads): User-level vs Kernel-level",
            "points": [
                "**Tài nguyên dùng chung vs riêng**: Các thread trong cùng 1 tiến trình **dùng chung** không gian địa chỉ (Code, Data, Heap, file đang mở) và **có riêng** **Stack**, **tập thanh ghi (PC, SP)** và trạng thái thực thi.",
                "**User-level threads**: Quản lý bởi thư viện ở user space (nhanh, kernel không biết tới). Nhược điểm: nếu 1 thread gọi blocking I/O, **cả tiến trình bị block**; không tận dụng được nhiều CPU. Lập lịch theo kiểu **Local scheduling** (hết quantum của Process A mới chuyển Process B).",
                "**Kernel-level threads**: HĐH quản lý trực tiếp trong kernel. Ưu điểm: tận dụng đa nhân, 1 thread bị block không làm dừng các thread khác. Lập lịch **Global scheduling**.",
            ],
        },
        {
            "title": "Thuật toán lập lịch CPU (Scheduling)",
            "points": [
                "**FCFS (First-Come, First-Served)**: Không độc quyền/non-preemptive theo thứ tự đến. Đơn giản, không gây starvation nhưng thời gian chờ trung bình thường lớn (hiệu ứng đoàn tàu).",
                "**SJF (Shortest Job First)** & **SRTF (Shortest Remaining Time First)**: Chọn tiến trình có burst time nhỏ nhất → cho **thời gian chờ trung bình nhỏ nhất**. Nhược điểm: khó biết trước thời gian CPU burst, tiến trình dài dễ bị **đói CPU (Starvation)**.",
                "**Round Robin (RR)**: Preemptive dùng **lượng tử thời gian (quantum q)**. Mọi tiến trình đều có cơ hội chạy và kết thúc, công bằng, thời gian phản hồi tốt. Nếu `q` quá lớn → giống FCFS; `q` quá nhỏ → tốn chi phí chuyển ngữ cảnh (context switch).",
                "**Công thức tính nhanh**: Thời gian hoàn thành (Turnaround) = `Thời điểm kết thúc - Thời điểm đến`; Thời gian chờ (Waiting) = `Turnaround - Burst time`.",
            ],
        },
        {
            "title": "Giao tiếp liên tiến trình (IPC) & Đồng bộ",
            "points": [
                "**Race Condition & Critical Section (Vùng găng)**: Đoạn code truy cập tài nguyên/biến dùng chung. Nếu nhiều tiến trình vào vùng găng đồng thời sẽ gây sai lệch dữ liệu.",
                "**Giải pháp Busy Waiting (TSL / Peterson / Strict Alternation)**: Tiến trình chờ liên tục kiểm tra điều kiện → **lãng phí CPU** và có thể gây **đảo ngược ưu tiên (Priority Inversion)**.",
                "**Sleep & Wakeup**: Tiến trình chưa vào được CS sẽ bị chặn (Blocked) nhường CPU → **không lãng phí CPU** (cần tránh lost wakeup bằng Semaphore/Mutex).",
                "**Semaphore**: Biến nguyên đặc biệt (Dijkstra) có 2 loại **Binary (0/1)** và **Counting**, thao tác nguyên tử `down()/P()/wait()` và `up()/V()/signal()`. Giải quyết các bài toán kinh điển: Producer-Consumer, Dining Philosophers (5 triết gia, 5 chiếc đũa).",
            ],
        },
    ],
    3: [
        {
            "title": "4 Điều kiện cần xảy ra Bế tắc (Coffman)",
            "points": [
                "Deadlock xảy ra khi **CẢ 4** điều kiện sau đồng thời thỏa mãn:",
                "1. **Loại trừ tương hỗ (Mutual Exclusion)**: Tài nguyên găng tại một thời điểm chỉ do 1 tiến trình giữ.",
                "2. **Giữ và chờ (Hold and Wait)**: Tiến trình đang giữ ít nhất 1 tài nguyên và chờ thêm tài nguyên khác.",
                "3. **Không trưng dụng (No Preemption)**: Không thể cưỡng bức thu hồi tài nguyên đang cấp cho tiến trình.",
                "4. **Chờ đợi vòng tròn (Circular Wait)**: Tồn tại chu trình P1 chờ P2 chờ ... chờ Pn chờ P1.",
            ],
        },
        {
            "title": "4 Chiến lược xử lý Deadlock & Công thức tính nhanh",
            "points": [
                "**1. Bỏ qua (Ostrich Algorithm)**: Làm ngơ như không có bế tắc (phù hợp hệ thống ít xảy ra, tổn thất nhỏ; UNIX/Windows dùng phần nhiều).",
                "**2. Phát hiện & Khắc phục (Detection & Recovery)**: Cho phép xảy ra rồi phát hiện chu trình (đồ thị cấp phát: tiến trình là hình tròn, tài nguyên là hình vuông) và thu hồi/hủy tiến trình/rollback.",
                "**3. Dự báo & Tránh (Avoidance - Thuật toán Banker)**: Kiểm tra mỗi yêu cầu cấp phát có giữ hệ thống ở **trạng thái an toàn (Safe State)** không. Áp dụng khi xác suất nhỏ nhưng tổn thất lớn.",
                "**4. Phòng ngừa (Prevention)**: Thiết kế để **phá vỡ ít nhất 1 trong 4 điều kiện Coffman** (VD: SPOOLing phá Mutual Exclusion; yêu cầu xin toàn bộ tài nguyên một lúc phá Hold & Wait; đánh số thứ tự tài nguyên để xin tăng dần phá Circular Wait). Áp dụng khi bế tắc xuất hiện nhiều.",
                "**Công thức số tài nguyên tối thiểu không deadlock**: Có `N` tiến trình, mỗi tiến trình cần tối đa `K` đơn vị tài nguyên giống nhau → số đơn vị tối thiểu để *chắc chắn không deadlock* = **`N × (K - 1) + 1`**.",
            ],
        },
    ],
    4: [
        {
            "title": "Phân mảnh bộ nhớ & Thuật toán cấp phát động",
            "points": [
                "**Phân mảnh nội (Internal Fragmentation)**: Lãng phí *bên trong* khối đã cấp phát (do cấp khối kích thước cố định như **Phân trang - Paging**). Trang càng lớn → phân mảnh nội càng lớn.",
                "**Phân mảnh ngoài (External Fragmentation)**: Tổng dung lượng trống đủ nhưng không nằm liền kề nhau (xuất hiện ở cấp phát vùng động / **Phân đoạn - Segmentation**). Khắc phục bằng nén bộ nhớ (compaction) hoặc phân trang.",
                "**4 thuật toán cấp phát**: **First Fit** (vùng đầu tiên đủ lớn — nhanh nhất); **Next Fit** (tìm tiếp từ vị trí vừa cấp); **Best Fit** (vùng nhỏ nhất đủ lớn — tận dụng dung lượng tốt nhất nhưng dễ tạo nhiều mảnh vụn nhỏ); **Worst Fit** (vùng lớn nhất — chống tích tụ mảnh vụn nhỏ).",
            ],
        },
        {
            "title": "Bộ nhớ ảo, Phân trang & Tính địa chỉ đa cấp",
            "points": [
                "**Kích thước 1 trang (Page size)** = `2^(số bit offset)`. VD: 8KB = `2^13` B → offset = **13 bits**.",
                "**Số trang ảo** = `2^(số bit địa chỉ ảo) / kích thước trang` = `2^(V - offset)`. VD: Địa chỉ ảo 48 bit, trang 8KB (`2^13`) → `2^(48-13) = 2^35` trang ảo.",
                "**Tách địa chỉ hex bảng trang 2 mức** (VD: 32-bit = `10 bit PT1 | 10 bit PT2 | 12 bit offset`): Đổi địa chỉ hex ra 32 bit nhị phân rồi cắt đúng 10-10-12 bit từ trái sang phải (hoặc dùng 3 hex cuối làm 12 bit offset!).",
                "**Các bit quan trọng trong Page Table Entry**: **Present/Absent (P/A)** xác định trang có đang ở RAM hay gây **Page Fault**; **Modified/Dirty (M)** đánh dấu trang đã bị sửa đổi (nếu M=0 khi thay trang không cần ghi ra đĩa → **giảm thời gian thay thế trang**); **Reference (R)** đánh dấu trang vừa được đọc/ghi.",
                "**Thời gian truy xuất hiệu dụng (EAT)**: `EAT = (1 - p) × ma + p × (thời gian xử lý lỗi trang)`. Khi `p = 0`, `EAT = ma`.",
            ],
        },
        {
            "title": "Thuật toán thay thế trang (Page Replacement)",
            "points": [
                "**FIFO**: Thay trang vào bộ nhớ lâu nhất. Nhược điểm: có thể dính **nghịch lý Belady** (tăng số frame lại tăng lỗi trang).",
                "**Optimal**: Thay trang lâu được dùng lại nhất trong tương lai (lý tưởng, làm chuẩn so sánh).",
                "**NRU (Not Recently Used)**: Dùng cặp `(R, M)` phân 4 lớp ưu tiên đuổi từ thấp đến cao: **Class 0 `(0,0)` → Class 1 `(0,1)` → Class 2 `(1,0)` → Class 3 `(1,1)`**.",
                "**Second Chance (Clock)**: Cải tiến của FIFO dùng **bit R**. Kiểm tra trang đầu hàng đợi: nếu `R = 0` → thay ngay; nếu `R = 1` → đặt `R = 0`, đẩy xuống cuối hàng đợi (tha mạng) và xét trang tiếp theo.",
                "**LRU / Aging**: Thay trang lâu chưa được truy cập nhất; **Aging** dùng bit `R` dịch phải vào thanh ghi tuổi định kỳ.",
            ],
        },
    ],
    5: [
        {
            "title": "Phần cứng Vào/Ra, DMA & 4 lớp phần mềm I/O",
            "points": [
                "**Block Device** (ổ đĩa): Lưu theo block kích thước cố định, hỗ trợ **read, write, seek** ngẫu nhiên.",
                "**Character Device** (bàn phím, chuột, máy in dòng): Dòng ký tự liên tiếp, dùng **get, put**, **không có thao tác seek**.",
                "**DMA (Direct Memory Access)**: Bộ điều khiển DMA truyền khối dữ liệu trực tiếp giữa thiết bị và RAM → **giảm tải cho CPU** (chỉ ngắt CPU khi truyền xong).",
                "**4 lớp phần mềm I/O (từ dưới lên)**: (1) **Interrupt Handlers** (xử lý ngắt); (2) **Device Drivers** (nạp thanh ghi điều khiển, kiểm tra trạng thái & kết quả sát phần cứng); (3) **Device-Independent I/O Software** (giao diện chuẩn, **đặt tên, bảo vệ/kiểm tra quyền user**, định kích thước khối, **buffering**, báo lỗi); (4) **User-level I/O Software** (thư viện I/O, spooling).",
            ],
        },
        {
            "title": "Hình học đĩa cứng, Đổi CHS ↔ LBA & Thuật toán lập lịch đĩa",
            "points": [
                "**Dung lượng đĩa (Bytes)** = `Cylinders × Heads (surfaces) × Sectors/track × Bytes/sector` (hoặc `Tổng số sector toàn đĩa × Bytes/sector`). Ghi nhớ quy đổi: `1 KB = 2^10`, `1 MB = 2^20`, `1 GB = 2^30`.",
                "**Đổi địa chỉ vật lý CHS `(C, H, S)` ↔ Sector logic/tuyệt đối (LBA)**: `LBA (từ 0) = (C × Số_Head + H) × Sectors_per_track + (S - 1)` (nếu đề đánh số sector logic từ `1` thì cộng thêm `1`, tức dùng `+ S`). Chuẩn đĩa mềm 1.44MB: `2 Heads, 80 Cylinders, 18 Sectors/track`; chuẩn IDE trong bài tập: `63 Sectors/track`.",
                "**Lệnh `RECALIBRATE`** (đĩa mềm): Di chuyển đầu từ về **cylinder 0**.",
                "**Format mức thấp**: Tạo các **sector dự phòng (spare sectors)** thay thế bad sector; dung lượng khả dụng giảm ~20% vì sector dự phòng không tính vào dung lượng logic.",
                "**Lập lịch đĩa**: **FCFS** (đúng thứ tự đến); **SSTF/SSF** (chọn cylinder gần vị trí hiện tại nhất); **SCAN (Elevator)** (quét một chiều tới tận biên `0` hoặc `max-1` rồi đảo chiều); **LOOK** (giống SCAN nhưng chỉ đi tới yêu cầu xa nhất ở mỗi chiều rồi quay đầu); **C-SCAN** (quét 1 chiều tới biên `max-1`, nhảy về `0` không phục vụ lúc về, rồi quét tiếp cùng chiều).",
            ],
        },
    ],
    6: [
        {
            "title": "Cấu trúc File, Cấp phát & Bảng FAT / I-node / Bitmap",
            "points": [
                "**Magic Number**: Nằm đầu file thực thi (VD ELF: `0x7F E L F`) giúp HĐH nhận diện định dạng hợp lệ và ngăn chạy nhầm file không thực thi.",
                "**4 phương pháp cấp phát file**: **Contiguous (Liên tục)** (đọc tuần tự/ngẫu nhiên cực nhanh nhưng gây **phân mảnh ngoài**); **Linked List** (không phân mảnh ngoài, không cần bảng FAT nhưng truy cập ngẫu nhiên chậm); **FAT** (tách con trỏ vào bảng FAT trong RAM); **I-node / Bảng chỉ mục** (lưu thuộc tính file + địa chỉ block đĩa — *không* cần bảng FAT, *không* lưu tên file trong i-node, hiệu quả cho hệ thống lớn).",
                "**Thứ tự đọc dữ liệu trên hệ thống FAT**: **Root → FAT → Data** (tìm tên file ở Root để lấy cluster đầu → tra chuỗi cluster trong FAT → đọc nội dung ở Data). Hai phần tử `FAT[0]` và `FAT[1]` mô tả định dạng/trạng thái đĩa (ở FAT16: bit cao nhất `BitShutdown=1` là tắt máy chuẩn, bit kế `BitDiskError=1` là không lỗi đĩa); từ **phần tử thứ 2** trở đi ứng với các cluster dữ liệu.",
                "**Bảng FAT12 / FAT16 / FAT32**: Khác nhau ở **kích thước mỗi phần tử FAT** (12 bit = 3 chữ số hex / 16 bit / 32 bit). Trong đề thi: với block 4KB và giả thiết `2^32` cluster, dung lượng đĩa tối đa FAT32 = `2^32 × 4KB = 16 TB` (thực tế 28 bit hiệu dụng ứng với `2^28 × 4KB = 1 TB`), còn **kích thước 1 file tối đa trên FAT32 là `4 GB`** (`2^32 - 1` byte).",
                "**Bitmap**: Bit `1` = block đã dùng, bit `0` = block trống. Khi cấp phát liên tục, phải tìm đủ `k` bit `0` **liên tiếp nhau**.",
            ],
        },
        {
            "title": "Giải mã phần tử Root (32B), Partition (16B) & Hệ thống tệp Linux/UNIX",
            "points": [
                "**Phần tử Root chuẩn FAT (32 bytes)**: Byte `0..7` = Tên file (8 ASCII), Byte `8..10` = Phần mở rộng (3 ASCII), Byte `14..15` = Giờ tạo, Byte `16..17` = Ngày tạo, Byte `18..19` = Ngày truy cập cuối, Byte `22..23` = Giờ ghi cuối, Byte `24..25` = Ngày ghi cuối, Byte `26..27` = Cluster bắt đầu (2B Little-Endian), Byte `28..31` = **Kích thước file (4B Little-Endian — đảo ngược thứ tự byte trước khi đổi hệ 10)**!",
                "**Giải mã Giờ & Ngày 16-bit MS-DOS (Little-Endian)**: Đảo 2 byte rồi đổi sang 16 bit nhị phân: **Giờ (5-6-5)** = `[5 bit Giờ | 6 bit Phút | 5 bit (Giây ÷ 2)]` (nhớ nhân 2 phần giây!); **Ngày (7-4-5)** = `[7 bit (Năm − 1980) | 4 bit Tháng | 5 bit Ngày]`.",
                "**Bảng phân vùng MBR (offset `1BEh`, 4 phần tử × 16B)**: Byte đầu `80h` = phân vùng Active; CHS dùng `6 bit sector / 10 bit cylinder`; **4 byte cuối (`12..15`, Little-Endian)** lưu **tổng số sector của phân vùng**.",
                "**Đường dẫn & Phân quyền Linux/UNIX**: `/` là gốc tuyệt đối; `~` là home (`/home/userx`); `..` là thư mục cha. Tên chứa dấu cách phải đặt trong `\"...\"` hoặc escape `\\ `. Có **3 loại quyền** (`r`, `w`, `x`) cho **3 nhóm** (`Owner`, `Group`, `Others`); **UNIX/Linux phân biệt chữ hoa/thường**, MS-DOS/Windows thì không.",
            ],
        },
    ],
}

EXTENDED_TOPICS = {
    "os_intro_arch": {
        "title": "Kiến trúc, Phân loại & Nguyên lý Thiết kế Hệ điều hành",
        "points": [
            "**So sánh kiến trúc nhân thực tế**: **Monolithic** (Linux, UNIX cổ điển — chạy toàn bộ trong kernel space, tốc độ cực nhanh, hiện đại hóa nhờ nạp/gỡ *Loadable Kernel Modules `.ko`* lúc đang chạy); **Microkernel** (MINIX 3, QNX trên ô tô — chỉ giữ IPC, bộ nhớ cơ bản và lập lịch trong kernel, driver chạy ở user mode nên 1 driver sập không làm treo máy nhưng tốn chi phí truyền thông điệp); **Hybrid** (Windows NT, macOS XNU).",
            "**Hệ xử lý Song song vs Phân tán vs Thời gian thực**: **Song song (Multiprocessor / SMP)** chia sẻ chung RAM, bus và đồng hồ vật lý; **Phân tán (Distributed)** gồm nhiều máy độc lập nối mạng không chung RAM (phù hợp mô hình Client-Server / Message Passing); **Thời gian thực (RTOS)** ràng buộc *deadline* nghiêm ngặt (*Hard real-time* trong điều khiển công nghiệp/hàng không vs *Soft real-time* đa phương tiện).",
            "**5 Nguyên lý thiết kế HĐH kinh điển (giáo trình BKHN)**: *Nguyên lý Module* (ghép nối qua giao diện vào/ra chuẩn), *Phủ chức năng* (cùng 1 việc có nhiều công cụ thực hiện ở mức khác nhau), *Giá trị chuẩn / Default* (ẩn tham số phức tạp cho người dùng phổ thông), *Bảng tham số điều khiển* (không gắn cứng địa chỉ vật lý, dùng bảng cấu hình như CMOS / `config.sys`), và *Macroprocessor* (hệ thống tự sinh chương trình kênh/kịch bản rồi thực thi).",
        ],
    },
    "syscall_trap_shell": {
        "title": "Chế độ Kép (Dual-Mode), System Call, Lệnh Trap & Hệ vỏ Shell",
        "points": [
            "**Phân biệt rạch ròi 3 khái niệm hay bẫy**: **Interrupt (Ngắt cứng)** phát sinh *bất đồng bộ* từ thiết bị ngoài (timer, bàn phím, ổ đĩa); **Trap / Exception (Ngắt mềm / Ngoại lệ)** phát sinh *đồng bộ* ngay từ lệnh CPU đang chạy — gồm *System Call* (chủ động gọi HĐH), *Fault* (lỗi có thể khôi phục như Page Fault), và *Abort* (lỗi nghiêm trọng).",
            "**Hiệu năng System Call trên x86-64 hiện đại**: Thay vì ngắt mềm `INT 0x80` chậm chạp thời 32-bit, CPU hiện đại có cặp lệnh chuyên dụng `SYSCALL` / `SYSRET` nhảy thẳng vào kernel qua thanh ghi MSR. Đặc biệt, Linux còn ánh xạ vùng nhớ **`vDSO`** để các hàm đọc đồng hồ như `gettimeofday()` chạy hoàn toàn ở User mode mà không tốn chi phí trap!",
            "**Vị trí của Shell & Thư viện chuẩn (libc)**: Lập trình viên C thường gọi hàm bọc trong `glibc` (như `printf()`, `write()`) ở User mode; chính `glibc` mới nạp mã số syscall vào thanh ghi và phát lệnh `trap`. Bản thân **Shell** (`bash`, `zsh`, `PowerShell`) là chương trình hệ thống ở User mode (có thể thay thế tự do), không phải là nhân (kernel) của HĐH.",
        ],
    },
    "cpu_hw_interrupts": {
        "title": "Chu kỳ CPU, Thanh ghi, Ngắt Phần cứng & Bố cục Bộ nhớ Tiến trình",
        "points": [
            "**Pipelining vs Superscalar vs Multicore**: **Pipelining** gối đầu các công đoạn *Fetch → Decode → Execute* của các lệnh kế tiếp nhau; **Superscalar** trang bị nhiều khối thực thi (ALU/FPU) song song trong 1 nhân để hoàn tất **nhiều hơn 1 chỉ lệnh trong mỗi chu kỳ xung nhịp**; còn **Multicore** đặt nhiều nhân độc lập trên cùng một đế chip.",
            "**Cơ chế xử lý Ngắt ở mức phần cứng**: CPU chỉ kiểm tra đường tín hiệu ngắt ở **cuối mỗi chu kỳ lệnh** (đảm bảo tính nguyên tử của từng lệnh máy). Khi nhận ngắt, phần cứng tự động cất `PC` và `PSW` (trạng thái cờ + mode bit), chuyển sang Kernel mode, tra **Bảng vector ngắt** (ở IBM PC Real Mode là IVT kích thước `256 × 4B = 1KB` tại đầu RAM; ở Protected/Long Mode là `IDT`) để nhảy tới trình phục vụ ngắt **ISR**.",
            "**5 vùng nhớ chuẩn trong không gian địa chỉ tiến trình (từ thấp lên cao)**: `Text` (mã máy thực thi, chỉ đọc *read-only*, cố định, chia sẻ được) → `Initialized Data` (biến toàn cục/tĩnh có giá trị khởi tạo) → `BSS` (biến toàn cục/tĩnh chưa khởi tạo, tự điền 0) → `Heap` (cấp phát động `malloc`/`new`, nở lên trên) ↔ `Stack` (biến cục bộ, tham số hàm, địa chỉ trả về, nở xuống dưới theo thanh ghi `SP`).",
        ],
    },
    "bios_mbr_boot": {
        "title": "Quy trình Khởi động Máy tính: Từ BIOS/CMOS/MBR đến UEFI/GPT",
        "points": [
            "**Chuỗi khởi động Legacy BIOS → MBR → OS**: Bật nguồn → CPU thực thi mã **POST** của BIOS trong Flash ROM → đọc cấu hình thứ tự thiết bị khởi động từ **CMOS** (nuôi bằng pin CMOS) → nạp **Sector 0 (MBR, 512 bytes)** vào RAM (địa chỉ `0x7C00`), kiểm tra chữ ký kết thúc `0x55AA` → quét **Partition Table** (`4 phần tử × 16B = 64B` bắt đầu tại offset `1BEh`) tìm phân vùng có cờ Active (`0x80`) → nạp **Boot Sector (VBR)** của phân vùng đó để gọi OS Bootloader (`GRUB`, `Windows Boot Manager`).",
            "**Giới hạn 2TB của MBR & Sự ra đời của UEFI + GPT**: Mỗi phần tử phân vùng MBR chỉ dùng **4 byte (32-bit)** lưu tổng số sector → với sector 512B chỉ quản lý tối đa `2^32 × 512B = 2 TB` và tối đa 4 phân vùng chính. Chuẩn **UEFI + GPT** ngày nay dùng LBA 64-bit (vượt xa hàng tỷ TB), hỗ trợ 128 phân vùng chính, lưu bản sao bảng phân vùng dự phòng ở cuối đĩa và có **Secure Boot** chống bootkit.",
        ],
    },
    "process_pcb_state": {
        "title": "Tiến trình, PCB, Mô hình 5–7 Trạng thái & Chi phí Context Switch",
        "points": [
            "**Mở rộng mô hình 3 trạng thái lên 5 & 7 trạng thái**: Ngoài 3 trạng thái cốt lõi (`Running`, `Ready`, `Blocked/Waiting`), HĐH thực tế có thêm `New` (vừa tạo, chờ Long-term scheduler nạp vào RAM) và `Terminated` (đã chạy xong, chờ thu hồi PCB). Khi RAM cạn, Medium-term scheduler swap bớt tiến trình đang `Blocked` ra đĩa tạo thành trạng thái **`Blocked/Ready Suspended`**.",
            "**3 bộ lập lịch phối hợp**: **Long-term (Điều phối tác vụ / Job scheduler)** kiểm soát *bậc đa chương* (nạp từ Job pool vào Ready queue); **Medium-term** thực hiện *Swapping* ra/vào đĩa để giải phóng RAM; **Short-term (CPU scheduler)** chạy mỗi vài mili-giây chọn tiến trình `Ready` tiếp theo, còn **Dispatcher (Bộ phân phối)** thực hiện chuyển ngữ cảnh và trao quyền CPU.",
            "**Chi phí ẩn của Context Switch**: Ngoài thời gian lưu/nạp thanh ghi CPU và `PC`/`SP` vào **PCB** (trong Linux là `struct task_struct`), chi phí đắt đỏ nhất là **ô nhiễm bộ nhớ đệm** (lạnh cache L1/L2, phải flush **TLB** trừ khi CPU hỗ trợ gắn thẻ định danh không gian địa chỉ **ASID / PCID**).",
        ],
    },
    "fork_exit_zombie": {
        "title": "Vòng đời Tiến trình UNIX/Linux: fork(), Copy-on-Write, Zombie & Orphan",
        "points": [
            "**Tối ưu Copy-on-Write (CoW) khi gọi `fork()`**: Trên Linux hiện đại, `fork()` **không** chép toàn bộ RAM của cha sang con ngay lập tức! Cha và con dùng chung các khung trang vật lý nhưng được MMU đánh dấu tạm là *Read-Only*; chỉ khi một bên thực hiện lệnh `write`, lỗi bảo vệ trang mới kích hoạt kernel nhân bản riêng trang đó (nhờ vậy cặp `fork() + exec()` chạy gần như tức thì).",
            "**Giá trị trả về của `fork()` & Công thức đếm**: `fork()` trả về `0` ở tiến trình con, trả về `PID của con (> 0)` ở tiến trình cha (và `-1` nếu lỗi). Gọi `n` lệnh `fork()` nối tiếp không điều kiện tạo tổng cộng **`2^n` tiến trình** (tức sinh thêm **`2^n - 1` tiến trình con mới**).",
            "**Phân biệt Tiến trình Zombie vs Orphan**: **Zombie (ác ma)** là tiến trình con đã gọi `exit()` (đã trả hết RAM/file) nhưng tiến trình cha **chưa gọi `wait()`** để đọc mã thoát, nên mục PCB & PID vẫn nằm lại bảng tiến trình (`<defunct>`). Ngược lại, **Orphan (mồ côi)** là cha kết thúc trước khi con xong — tiến trình số 1 (`init` / `systemd`) sẽ tự động nhận nuôi và gọi `wait()` thu dọn.",
        ],
    },
    "threads_models": {
        "title": "Kiến trúc Đa luồng: User-level vs Kernel-level & Mô hình Ánh xạ",
        "points": [
            "** ranh giới Chia sẻ vs Riêng tư trong Đa luồng**: Các luồng cùng tiến trình **dùng chung** `Code (Text)`, `Data/BSS`, `Heap`, bảng `File đang mở` và tín hiệu chung; nhưng mỗi luồng **bắt buộc có riêng** `Stack` (chứa biến cục bộ của hàm luồng đó), `Program Counter (PC)`, `tập thanh ghi` và khối quản lý luồng `TCB`. Vì dùng chung không gian địa chỉ, chuyển ngữ cảnh giữa 2 luồng cùng tiến trình **không cần đổi bảng trang / flush TLB** nên nhanh hơn nhiều so với giữa 2 tiến trình.",
            "**3 mô hình ánh xạ Luồng**: **Many-to-One** (nhiều User threads ánh xạ vào 1 Kernel thread — tạo/chuyển cực nhanh ở user space nhưng 1 luồng gọi blocking I/O làm treo cả tiến trình, không chạy song song đa nhân); **One-to-One** (mỗi User thread ứng với 1 Kernel thread — Linux `pthread` dùng `clone()`, Windows — tận dụng tối đa đa nhân); **Many-to-Many (M:N)** (như *Goroutines* của ngôn ngữ Go hay Erlang: hàng trăm nghìn luồng nhẹ user-space chạy linh hoạt trên `N` luồng hệ điều hành!).",
        ],
    },
    "cpu_scheduling": {
        "title": "Chuyên sâu Lập lịch CPU: Ước lượng Burst, Quantum & Bộ lập lịch Hiện đại",
        "points": [
            "**Hiệu ứng đoàn tàu (Convoy Effect) & Đói CPU (Starvation)**: Ở **FCFS**, một tiến trình nặng tính toán (CPU-bound) đứng đầu hàng làm hàng loạt tiến trình tương tác ngắn (I/O-bound) kẹt phía sau, kéo tụt hiệu suất thiết bị. Ngược lại, **SJF / SRTF / Priority** tối ưu thời gian chờ nhưng dễ bỏ đói tiến trình dài/ưu tiên thấp — khắc phục bằng kỹ thuật **Aging (Hóa già: tăng dần độ ưu tiên theo thời gian chờ)**.",
            "**Làm sao HĐH biết trước CPU Burst cho SJF & Chọn Quantum `q` cho RR?**: HĐH không biết trước tương lai mà dự đoán CPU burst kế tiếp bằng **trung bình mũ** từ lịch sử: `τ_(n+1) = α·t_n + (1 − α)·τ_n`. Với **Round Robin**, quy tắc thực nghiệm là chọn `q` (thường `10–100ms`) sao cho **~80% các đợt CPU burst ngắn hơn `q`** để vừa phản hồi nhanh vừa giữ chi phí context switch dưới 1%.",
            "**Thực tế trên Linux & Windows**: HĐH thực tế dùng **MLFQ (Multilevel Feedback Queue)** tự động hạ mức ưu tiên tiến trình ngốn CPU và ưu tiên tiến trình I/O tương tác; trên Linux hiện đại là **CFS (Completely Fair Scheduler)** / **EEVDF** dùng cây Đỏ-Đen theo dõi thời gian chạy ảo `vruntime` để chia CPU công bằng tới từng micro-giây.",
        ],
    },
    "sync_busy_waiting": {
        "title": "Đồng bộ Tiến trình: Vùng găng, Lệnh Nguyên tử Phần cứng & Đảo ngược Ưu tiên",
        "points": [
            "**4 tiêu chuẩn bắt buộc của lời giải Miền găng (Critical Section)**: (1) *Loại trừ tương hỗ* (không quá 1 tiến trình ở trong CS); (2) *Tiến triển / Progress* (tiến trình ngoài vùng găng không được cản trở tiến trình khác vào CS — giải pháp *Luân phiên cứng dùng biến `turn`* vi phạm điều kiện này!); (3) *Chờ đợi hữu hạn / Bounded waiting* (chống đói); (4) *Không giả thiết tốc độ CPU*.",
            "**Tại sao cần lệnh nguyên tử phần cứng (`TSL`, `XCHG`, `CMPXCHG`)?**: Giải pháp phần mềm thuần túy (như Peterson) có thể chạy sai trên CPU hiện đại do *Out-of-order execution* và bộ đệm ghi (*Store buffer*) nếu thiếu *Memory Barrier*. Các lệnh phần cứng như `TSL` / `LOCK CMPXCHG` khóa dòng cache/bus để đọc-sửa-ghi trong **1 thao tác nguyên tử không thể bị xen giữa**.",
            "**Bẫy kinh điển của Busy Waiting — Priority Inversion (Đảo ngược ưu tiên)**: Khi tiến trình ưu tiên thấp `L` đang giữ khóa spinlock mà bị tiến trình ưu tiên cao `H` chiếm CPU và quay vòng chờ tích cực (`while(lock)`), `L` không bao giờ có CPU để nhả khóa → cả `H` và `L` treo cứng! (Sự cố nổi tiếng của tàu *Mars Pathfinder* năm 1997, được khắc phục bằng giao thức **Kế thừa độ ưu tiên — Priority Inheritance**).",
        ],
    },
    "semaphore_ipc": {
        "title": "Semaphore, Mutex, Monitor & Các cơ chế Giao tiếp Liên tiến trình (IPC)",
        "points": [
            "**Phân biệt Mutex vs Binary Semaphore**: **Mutex** có khái niệm *chủ sở hữu (ownership)* — chỉ đúng tiến trình/luồng đã `lock` mới có quyền `unlock` (chuyên dùng bảo vệ vùng găng). Còn **Semaphore** dùng cặp thao tác nguyên tử `P()/down()/wait()` và `V()/up()/signal()` không gắn chủ sở hữu — luồng A có thể `wait()` và luồng B gọi `signal()` để **đồng bộ thứ tự sự kiện** (VD: Producer-Consumer).",
            "**Thực tế Linux Futex (Fast Userspace Mutex)**: Thay vì lần nào khóa cũng gọi system call tốn kém, `futex` kiểm tra biến nguyên tử ngay ở User space (chỉ mất vài nano-giây nếu không có tranh chấp); chỉ khi xảy ra đụng độ thực sự mới gọi xuống kernel để `sleep` / `wakeup`!",
            "**So sánh tốc độ & Phạm vi các cơ chế IPC**: **Shared Memory (Vùng nhớ chia sẻ)** là **nhanh nhất** vì sau khi ánh xạ vào không gian địa chỉ, các tiến trình đọc/ghi thẳng tốc độ RAM mà không cần chép dữ liệu qua nhân (nhưng tự phải đồng bộ bằng Semaphore/Mutex); **Pipe** truyền dòng byte một chiều trên cùng máy; **Message Passing / Socket / RPC** chậm hơn do đóng gói và copy qua kernel/mạng nhưng hoạt động tốt trên **hệ thống phân tán**.",
        ],
    },
    "deadlock_core": {
        "title": "Bản chất Bế tắc (Deadlock), Đồ thị Cấp phát RAG & Phân biệt Livelock / Starvation",
        "points": [
            "**Quy tắc chu trình trên Đồ thị Cấp phát Tài nguyên (RAG)**: Tiến trình vẽ bằng **hình tròn**, loại tài nguyên vẽ bằng **hình vuông** (các chấm bên trong là số thực thể). Mũi tên `P → R` là *đang yêu cầu*, `R → P` là *đã cấp phát*. Lưu ý bẫy đề thi: Nếu mỗi tài nguyên chỉ có **1 thực thể**, *có chu trình ⇔ chắc chắn Deadlock*; nếu tài nguyên có **nhiều thực thể**, *có chu trình chỉ là điều kiện cần* (chưa chắc đã Deadlock!).",
            "**Phân biệt Deadlock vs Livelock vs Starvation**: **Deadlock** là tất cả tiến trình trong chu trình đều bị chặn (`Blocked`) chờ nhau vĩnh viễn; **Livelock** là các tiến trình vẫn chạy (`Running`), liên tục thay đổi trạng thái để \"nhường\" nhau nhưng không ai đi tiếp được; **Starvation (Đói)** là tiến trình ở trạng thái sẵn sàng/chờ nhưng liên tục bị các tiến trình độ ưu tiên cao hơn qua mặt.",
            "**Công thức tính nhanh số tài nguyên an toàn tuyệt đối**: Nếu có `N` tiến trình cùng dùng một loại tài nguyên mà mỗi tiến trình cần tối đa `K` đơn vị, thì chỉ cần tổng số đơn vị tài nguyên đạt **`R ≥ N × (K − 1) + 1`** (theo nguyên lý Dirichlet) thì hệ thống **chắc chắn không bao giờ xảy ra Deadlock**!",
        ],
    },
    "deadlock_handling": {
        "title": "4 Chiến lược Chống Bế tắc & Cách Linux / Windows Xử lý Thực tế",
        "points": [
            "**So sánh ngữ cảnh áp dụng 4 chiến lược**: (1) **Ostrich (Đà điểu — Bỏ qua)** khi xác suất cực hiếm và chi phí phòng tránh quá đắt; (2) **Phòng ngừa (Prevention)** phá cứng ít nhất 1 trong 4 điều kiện Coffman (áp dụng khi hệ thống dễ bế tắc); (3) **Dự báo & Tránh (Avoidance — Thuật toán Banker)** kiểm tra *Safe State* trước mỗi lần cấp (dùng khi xác suất nhỏ nhưng hậu quả/tổn thất lớn, phải biết trước nhu cầu tối đa `Max`); (4) **Phát hiện & Khắc phục** (cho phép xảy ra rồi quét đồ thị tìm chu trình để thu hồi/kill tiến trình).",
            "**4 cách phá điều kiện Coffman trong Phòng ngừa**: Phá *Mutual Exclusion* bằng **SPOOLing** (ảo hóa máy in thành hàng đợi file); phá *Hold & Wait* bằng cách bắt xin **toàn bộ tài nguyên một lần** hoặc trả hết lớp cũ trước khi xin lớp mới; phá *No Preemption* (áp dụng được cho CPU/RAM có thể lưu trạng thái, khó áp dụng cho máy in/ổ ghi); phá *Circular Wait* bằng **đánh số thứ tự toàn cục cho mọi tài nguyên** và bắt buộc mọi tiến trình xin theo chiều tăng dần!",
            "**Thực tế trong nhân Linux / Windows**: Không HĐH đa năng nào chạy Banker cho mọi tài nguyên vì không thể biết trước `Max` của ứng dụng. Thay vào đó, nhân dùng **Lock Ordering** nghiêm ngặt (Linux có công cụ `lockdep` tự động phát hiện vi phạm thứ tự khóa ngay lúc chạy) còn ứng dụng user-space áp dụng chiến lược Đà điểu.",
        ],
    },
    "memory_allocation_fit": {
        "title": "Quản lý Bộ nhớ Liên tục, Phân mảnh & Cấp phát Thực tế (Buddy / Slab)",
        "points": [
            "**Thời điểm gắn địa chỉ (Address Binding) & Tái định vị động**: Nếu gắn địa chỉ lúc *biên dịch (compile time)* hoặc *nạp (load time)*, tiến trình không thể di chuyển trong RAM. Phải nhờ phần cứng **cặp thanh ghi `Base` (tái định vị) và `Limit` (giới hạn bảo vệ)** gắn địa chỉ lúc *thực thi (execution time)*: mọi địa chỉ logic đều được cộng `Base` và kiểm tra `< Limit`, cho phép HĐH **nén bộ nhớ (Compaction)** dồn các mảnh trống rời rạc thành vùng lớn.",
            "**So sánh sâu First / Best / Worst Fit**: **First Fit** thực tế thường **nhanh nhất và hiệu quả hàng đầu**; **Best Fit** tưởng tiết kiệm nhất nhưng lại quét chậm và đẻ ra vô số *mảnh vụn cực nhỏ không ai dùng được*; **Worst Fit** cắt vào vùng lớn nhất nhưng làm mất nhanh các vùng nhớ lớn. Theo *Quy tắc 50% của Knuth*, với First Fit cứ có `N` khối đã cấp thì trung bình mất thêm `0.5 N` khối cho phân mảnh ngoài (tức lãng phí ~1/3 RAM!).",
            "**Thực tế nhân Linux dùng gì?**: Nhân Linux kết hợp **Buddy System** (chia bộ nhớ theo lũy thừa `2^k` khung trang để chống phân mảnh ngoài và gộp khối trống siêu tốc bằng phép `XOR` địa chỉ) với **SLUB/Slab Allocator** (chia sẵn từng trang thành các ô cố định cho `task_struct`, `inode`... để triệt tiêu phân mảnh nội!).",
        ],
    },
    "paging_multilevel_tlb": {
        "title": "Phân trang Đa cấp, Bảng trang Ngược & Tăng tốc Ánh xạ bằng TLB",
        "points": [
            "**Tại sao bắt buộc phải dùng Bảng trang Đa cấp hoặc Bảng trang Ngược?**: Với địa chỉ ảo 32-bit (trang 4KB → `2^20` trang), bảng trang 1 cấp tốn `4MB` *cho mỗi tiến trình*; còn ở 64-bit (48-bit ảo → `2^36` trang), bảng trang 1 cấp sẽ ngốn **hàng trăm GB RAM**! **Phân trang nhiều cấp** (x86-64 dùng 4 cấp `PML4 → PDPT → PD → PT`, hoặc 5 cấp) giúp không cần cấp phát bảng trang cho những vùng địa chỉ trống; còn **Bảng trang ngược (Inverted Page Table)** chỉ dùng đúng **1 bảng duy nhất cho toàn máy** có số dòng bằng số khung RAM vật lý (tra bằng bảng băm).",
            "**Tác động sống còn của TLB đến số lần truy cập RAM**: Với bảng trang `k` cấp, nếu **không trúng TLB (TLB miss)** CPU phải đọc RAM `k` lần để duyệt bảng trang cộng `1` lần đọc dữ liệu = **`k + 1` lần truy cập bộ nhớ** (ví dụ phân trang 1 cấp là 2 lần; phân đoạn kết hợp phân trang 1 cấp là 3 lần). Khi **TLB hit** (tỷ lệ `α` thường đạt > 98%), địa chỉ khung trang có ngay lập tức nên chỉ mất **1 lần đọc RAM**! Công thức: `EAT = α·(ε + ma) + (1 − α)·(ε + (k + 1)·ma)`.",
        ],
    },
    "page_fault_thrashing": {
        "title": "Các Bit Bảng trang (P/A, R, M, Prot), Quy trình Page Fault & Thrashing",
        "points": [
            "**Phân biệt Page Fault vs Protection Fault (Segmentation Fault)**: Khi bit **`Present/Absent = 0`**, trang hợp lệ đang nằm trên đĩa (hoặc chưa cấp khung) → MMU phát trap **Page Fault** để HĐH nạp trang vào RAM rồi chạy lại lệnh vừa lỗi. Nhưng khi `Present = 1` mà CPU cố `write` vào trang có quyền **`R-X` (Read/Execute, như Text segment)** → MMU phát **Protection Fault** (Linux gửi tín hiệu `SIGSEGV` dừng chương trình nếu vi phạm quyền!).",
            "**Major vs Minor Page Fault**: **Minor (Soft) fault** xảy ra khi trang thực chất đã nằm sẵn trong RAM (như trang chia sẻ thư viện `.so`, Page Cache hoặc Copy-on-Write) — chỉ cần nối lại PTE, không đụng tới ổ đĩa. **Major (Hard) fault** phải đọc từ ổ đĩa/swap mất hàng mili-giây (chậm gấp hàng chục nghìn lần RAM, nên trong công thức `EAT = (1 − p)·ma + p·T_fault`, xác suất lỗi trang `p` phải cực nhỏ `< 10^-6` mới không làm chậm máy).",
            "**Hiện tượng Thrashing (Trì trệ toàn cục) & Mô hình Working Set**: Khi tổng số trang đang hoạt động tích cực (**Working Set**) của các tiến trình vượt quá số khung RAM vật lý, các tiến trình liên tục cướp khung trang của nhau gây bão lỗi trang, sử dụng CPU lao dốc về 0%. Cách giải quyết chuẩn là **tạm dừng / swap hẳn một số tiến trình ra đĩa** (giảm bậc đa chương) và đảm bảo mỗi tiến trình còn lại đủ khung trang cho Working Set của nó.",
        ],
    },
    "page_replacement": {
        "title": "So sánh Chuyên sâu các Thuật toán Thay thế Trang & Nghịch lý Belady",
        "points": [
            "**Nghịch lý Belady & Thuật toán Ngăn xếp (Stack Algorithms)**: Với **FIFO**, cấp *nhiều khung trang RAM hơn* đôi khi lại gây *nhiều lỗi trang hơn* (ví dụ kinh điển chuỗi `1,2,3,4,1,2,5,1,2,3,4,5` chạy 3 khung bị 9 lỗi nhưng 4 khung bị **10 lỗi**!). Ngược lại, **LRU** và **Optimal** thuộc lớp *Stack Algorithms* (tập trang trong `k` khung luôn là tập con của `k+1` khung tại cùng thời điểm) nên **không bao giờ mắc nghịch lý Belady**.",
            "**Tại sao phần cứng không cài đặt LRU thuần túy mà dùng Clock / Aging?**: LRU chuẩn đòi hỏi cập nhật dấu thời gian hoặc đảo danh sách liên kết ở *mọi lệnh đọc/ghi bộ nhớ* — quá đắt cho phần cứng! Do đó phần cứng chỉ cung cấp 2 bit `R` (Referenced) và `M` (Modified), còn HĐH xấp xỉ LRU bằng **Second Chance / Clock** (kim đồng hồ quét vòng hạ `R: 1 → 0`), **Enhanced Second Chance / NRU** (xét cặp `(R, M)` ưu tiên đuổi `(0,0)` sạch trước `(0,1)` bẩn để khỏi tốn I/O ghi đĩa!), hoặc **Aging** (dịch phải thanh ghi tuổi cộng bit `R` ở đầu).",
            "**Thực tế nhân Linux**: Linux không dùng FIFO hay Clock đơn lẻ mà duy trì **2 danh sách LRU xấp xỉ (`Active List` và `Inactive List`)** để vừa giữ lại các trang nóng vừa chống hiện tượng quét file tuần tự một lần (*scan resistance*) đẩy mất các trang quan trọng khỏi RAM.",
        ],
    },
    "segmentation_program_struct": {
        "title": "Cấu trúc Chương trình (Tuyến tính / Overlay / Động / Module) & Phân đoạn x86",
        "points": [
            "**Tiến hóa tổ chức chương trình**: **Tuyến tính** (nạp nguyên khối liên tục → chạy nhanh nhất nhưng tốn RAM, không chia sẻ được module) → **Overlay** (lập trình viên tự chia lớp phủ tĩnh cho máy ít RAM; bộ nhớ cần = tổng module lớn nhất mỗi lớp) → **Cấu trúc động** (chỉ nạp module gốc trước, gọi tới đâu nạp tới đó) → **Phân đoạn (Segmentation)** (ánh xạ theo từng module logic `Code, Data, Stack...` bằng cặp `<s, d>`).",
            "**So sánh trực diện Phân trang (Paging) vs Phân đoạn (Segmentation)**: **Paging** chia khối kích thước bằng nhau hoàn toàn trong suốt với người lập trình, *triệt tiêu phân mảnh ngoài nhưng bị phân mảnh nội*, khó bảo vệ/chia sẻ rạch ròi từng hàm/module; **Segmentation** chia theo cấu trúc logic của chương trình với độ dài biến thiên, *rất dễ chia sẻ & phân quyền `R/W/X` theo module, không phân mảnh nội nhưng bị phân mảnh ngoài*.",
            "**Phân đoạn kết hợp Phân trang & 4 vòng bảo vệ IBM PC / x86**: Kiến trúc Intel x86 Protected Mode có **4 mức đặc quyền Ring 0 (cao nhất — Kernel) → Ring 1, 2 → Ring 3 (thấp nhất — User)**, dùng bảng mô tả đoạn (`GDT/LDT`, mỗi descriptor dài **8 bytes**) đổi địa chỉ logic sang địa chỉ tuyến tính, rồi mới đi qua **Bảng trang** ra địa chỉ vật lý (kết hợp ưu điểm bảo vệ/chia sẻ của phân đoạn với chống phân mảnh ngoài của phân trang!).",
        ],
    },
    "io_software_spool_buffer": {
        "title": "Kiến trúc 4 Lớp Phần mềm Vào/Ra, Phòng đệm (Buffering) & SPOOLing",
        "points": [
            "**Mẹo nhớ ranh giới 4 lớp phần mềm I/O (từ phần cứng lên người dùng)**: (1) **Interrupt Handlers** (đánh thức driver khi I/O xong) → (2) **Device Drivers** (lớp *duy nhất* biết chi tiết thanh ghi điều khiển của từng hãng phần cứng cụ thể) → (3) **Device-Independent I/O Software** (đặt tên thiết bị `/dev/sda`, **kiểm tra quyền truy cập của user**, cấp đệm buffering, định kích thước khối chung, báo lỗi chuẩn) → (4) **User-Space I/O Software** (thư viện `stdio` như `printf`, và daemon **SPOOLing**).",
            "**Phân biệt Buffering vs Caching vs SPOOLing**: **Buffering (Phòng đệm)** là vùng nhớ trung gian điều hòa chênh lệch tốc độ và kích thước gói dữ liệu giữa bên gửi và bên nhận (dùng *Double/Circular Buffer* để CPU tính toán song song với truyền I/O); **Caching** giữ bản sao dữ liệu trên bộ nhớ nhanh hơn để lần đọc sau không phải xuống đĩa; **SPOOLing** (*Simultaneous Peripheral Operations On-Line*) xếp các tác vụ vào hàng đợi file trên đĩa để biến thiết bị độc quyền (như máy in) thành thiết bị chia sẻ ảo cho nhiều tiến trình.",
        ],
    },
    "dma_interrupt_polling": {
        "title": "Ba Cơ chế Điều khiển Vào/Ra: Programmed I/O (Polling), Ngắt & DMA",
        "points": [
            "**So sánh sự can thiệp của CPU**: (1) **Programmed I/O (Polling / Quét dò)**: CPU tự hỏi trạng thái thiết bị liên tục và tự chép từng từ dữ liệu → khóa chặt 100% CPU; (2) **Interrupt-driven I/O**: CPU phát lệnh rồi làm việc khác, nhưng mỗi byte/word truyền xong thiết bị lại ngắt CPU để chép vào RAM → vẫn tốn hàng nghìn ngắt cho 1 khối đĩa; (3) **DMA (Direct Memory Access)**: CPU chỉ lập trình địa chỉ RAM, số byte và lệnh đọc/ghi cho chip DMA rồi rảnh tay hoàn toàn — chip DMA tự truyền cả khối lớn thẳng với RAM và **chỉ phát đúng 1 ngắt duy nhất** khi hoàn tất!",
            "**Cycle Stealing & Khi nào Polling lại thắng Interrupt?**: Khi chip DMA và CPU cùng cần bus bộ nhớ, DMA dùng cơ chế **Cycle Stealing (ăn cắp chu kỳ bus)** nhường ưu tiên truyền I/O mà chỉ làm CPU trễ nhẹ vài chu kỳ. Ngược lại, trên phần cứng siêu tốc ngày nay (card mạng `100Gbps`, ổ cứng `NVMe` hàng triệu IOPS), nếu dùng ngắt sẽ bị *bão ngắt (interrupt livelock)* nên Linux dùng chế độ lai **NAPI / io_uring polling**: có gói đầu tiên thì ngắt, sau đó chuyển sang quét dò hàng loạt!",
        ],
    },
    "disk_geometry_ssd": {
        "title": "Hình học Đĩa từ HDD (CHS/LBA, Skew, Format) & Đối chiếu với SSD Hiện đại",
        "points": [
            "**3 thành phần thời gian đọc/ghi 1 khối HDD**: `T_access = T_seek + T_rotational_latency + T_transfer`. Trong đó **Seek time** (di chuyển cần đầu từ tới đúng track/cylinder, ~3–10ms) là **lớn nhất và quyết định các thuật toán lập lịch đĩa**; tiếp đến là **Rotational latency** (độ trễ chờ đĩa quay đúng sector tới dưới đầu đọc, trung bình bằng *nửa vòng quay* `= 0.5 × 60 / RPM`); nhỏ nhất là **Transfer time**. Khi chuyển giữa 2 track kế tiếp cần đặt độ lệch **Cylinder/Track Skew** để đĩa không quay lố qua sector 0 trong lúc đầu từ đang dịch chuyển.",
            "**Format mức thấp vs Phân vùng vs Format mức cao**: **Low-level format** (tại nhà máy) kẻ khung vật lý các sector trên mặt từ, mã ECC và chừa ~20% vùng sector dự phòng (*spare sectors*) thay thế bad sector; **Partitioning** chia đĩa thành các phân vùng logic trong MBR/GPT; **High-level format** (`mkfs`, `format C:`) tạo cấu trúc hệ thống file (Boot block, bảng FAT/Inode, Bitmap, thư mục gốc) lên từng phân vùng.",
            "**Tại sao SSD (NAND Flash) thay đổi hoàn toàn cuộc chơi?**: SSD không có bộ phận cơ học nên **Seek time & Độ trễ quay = 0** (truy cập ngẫu nhiên nhanh gần bằng tuần tự, **không nên chạy chống phân mảnh Defragmentation** vì làm mòn ô nhớ vô ích!). Đổi lại, Flash không cho ghi đè trực tiếp mà phải xóa theo khối lớn (*Erase Block*), cần tầng **FTL (Flash Translation Layer)**, dàn đều độ mòn **Wear Leveling** và lệnh **TRIM**.",
        ],
    },
    "disk_scheduling": {
        "title": "So sánh các Thuật toán Lập lịch Đĩa: FCFS, SSTF, SCAN/Elevator, C-SCAN & LOOK",
        "points": [
            "**Phân biệt chính xác SCAN vs LOOK và C-SCAN vs C-LOOK**: **SCAN (Thang máy chuẩn)** cho đầu từ chạy tới tận **cylinder biên vật lý của đĩa** (`0` hoặc `Max − 1`, ví dụ `199`) rồi mới quay đầu; còn **LOOK** thông minh hơn — chỉ đi tới **yêu cầu xa nhất hiện có ở chiều đó** rồi đảo chiều ngay! Tương tự, **C-SCAN** quét một chiều tới biên `Max − 1`, nhảy thẳng về `0` (không phục vụ lúc nhảy về) rồi quét tiếp; còn **C-LOOK** nhảy từ yêu cầu lớn nhất về thẳng yêu cầu nhỏ nhất. *(Mẹo thi: một số đề tiếng Việt gọi chung biến thể dừng ở yêu cầu biên là SCAN/Elevator — hãy nhìn các đáp án xem có đi qua `0`/`199` không để chọn khớp đề!).*",
            "**Khi nào chọn thuật toán nào?**: **FCFS** công bằng nhưng quãng đường zích-zắc rất dài (chỉ tối ưu khi truy cập các khối liên tục hoặc hàng đợi rất thưa); **SSTF** tổng quãng đường ngắn nhưng dễ **bỏ đói (starvation)** các yêu cầu ở rìa xa; **SCAN / C-SCAN** loại bỏ nạn đói và rất hiệu quả khi **tải truy xuất lớn** (trong đó **C-SCAN** cho phương sai thời gian chờ đồng đều hơn SCAN).",
        ],
    },
    "fs_concepts_open": {
        "title": "Tổ chức Hệ thống Tập tin, Magic Number & Cơ chế Mở File (VFS Open-File Table)",
        "points": [
            "**Hai tầng bảng quản lý khi gọi `OPEN` trong HĐH**: Để không phải đọc lại đĩa tìm đường dẫn mỗi lần `read()`/`write()`, lời gọi `open()` duyệt thư mục một lần rồi nạp thuộc tính + vị trí khối đĩa vào RAM qua 2 bảng: (1) **Bảng File mở cục bộ của từng tiến trình** (chứa chỉ số *File Descriptor `fd`* `0, 1, 2...` và quyền mở) trỏ sang → (2) **Bảng File mở toàn hệ thống (System-wide Open-File Table)** lưu con trỏ vị trí đọc/ghi hiện hành (`file offset`) và số tiến trình đang cùng mở file đó.",
            "**Nhận diện kiểu File — Phần mở rộng vs Magic Number**: Windows dựa nhiều vào phần mở rộng (`.exe`, `.bat`), trong khi UNIX/Linux coi phần mở rộng chỉ là tên gợi nhớ và kiểm tra **Magic Number** ở những byte đầu tiên của header file (ví dụ `0x7F 'E' 'L' 'F'` cho file thực thi nhị phân ELF, `#!` `0x23 0x21` *shebang* cho script) để ngăn thực thi nhầm dữ liệu không hợp lệ và chọn đúng trình nạp (loader).",
        ],
    },
    "fs_allocation_methods": {
        "title": "Đối chiếu 4 Kỹ thuật Cấp phát File: Liên tục, Danh sách Liên kết, FAT & I-node / NTFS",
        "points": [
            "**Bảng cân đối Ưu & Nhược điểm cốt lõi**: **Cấp phát liên tục** đọc tuần tự lẫn ngẫu nhiên nhanh số 1 (rất hợp cho CD-ROM/DVD ghi 1 lần) nhưng khó mở rộng kích thước file và bị **phân mảnh ngoài**; **Danh sách liên kết (trên từng block)** xóa sạch phân mảnh ngoài nhưng đọc ngẫu nhiên khối thứ `k` phải duyệt tuần tự từ đầu, tốn vài byte mỗi block làm con trỏ và dễ đứt chuỗi nếu hỏng 1 sector.",
            "**Tại sao I-node (UNIX/ext4) và MFT (NTFS) vượt trội hơn FAT trên ổ đĩa lớn?**: **FAT** gom toàn bộ con trỏ liên kết vào 1 bảng đặt trong RAM nên truy cập ngẫu nhiên nhanh hơn DSLK thường, nhưng kích thước bảng FAT phình to tỷ lệ thuận với **dung lượng toàn ổ đĩa**! Ngược lại, **I-node (Bảng chỉ mục phân cấp)** chỉ cần nạp vào RAM i-node của *những file đang thực sự mở* (gồm 12 con trỏ trực tiếp + con trỏ gián tiếp đơn, kép, ba — hoặc cây **Extents** trên `ext4`).",
            "**Đặc sản của Windows NTFS**: Mọi thứ trên phân vùng NTFS (kể cả chính bảng quản trị và bitmap) đều được lưu như tập tin trong **MFT (Master File Table)** kèm nhật ký giao dịch (**Journaling**) chống hỏng file khi mất điện; với file rất nhỏ, toàn bộ nội dung file nằm gọn ngay trong bản ghi MFT 1KB!",
        ],
    },
    "fat_system_details": {
        "title": "Kiến trúc Sâu Hệ thống FAT12 / FAT16 / FAT32: Vùng Hệ thống, Cờ Trạng thái & Giới hạn",
        "points": [
            "**Sự thay đổi cấu trúc Vùng Hệ Thống từ FAT16 lên FAT32**: Trên đĩa cứng, sau **Master Boot (MBR)** ở đầu đĩa, mỗi phân vùng FAT bắt đầu bằng **Boot Sector (BS)** → **FAT1** → **FAT2** (bản sao dự phòng). Ở **FAT12/FAT16**, ngay sau `FAT2` là vùng thư mục gốc **`ROOT` có kích thước cố định** (nên lưu được giới hạn số file ở thư mục gốc, thông số lưu tại BS; offset kích thước FAT16 là `16h`). Lên **FAT32**, `ROOT` không còn cố định nữa mà được cấp phát động như một chuỗi cluster trong vùng Data (offset kích thước FAT32 ở BS chuyển sang `24h`), nên vùng hệ thống FAT32 chỉ gồm **`MB, BS, FAT1, FAT2`**!",
            "**Ý nghĩa các giá trị đặc biệt trong bảng FAT**: Phần tử `FAT[0]` lưu mã nhận diện loại đĩa (*Media Descriptor*, VD `F8h` cho đĩa cứng), `FAT[1]` lưu cờ trạng thái (ở FAT16 `xyztFF8`: bit cao nhất `x = BitShutdown = 1` nếu tắt máy sạch, bit kế `y = BitDiskError = 1` nếu lần chạy trước không lỗi đọc/ghi đĩa). Từ **`FAT[2]` trở đi** mới ánh xạ 1–1 với các cluster vùng Data! Giá trị `0` = cluster trống; `FF7h / FFF7h / 0FFFFFF7h` = **Bad cluster**; `FF8..FFFh / FFF8..FFFFh / 0FFFFFF8..0FFFFFFFh` = **Kết thúc file (EOC)**.",
            "**Hai giới hạn hay hỏi thi của FAT32**: Trường kích thước file trong phần tử thư mục dài đúng **32-bit (4 byte)** nên **1 file đơn lẻ trên FAT32 không thể vượt quá `4 GB − 1 byte`** (dù ổ đĩa còn trống hàng TB — muốn chép file `.iso` > 4GB phải dùng `exFAT`, `NTFS` hoặc `ext4`!).",
        ],
    },
    "root_hex_decode": {
        "title": "Cẩm nang Giải mã Hex Phần tử Root (32B), Bảng Phân vùng (16B) & Chuỗi FAT12",
        "points": [
            "**Quy tắc sống còn số 1 — Little-Endian trên x86/FAT**: Mọi trường số nhiều byte trong Root entry và Partition Table đều lưu **byte thấp đứng trước, byte cao đứng sau**! Ví dụ thấy 4 byte kích thước cuối dòng là `BD 0A 00 00` thì **phải viết ngược từng cặp byte** thành `0x00000ABD` rồi mới đổi sang thập phân (`2749B`); chỉ riêng **chuỗi ký tự ASCII tên file** (`11 byte đầu`: 8 tên + 3 đuôi) là đọc xuôi bình thường từ trái sang phải (`0x20` là dấu cách, `0xE5` ở byte đầu nghĩa là file đã bị xóa).",
            "**Sơ đồ offset nhanh 32 byte của Phần tử Root**: `[0..7]` Tên chính • `[8..10]` Phần mở rộng • `[11]` Thuộc tính (`01h` Read-only, `02h` Hidden, `04h` System, `08h` Volume label, `10h` Subdirectory, `20h` Archive, `0Fh` tên file dài LFN) • `[14..15]` Giờ tạo • `[16..17]` Ngày tạo • `[18..19]` Ngày truy cập cuối • `[20..21]` 2 byte cao cluster đầu (FAT32) • `[22..23]` Giờ sửa cuối • `[24..25]` Ngày sửa cuối • `[26..27]` 2 byte thấp cluster đầu • `[28..31]` Kích thước file (bytes).",
            "**Mẹo tách bit Giờ/Ngày & Đọc FAT12**: Sau khi đảo Little-Endian 2 byte thành số 16-bit nhị phân: **Giờ = `5-6-5`** (`Giờ [0..23] | Phút [0..59] | Giây/2 [0..29]` → **luôn nhớ nhân 2 số giây**!); **Ngày = `7-4-5`** (`Năm − 1980 | Tháng [1..12] | Ngày [1..31]`). Khi lần bảng **FAT12**, nếu đề đã tách sẵn thành từng cụm 3 chữ số hex (`FF0 FFF 006...`), chỉ việc đánh chỉ số `0, 1, 2...` từ trái qua phải rồi nhảy `i → FAT[i]` cho tới khi gặp `FF8..FFF`.",
        ],
    },
    "freespace_bitmap_linux": {
        "title": "Quản lý Khối Trống (Bitmap / DSLK), Đường dẫn Linux, Hard/Soft Link & Phân quyền",
        "points": [
            "**So sánh Bitmap (Vector bit) vs Danh sách Liên kết Quản lý Khối trống**: **Bitmap** dùng đúng `1 bit/khối` nên cực gọn, dễ tìm **cụm `k` khối trống liên tiếp** (chỉ cần tìm chuỗi từ `0` trên thanh ghi CPU), nhược điểm là phải giữ bitmap trong RAM (đĩa `D` bytes, khối `B` bytes → bitmap chiếm `D / (8 × B)` bytes). **Danh sách liên kết khối trống (Grouping)** tận dụng ngay các khối đang trống trên đĩa để chứa danh sách số hiệu khối trống khác nên gần như không tốn RAM, nhưng khó tìm vùng trống liền kề và khi đĩa gần đầy hay trống đều phải đọc/ghi khối chỉ mục.",
            "**Mở rộng Cây Thư mục UNIX/Linux — Hard Link vs Symbolic Link**: Tên file trong UNIX không nằm trong `inode` mà nằm ở **mục thư mục (` tên_file → số_inode `)**! Nhờ đó một `inode` có thể có nhiều tên gọi (**Hard Link** — xóa 1 tên thì dữ liệu vẫn còn nguyên tới khi `link_count = 0`, tạo đồ thị thư mục phi chu trình *DAG*). Còn **Symbolic/Soft Link (`ln -s`)** là một file đặc biệt chỉ lưu chuỗi đường dẫn trỏ sang tên file đích (xuyên qua được ổ đĩa/phân vùng khác, nhưng nếu xóa file gốc thì link bị gãy).",
            "**Bảng mã nhanh Quyền UNIX & Tín hiệu Tiến trình Linux**: Quyền `r=4, w=2, x=1` ghép cho 3 nhóm `User - Group - Others` (VD: `rwxr-xr--` = `754`). Với thư mục, quyền **`x` (execute)** có nghĩa là *được phép `cd` đi xuyên qua thư mục đó*! Với lệnh `kill`, nhớ các tín hiệu chuẩn: `kill -KILL` (`-9`: buộc dừng tức khắc), `kill` mặc định gửi `-TERM` (`-15`: yêu cầu đóng sạch), `kill -TSTP` / `-STOP` (tạm ngưng tiến trình), và `kill -CONT` (cho chạy tiếp).",
        ],
    },
}


def assign_extended_topic(q) -> str:
    qt = q["question"].lower()
    t = (qt + " " + " ".join(o["text"] for o in q["options"])).lower()
    ch = q["chapter"]

    if ch == 3:
        if any(k in qt for k in ["phòng ngừa", "ngân hàng", "banker", "dự báo", "tránh", "lớp giải thuật", "ngăn chặn", "chuyển lớp", "chống xếp hàng"]):
            return "deadlock_handling"
        return "deadlock_core"

    if ch == 1:
        if any(k in qt for k in ["bios", "cmos", "master boot", "mbr", "sector 0", "55aa", "partition", "chương trình mồi", "phân vùng chính"]):
            return "bios_mbr_boot"
        if any(k in qt for k in ["system call", "lời gọi hệ thống", "trap", "shell", "thông dịch"]):
            return "syscall_trap_shell"
        if any(k in qt for k in ["superscalar", "fetch", "von neumann", "thanh ghi", "ram", "text segment", "data segment", "ngắt", "isr", "sự kiện", "int 2", "bts", "seek time"]):
            return "cpu_hw_interrupts"
        return "os_intro_arch"

    if ch == 2:
        if any(k in qt for k in ["thread", "tuyến", "luồng", "tiểu trình", "multithread", "local scheduling"]):
            return "threads_models"
        if any(k in qt for k in ["fcfs", "sjf", "srtf", "round robin", "lượng tử", "quantum", "priority", "lottery", "thời gian chờ", "lập lịch", "điều phối độc quyền", "phân phối độc quyền", "chia sẻ cpu"]):
            return "cpu_scheduling"
        if any(k in qt for k in ["semaphore", "monitor", "sleep", "wakeup", "triết gia", "đường ống", "pipe", "vùng nhớ chia sẻ", "trao đổi thông tin", "hệ thống phân tán", "liên lạc trực tiếp"]):
            return "semaphore_ipc"
        if any(k in qt for k in ["test-and-set", "tsl", "turn", "cờ hiệu", "peterson", "vùng găng", "miền găng", "critical", "busy waiting", "chờ đợi tích cực", "điều độ", "đồng bộ"]):
            return "sync_busy_waiting"
        if any(k in qt for k in ["fork", "exit", "kill", "daemon", "ps", "get-process", "task manager", "kết thúc xử lí", "tiến trình con"]):
            return "fork_exit_zombie"
        return "process_pcb_state"

    if ch == 4:
        if any(k in qt for k in ["second chance", "second-chance", "cơ hội thứ hai", "nru", "lru", "fifo", "tối ưu", "optimal", "aging", "thống kê", "lfu", "nfu", "thay thế trang"]):
            return "page_replacement"
        if any(k in qt for k in ["modified", "dirty", "present", "lỗi trang", "page fault", "eat", "tăng dung lượng ram", "khung trang tối thiểu", "vượt quá số khung trang", "cấp phát khung trang", "trang ảo thứ 25"]):
            return "page_fault_thrashing"
        if any(k in qt for k in ["pt1", "pt2", "nhiều cấp", "bảng trang ngược", "48 bits", "4096 pages", "65536 khung trang", "32 khung trang", "8 trang", "2^m", "mmu", "5457", "6456", "kích thước một trang", "kích thước trang", "khối dữ liệu có kích thước cố định", "bảng quản lí trang", "chế độ phân trang"]):
            return "paging_multilevel_tlb"
        if any(k in qt for k in ["phân đoạn", "overlay", "module", "tuyến tính", "cấu trúc động", "biên tập", "privilege", "ibm pc"]):
            return "segmentation_program_struct"
        return "memory_allocation_fit"

    if ch == 5:
        if any(k in qt for k in ["sstf", "ssf", "elevator", "scan", "c-scan", "look", "fcfs", "hàng đợi", "truy xuất dữ liệu"]):
            return "disk_scheduling"
        if any(k in qt for k in ["dma", "tín hiệu từ i/o", "isr", "dịch vụ ngắt"]):
            return "dma_interrupt_polling"
        if any(k in qt for k in ["spool", "phòng đệm", "4 lớp", "lớp driver", "lớp nào", "device driver", "thiết bị character", "thiết bị block", "nhập/xuất tuần tự", "write(fd", "giao tiếp của thiết bị i/o", "nối cột a"]):
            return "io_software_spool_buffer"
        if any(k in qt for k in ["bios", "cmos"]):
            return "bios_mbr_boot"
        return "disk_geometry_ssd"

    # Chapter 6
    if any(k in qt for k in ["424f4f54", "52454144", "phần tử root", "18 bytes đầu tiên", "1beh", "bootsector", "24h", "16h"]):
        return "root_hex_decode"
    if any(k in qt for k in ["fat12", "fat16", "fat32", "phần tử fat", "bảng fat", "bitshutdown", "bitdiskerror", "vùng hệ thống", "root-fat-data", "thứ tự truy nhập", "cluster kết thúc", "bad cluster", "phần tử thứ mấy", "tập hợp các phần tử", "sector đầu tiên, track 0"]):
        return "fat_system_details"
    if any(k in qt for k in ["bitmap", "vector bit", "block free", "khối trống", "allocation unit", "cd ", "ls ", "rm ", "bash", "thư mục", "directory", "hoa, thường", "thường, hoa"]):
        return "freespace_bitmap_linux"
    if any(k in qt for k in ["cấp phát liên tục", "cách cài đặt hệ thống tập tin", "i-node", "ntfs", "mft", "defragmentation", "chống phân mảnh", "cluster"]):
        return "fs_allocation_methods"
    return "fs_concepts_open"

EMBEDDED_PAGE_TABLE = """
Bảng trang một mức (16 bit địa chỉ ảo → 15 bit địa chỉ vật lý):
Virtual page | Page frame number | P/A
0            | 010               | 1
1            | 011               | 1
2            | 100               | 1
3..14        | 000               | 0
15           | 111               | 1"""

EMBEDDED_TLB_TABLE = """
TLB (Translation Lookaside Buffer):
Valid | Virtual page | Modified | Protection | Page frame number
1     | 144          | 1        | RW         | 35
1     | 25           | 0        | R X        | 45
1     | 130          | 1        | RW         | 52
1     | 129          | 1        | RW         | 55"""

EMBEDDED_TURN_CODE = """
Mã giả (turn khởi tạo = 1):
P0: while (turn != 0); CS(); turn = 1;
P1: while (turn != 1); CS(); turn = 0;"""


def clean_ws(s: str) -> str:
    s = s.replace("\r\n", "\n").replace("\r", "\n")
    s = re.sub(r"[ \t]+", " ", s)
    return s.strip()


def norm_stem(s: str) -> str:
    s = s.lower()
    s = re.sub(r"^(?:câu|bài)\s*(?:hỏi\s*)?\d+\s*[:\.\)]*\s*", "", s)
    s = re.sub(r"^\d+[\.\)\/]\s*", "", s)
    s = re.sub(
        r"\([^)]*(?:chọn nhiều|trả lời nhiều|lựa chọn nhiều|có thể chọn nhiều|chọn tất cả|multiple)[^)]*\)",
        "",
        s,
    )
    s = re.sub(
        r"[^a-z0-9àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]+",
        " ",
        s,
    )
    return re.sub(r"\s+", " ", s).strip()


def parse_options_from_lines(lines):
    opts = []
    cur_key = None
    cur_buf = []
    q_lines = []
    started_opts = False

    processed_lines = []
    for line in lines:
        s = line.strip()
        # Split inline options whether they start at index 0 or after a stem ("1. Kích thước: a. 1 b. 2")
        inline_matches = list(re.finditer(r"(?:^|\s)([a-fA-F])[\.\)\/]\s+", s))
        if len(inline_matches) >= 2:
            first_start = inline_matches[0].start()
            if first_start > 0:
                prefix = s[:first_start].strip()
                if prefix:
                    processed_lines.append(prefix)
            for idx, m in enumerate(inline_matches):
                end = inline_matches[idx + 1].start() if idx + 1 < len(inline_matches) else len(s)
                processed_lines.append(s[m.start():end].strip())
        else:
            processed_lines.append(line)

    opt_re = re.compile(r"^\s*(?:\[\s*\]\s*)?([a-fA-F])[\.\)\/:]\s*(.*)$")
    for line in processed_lines:
        m = opt_re.match(line)
        if m:
            started_opts = True
            if cur_key is not None:
                opts.append({"key": cur_key, "text": "\n".join(cur_buf).strip()})
            cur_key = m.group(1).upper()
            cur_buf = [m.group(2).strip()]
        else:
            if not started_opts:
                q_lines.append(line.rstrip())
            else:
                if line.strip():
                    cur_buf.append(line.strip())
    if cur_key is not None:
        opts.append({"key": cur_key, "text": "\n".join(cur_buf).strip()})

    return "\n".join(q_lines).strip(), opts


def parse_answer_letters(ans_line: str, opts=None):
    s = ans_line.strip()
    s = re.sub(r"^=>\s*", "", s)
    s = re.sub(
        r"^Đáp án(?:\s*[“\"][^”\"]*[”\"])?(?:\s*\([^)]*\))?(?:\s*(?:đúng|về\s+logic|theo[^:]*))?(?:\s*\([^)]*\))?\s*[:=]?\s*",
        "",
        s,
        flags=re.I,
    ).strip()

    head = re.split(r"[\(=→]|(?:\s+-\s+)", s, maxsplit=1)[0].strip()
    head = head.rstrip(").:")
    m = re.fullmatch(r"([A-Fa-f](?:\s*(?:,|và|&|;|\+)\s*[A-Fa-f])*)", head)
    if m:
        letters = re.findall(r"[A-Fa-f]", m.group(1))
        return [x.upper() for x in letters]
    m2 = re.match(r"^([A-Fa-f])(?:\s|$|\.)", s)
    if m2 and (len(s) == 1 or s[1] in " .,:;)=("):
        return [m2.group(1).upper()]

    if opts:
        s_low = re.sub(r"\s+", " ", s.lower())
        matched = []
        for o in opts:
            o_txt = re.sub(r"\s+", " ", o["text"].lower()).strip().rstrip(".")
            if o_txt and o_txt in s_low:
                matched.append(o["key"])
        if matched:
            return matched
    return []


def split_anhtoan_blocks(text):
    lines = text.splitlines()
    blocks = []
    cur = []
    for line in lines:
        is_cau = bool(re.match(r"^\s*Câu\s+\d+[\.:\s]", line))
        is_num_paren = bool(re.match(r"^\s*\d+\)\s+", line))
        if is_num_paren and cur:
            prev_nonempty = next((l.strip() for l in reversed(cur) if l.strip()), "")
            last_was_blank = len(cur) > 0 and not cur[-1].strip()
            if not last_was_blank and (prev_nonempty.endswith(":") or re.match(r"^\d+\)\s+", prev_nonempty)):
                is_num_paren = False
        if (is_cau or is_num_paren) and cur:
            blocks.append("\n".join(cur))
            cur = [line]
        else:
            cur.append(line)
    if cur:
        blocks.append("\n".join(cur))
    return blocks


def parse_anhtoan_text(text, src_name, exam_id):
    text = text.replace("\r\n", "\n")
    blocks = split_anhtoan_blocks(text)
    results = []
    for raw in blocks:
        raw = raw.strip()
        if not re.match(r"^(?:Câu\s+\d+|\d+\))[\.:\s]", raw):
            continue
        if "chưa gửi ảnh" in raw.lower() or "không thấy phương án" in raw.lower():
            continue

        lines = raw.splitlines()
        ans_idx = None
        exp_lines = []
        body_lines = []
        in_exp = False
        ans_raw = ""
        for line in lines:
            if re.match(r"^\s*=>\s*Bạn\s+(?:chưa\s+)?chọn", line, re.I):
                continue
            if re.match(r"^\s*\((?:Ảnh bạn tick|Bạn\s+(?:khoanh|chọn))", line, re.I):
                continue
            if re.match(r"^\s*ĐỀ\s+THI\b", line, re.I):
                continue
            if re.match(r"^\s*(?:Giải thích|Lưu ý)\s*:", line, re.I):
                in_exp = True
                exp_lines.append(re.sub(r"^\s*Giải thích\s*:\s*", "", line, flags=re.I).strip())
                continue
            if in_exp:
                if re.match(r"^={3,}|^ĐỀ\s+", line.strip()):
                    break
                exp_lines.append(line.strip())
                continue
            if ans_idx is None and re.match(r"^\s*(?:=>|Đáp án)", line, re.I):
                ans_idx = 1
                ans_raw = line.strip()
                continue
            if ans_idx is not None:
                if line.strip() and not re.match(r"^={3,}|^ĐỀ\s+", line.strip()):
                    exp_lines.append(line.strip())
                continue
            body_lines.append(line)

        if not ans_raw:
            continue

        body_lines[0] = re.sub(r"^\s*(?:Câu\s+\d+|\d+\))[\.:\s]*", "", body_lines[0]).strip()
        q_text, opts = parse_options_from_lines(body_lines)

        if not opts and re.search(r"^\s*(?:=>\s*)?Đáp án:\s*(Đúng|Sai)\s*$", ans_raw, re.I):
            opts = [{"key": "A", "text": "Đúng"}, {"key": "B", "text": "Sai"}]
            correct = ["A"] if "đúng" in ans_raw.lower() else ["B"]
        else:
            if not opts:
                cb_lines = [l for l in body_lines if re.match(r"^\s*\[\s*\]\s+", l)]
                if len(cb_lines) >= 2:
                    stem_lines = [l for l in body_lines if not re.match(r"^\s*\[\s*\]\s+", l)]
                    q_text = "\n".join(stem_lines).strip()
                    letters = "ABCDEF"
                    opts = [{"key": letters[i], "text": re.sub(r"^\s*\[\s*\]\s*", "", l).strip()} for i, l in enumerate(cb_lines)]
            correct = parse_answer_letters(ans_raw, opts)

        if not q_text or len(opts) < 2 or not correct:
            continue
        opt_keys = {o["key"] for o in opts}
        if not all(k in opt_keys for k in correct):
            continue

        correct = list(dict.fromkeys(correct))
        results.append({
            "question": q_text,
            "options": opts,
            "correct": correct,
            "explanation": "\n".join(x for x in exp_lines if x).strip(),
            "source": src_name,
            "examSet": exam_id,
        })
    return results


def parse_hn14_docx(path):
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    paras = []
    for p in root.findall(".//w:p", ns):
        parts = []
        hl = False
        cols = set()
        for r in p.findall(".//w:r", ns):
            rPr = r.find("w:rPr", ns)
            is_sup = False
            if rPr is not None:
                h = rPr.find("w:highlight", ns)
                if h is not None and h.attrib.get("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val", "") == "yellow":
                    hl = True
                c = rPr.find("w:color", ns)
                if c is not None:
                    v = c.attrib.get("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val", "").upper()
                    if v and v not in ("000000", "AUTO", "FFFFFF"):
                        cols.add(v)
                va = rPr.find("w:vertAlign", ns)
                if va is not None and va.attrib.get("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val") == "superscript":
                    is_sup = True
            t_txt = "".join(t.text or "" for t in r.findall(".//w:t", ns))
            if t_txt:
                parts.append(("^" + t_txt) if (is_sup and t_txt.strip()) else t_txt)
        txt = "".join(parts).strip()
        if txt:
            paras.append((txt, hl, cols))

    results = []
    cur = None
    for txt, hl, cols in paras:
        if re.match(r"^Câu\s+\d+\.\s*$", txt):
            break
        m_q = re.match(r"^Câu\s+\d+\s*[:\.]\s*(.+)$", txt)
        if m_q:
            if cur:
                results.append(cur)
            cur = {"q_lines": [m_q.group(1).strip()], "opts": [], "correct": [], "exp": []}
            continue
        if not cur:
            continue
        m_opt = re.match(r"^([A-Fa-f])[\.\)]\s*(.+)$", txt)
        if m_opt:
            key = m_opt.group(1).upper()
            if key not in {o["key"] for o in cur["opts"]}:
                cur["opts"].append({"key": key, "text": m_opt.group(2).strip()})
                if "FF0000" in cols or (hl and cols):
                    cur["correct"].append(key)
        else:
            if not cur["opts"]:
                cur["q_lines"].append(txt)
            elif not re.match(r"^ĐỀ\s+THI\b", txt, re.I):
                cur["exp"].append(txt)
    if cur:
        results.append(cur)

    clean = []
    for item in results:
        q_txt = "\n".join(item["q_lines"]).strip()
        # Skip HN14's buggy duplicate bitmap question (Q0023/Q0086/Q0196 already cover it accurately)
        if "bitmap" in q_txt.lower() and "1000 0000 0000 0000 0000" in q_txt:
            continue
        if len(item["opts"]) >= 2 and item["correct"]:
            clean.append({
                "question": q_txt,
                "options": item["opts"],
                "correct": list(dict.fromkeys(item["correct"])),
                "explanation": "\n".join(item["exp"]).strip(),
                "source": "HN14.docx",
                "examSet": None,
            })
    return clean


def parse_tonghop_pdf(path):
    out = subprocess.check_output(["pdftotext", "-layout", path, "-"], stderr=subprocess.DEVNULL).decode("utf-8", errors="replace")
    if "ĐÁP ÁN" not in out:
        return []
    body, key_part = out.split("ĐÁP ÁN", 1)

    ans_map = {}
    for line in key_part.splitlines():
        for m in re.finditer(r"\b(\d{1,3})\s+([a-e](?!\d)|\d[a-e](?:\s+\d[a-e])*)", line):
            qnum = int(m.group(1))
            val = m.group(2).strip()
            if 1 <= qnum <= 180:
                if re.fullmatch(r"[a-e]", val):
                    ans_map[qnum] = val.upper()
                else:
                    subs = dict(re.findall(r"(\d+)([a-e])", val))
                    ans_map[qnum] = {int(k): v.upper() for k, v in subs.items()}
    if isinstance(ans_map.get(133), dict):
        ans_map[133].update({5: "C", 6: "B", 7: "C", 8: "A"})

    body = body.replace("\x0c", "\n")
    # CRITICAL FIX: Top-level questions start at column 0..2 ("^\s{0,2}\d{1,3}\.\s"),
    # while sub-questions inside 108 and 133 are indented 4 spaces ("    1. ")!
    q_blocks = re.split(r"\n(?=\s{0,2}\d{1,3}\.\s)", "\n" + body)
    results = []
    for blk in q_blocks:
        blk = blk.strip()
        m = re.match(r"^(\d{1,3})\.\s*(.*)$", blk, re.S)
        if not m:
            continue
        qnum = int(m.group(1))
        if qnum not in ans_map:
            continue
        rest = m.group(2)
        ans = ans_map[qnum]

        if isinstance(ans, dict):
            # Sub-questions (108 & 133) with shared Root hex dump
            sub_parts = re.split(r"\n(?=\s+\d+\.\s)", rest)
            stem = "\n".join(clean_ws(l) for l in sub_parts[0].splitlines() if l.strip())
            for sp in sub_parts[1:]:
                sm = re.match(r"^\s*(\d+)\.\s*(.*)$", sp.strip(), re.S)
                if not sm:
                    continue
                snum = int(sm.group(1))
                if snum not in ans:
                    continue
                q_lines = [clean_ws(l) for l in sm.group(2).splitlines() if l.strip()]
                q_text, opts = parse_options_from_lines(q_lines)
                opts.sort(key=lambda o: o["key"])
                if opts and any(o["key"] == ans[snum] for o in opts):
                    results.append({
                        "question": f"{stem}\n→ {q_text}",
                        "options": opts,
                        "correct": [ans[snum]],
                        "explanation": "",
                        "source": "tonghop_BKHN.pdf",
                        "examSet": None,
                    })
            continue

        expanded_lines = []
        for idx, raw_line in enumerate(blk.splitlines()):
            if idx == 0:
                raw_line = re.sub(r"^\s*\d{1,3}\.\s*", "", raw_line)
            s = raw_line.strip()
            if not s:
                continue
            parts = re.split(r"\s{3,}(?=[a-f][\.\)]\s)", s)
            expanded_lines.extend(parts)

        q_text, opts = parse_options_from_lines(expanded_lines)
        opts.sort(key=lambda o: o["key"])
        if not q_text or len(opts) < 2:
            continue
        if not any(o["key"] == ans for o in opts):
            continue
        results.append({
            "question": q_text,
            "options": opts,
            "correct": [ans],
            "explanation": "",
            "source": "tonghop_BKHN.pdf",
            "examSet": None,
        })
    return results


def parse_ngan_hang_pdf(path):
    out = subprocess.check_output(["pdftotext", path, "-"], stderr=subprocess.DEVNULL).decode("utf-8", errors="replace")
    cleaned = []
    for l in out.splitlines():
        if any(x in l for x in ["ductrong90ictu", "BeautifulLife", "Contact information"]):
            continue
        if re.match(r"^\s*\d+\s*\|\s*$", l):
            continue
        # Strip inline page watermark fragments like "1 | Mhệi cđiều h a lhành e K i có n"
        l = re.sub(r"\d+\s*\|\s*M\s*h\s*ệ\s*i\s*c\s*điều\s*h\s*a\s*l\s*hành\s*e\s*K\s*i\s*c\s*ó\s*n", "Ở hệ điều hành có", l)
        l = re.sub(r"\d+\s*\|\s*M\s*i\s*c\s*h\s*a\s*l\s*e\s*K\s*i\s*n\s*g?", "", l)
        cleaned.append(l)
    text = "\n".join(cleaned)
    text = re.sub(r"\n\s*g\s*\n", "\n", text)

    blocks = re.split(r"\n(?=\s*\d{1,2}\/\s*)", "\n" + text)
    results = []
    for blk in blocks:
        blk = blk.strip()
        m = re.match(r"^\d{1,2}\/\s*(.*)$", blk, re.S)
        if not m:
            continue
        m_ans = re.search(r"(?im)^\s*Đáp án\s*:\s*([a-f])\b", blk)
        if not m_ans:
            continue
        ans = m_ans.group(1).upper()
        body = blk[:m_ans.start()]
        body = re.sub(r"^\d{1,2}\/\s*", "", body).strip()
        body = re.sub(r"\nChương\s+\d+.*$", "", body, flags=re.S)
        q_text, opts = parse_options_from_lines(body.splitlines())
        q_text = re.sub(r"\s*\n\s*", " ", q_text).strip()
        if q_text and len(opts) >= 2:
            results.append({
                "question": q_text,
                "options": opts,
                "correct": [ans],
                "explanation": "",
                "source": "ngan_hang_414.pdf",
                "examSet": None,
            })
    return results


def sanitize_and_fix_question(q):
    """Fix verified typos, broken options, wrong answer keys, and missing tables."""
    qt = q["question"]
    qt_low = qt.lower()
    all_low = (qt + " " + " ".join(o["text"] for o in q["options"])).lower()

    # 1. Remove defective/broken questions from ngan_hang_414.pdf
    if "ngan_hang_414.pdf" in q.get("sources", []) or q.get("source") == "ngan_hang_414.pdf":
        # Q0419: all A-D are true, key 'd' makes no sense
        if "tiến trình xử lí tín hiệu theo cách riêng" in all_low:
            return None
        # Q0436: First-fit/Best-fit/Worst-fit marked "Không câu nào đúng"
        if "thuật toán chọn đoạn trống để thoã mãn" in qt_low:
            return None
        # Q0439: wrong STBR+s+d segmentation formula
        if "thanh ghi nền stbr" in qt_low:
            return None

        # Clean inline PDF watermark in Q0402
        if "cấu trúc phân lớp, tập hợp các lời gọi hệ thống" in qt_low:
            q["question"] = "Ở hệ điều hành có cấu trúc phân lớp, tập hợp các lời gọi hệ thống được tạo ra bởi:"
            qt = q["question"]
            qt_low = qt.lower()

        # Fix Q0400: parallel/multiprocessor system
        if "loại có nhiều bộ xử lí cùng chia sẽ hệ thống đường truyền" in qt_low:
            q["correct"] = ["C"]
            q["explanation"] = "Hệ thống xử lý song song (Multiprocessor/Tightly-coupled) có nhiều CPU dùng chung bus, đồng hồ, bộ nhớ và thiết bị ngoại vi. (Đáp án E 'Thời gian thực' trong tài liệu gốc bị nhầm)."

        # Fix Q0421: distributed system incompatible IPC
        if "không thể áp dụng hiệu quả trong hệ thống phân tán" in qt_low:
            for o in q["options"]:
                if o["key"] == "E":
                    o["text"] = "Câu a,b là đúng"
            q["correct"] = ["E"]
            q["explanation"] = "Đường ống (Pipe) và Vùng nhớ chia sẻ (Shared memory) đòi hỏi bộ nhớ/nhân dùng chung trên cùng máy nên không áp dụng hiệu quả cho hệ phân tán; Message passing và Socket mới dùng cho hệ phân tán."

        # Fix Q0435: Base-Limit allows relocation after load
        if "mô hình nào cho phép di chuyển tiến trình trong bộ nhớ sau khi nạp" in qt_low:
            q["correct"] = ["B"]
            q["explanation"] = "Mô hình Base-Limit cho phép tái định vị động (di chuyển tiến trình trong RAM sau khi nạp) chỉ bằng cách cập nhật giá trị thanh ghi Base."

        # Fix Q0443: high (m-n) bits are page number, low n bits are offset -> C IS correct
        if "kích thước không gian địa chỉ là 2m kích thước trang là 2n" in qt_low:
            q["question"] = "Trong kĩ thuật phân trang, nếu kích thước không gian địa chỉ là 2^m, kích thước trang là 2^n, câu nào sau đây phát biểu chính xác:"
            for o in q["options"]:
                o["text"] = o["text"].replace("2m", "2^m").replace("2n", "2^n")
            q["correct"] = ["C"]
            q["explanation"] = "Không gian 2^m cần m bit địa chỉ; mỗi trang 2^n cần n bit thấp cho offset; m − n bit cao còn lại biểu diễn số hiệu trang."

        # Fix Q0442: Best-fit typo 426K->300K -> 426K->600K (only option C had 212K->300K; keep B distinct!)
        if "600k, 500k, 200k, 300k" in qt_low and "best-fit" in qt_low:
            for o in q["options"]:
                if o["key"] == "C" and "426k->300k" in o["text"].lower():
                    o["text"] = "212K->300K, 417K->500K, 112K->200K, 426K->600K"
            q["correct"] = ["C"]
            q["explanation"] = "Best-fit chọn vùng trống nhỏ nhất đủ chứa: 212K→300K, 417K→500K, 112K→200K, 426K→600K."

        # Fix Q0451: EAT = (1-p)*ma + p*(swapin+swapout)
        if "gọi p là xác suất xảy ra 1 lỗi trang" in qt_low:
            for o in q["options"]:
                if o["key"] == "B" and "swapout+swapout" in o["text"].lower():
                    o["text"] = "EAT= (1-p)*ma + p*(swapin+swapout);"
            q["correct"] = ["B"]
            q["explanation"] = "Công thức Effective Access Time (Silberschatz): EAT = (1 − p)×ma + p×(page_fault_time). Khi xảy ra lỗi trang (xác suất p) tốn thời gian hoán chuyển trang (swapout + swapin); bản PDF gốc gõ nhầm lặp 'swapout+swapout'."

        # Fix Q0457: clean leaked table digits from D option
        if "7,0,1,2,0,3" in qt_low:
            for o in q["options"]:
                if o["key"] == "D":
                    o["text"] = "Không câu nào đúng"

        # Fix Q0463: UNIX is case-sensitive, MS-DOS & Windows are not
        if "phân biệt chữ thường, hoa đối với tập tin" in qt_low:
            q["correct"] = ["B"]
            q["explanation"] = "Hệ điều hành UNIX/Linux phân biệt chữ hoa và chữ thường trong tên tập tin; MS-DOS và Windows thì không phân biệt."

        # Fix Q0466: typo "liên tục" -> "không liên tục"
        if "không bị lãng phí do phân mảnh ngoại vi, không cần dùng bảng fat" in qt_low:
            for o in q["options"]:
                if o["key"] == "B":
                    o["text"] = "Cấp phát không liên tục dùng danh sách liên kết"

        # Fix Q0470: duplicate B key
        if "sector đầu tiên, track 0, side 0 đối với đĩa cứng" in qt_low:
            q["options"] = [
                {"key": "A", "text": "Boot sector"},
                {"key": "B", "text": "Bảng partition (MBR)"},
                {"key": "C", "text": "Bảng FAT"},
                {"key": "D", "text": "Dữ liệu thường"},
            ]
            q["correct"] = ["B"]

        # Fix Q0478: duplicate C key
        if "count = write(fd,buffer,nbytes)" in qt_low:
            for idx, o in enumerate(q["options"]):
                if idx == 3 and o["key"] == "C":
                    o["key"] = "D"

        # Fix Q0483/Q0484/Q0485: missing 124 typo in 98,183,37,122,14,122,65,67
        if "98,183,37,122,14,122,65,67" in qt_low:
            q["question"] = qt.replace("98,183,37,122,14,122,65,67", "98, 183, 37, 122, 14, 124, 65, 67")

    # 2. Fix Q0121 (All_midtermexam): Kernel multithreading benefits per Slide 30 Ch2 (A, B, C; D is a disadvantage!)
    if "lợi ích của multithread trong kernel" in qt_low:
        q["correct"] = ["A", "B", "C"]
        q["explanation"] = (
            "Theo Slide 30 Chương 2 (Tiến trình & Luồng): Đa luồng mức kernel do HĐH quản lý trực tiếp (C), "
            "tận dụng tốt kiến trúc đa bộ xử lý (B), và khi một luồng bị chặn sẽ không làm các luồng khác bị chặn (A). "
            "Việc khởi tạo và quản lý luồng kernel tốn kém/chậm hơn user thread nên D không phải lợi ích."
        )

    # 3. Fix Q0093 (All_DeLH_HDHcki1.txt Câu 43): 16384 sector/toàn bộ đĩa -> 8MB (D)
    if "16384 sector/toàn bộ đĩa" in qt_low:
        q["correct"] = ["D"]
        q["explanation"] = "Đề bài ghi rõ 16384 sector trên *toàn bộ đĩa* (không phải mỗi head/side). Do đó dung lượng = 16384 × 512 byte = 8,388,608 byte = 8 MB."

    # 4. Clean Q0106 meta tag
    if "(đã sửa để khớp đáp án)" in qt_low:
        q["question"] = re.sub(r"^\(ĐÃ SỬA để khớp đáp án\)\s*", "", q["question"], flags=re.I).strip()

    # 5. Fix Q0186 (GG_Form): Cylinder 15 typo -> Cylinder 8 so 293 matches (8*2+0)*18+5 = 293
    if "cylinder 15, head 0, sector 5" in qt_low and "293" in " ".join(o["text"] for o in q["options"]):
        q["question"] = qt.replace("Cylinder 15", "Cylinder 8")
        q["explanation"] = "Số sector mỗi cylinder = 2 heads × 18 sectors/track = 36. Địa chỉ (C=8, H=0, S=5) ứng với sector logic (đánh số từ 1) = (8 × 2 + 0) × 18 + 5 = 293."

    # 6. Fix Q0169 (GG_Form): fork(); fork() answer 3 vs 4
    if "fork();" in qt_low and "tạo ra bao nhiêu tiến trình" in qt_low and q["correct"] == ["C"]:
        if any(o["key"] == "C" and o["text"].strip() == "3" for o in q["options"]):
            q["question"] = qt.replace(
                "tạo ra bao nhiêu tiến trình?",
                "tạo thêm bao nhiêu tiến trình con mới (không tính tiến trình cha ban đầu)?",
            )
            q["explanation"] = "2 lệnh fork() liên tiếp tạo tổng cộng 2^2 = 4 tiến trình (gồm 1 tiến trình cha ban đầu và 3 tiến trình con mới được sinh ra)."

    # 7. Fix Q0184 (GG_Form): duplicate/typo option C
    if "trông tin theo dãy các ký tự" in all_low:
        for o in q["options"]:
            if "trông tin" in o["text"].lower():
                o["text"] = "Không có bất cứ thao tác tìm kiếm (seek) nào"

    # 8. Embed missing Page Table / TLB / Turn code for self-contained questions
    if "1001 0000 0000 0100" in qt_low and "virtual page" not in qt_low:
        q["question"] = qt + "\n" + EMBEDDED_PAGE_TABLE
    if "trang ảo thứ 25" in qt_low and "valid" not in qt_low and "protection = r x" not in qt_low:
        q["question"] = qt + "\n" + EMBEDDED_TLB_TABLE
    if "được mô tả như hình" in qt_low and "turn = 0" in qt_low and "while" not in qt_low:
        q["question"] = qt + "\n" + EMBEDDED_TURN_CODE

    # 9. Add explanatory note for Q0379 (tonghop Q161: 23.0 ms exact vs 25.33 BKHN key)
    if "37" in qt and "20" in qt and "14" in qt and "25.33" in " ".join(o["text"] for o in q["options"]):
        q["explanation"] = "Lưu ý tính chuẩn theo công thức Waiting = Turnaround − Burst: P1(3..23, 43..60) chờ 20 ms; P2(23..43) chờ 13 ms; P3(60..74) chờ 36 ms → TB = 23.0 ms. Theo đáp án gốc bộ đề BKHN chọn D (25.33 ms, do tính P2 từ t=3)."

    # 10. Clarify Q0048/Q0218 contiguous allocation CD-ROM nuance & Q0223 HN14 LRU sequence
    if "cấp phát liên tục" in qt_low and "cd-rom" in all_low:
        q["explanation"] = (
            "Theo bộ đề ôn thi (All_DeQ, HN14, Hn33), đáp án được chọn là C (trong ngữ cảnh CD-ROM chỉ đọc, chiều dài cố định nên không bị phân mảnh). "
            "Lưu ý lý thuyết tổng quát: trên ổ đĩa ghi/xóa nhiều lần, cấp phát liên tục CÓ thể gây phân mảnh ngoài khi tạo/xóa file."
        )
    if "1, 2, 4, 5, 2, 4" in qt_low and "lru" in qt_low:
        q["explanation"] = (
            "Với 3 khung trang, nạp sẵn 1, 2: khi nạp mới 4 (lỗi), 5 (lỗi) cộng với 2 lần nạp ban đầu (1, 2) tổng là 4 lỗi trang "
            "(lưu ý nguồn HN14.docx gõ thiếu ', 1, 2' trước ', 4' so với bản đầy đủ 1, 2, 4, 5, 2, 1, 2, 4)."
        )

    # 11. Clean minor typo "Lệnh bảo vệ trang tính ra" -> "sinh ra"
    for o in q["options"]:
        if "bảo vệ trang tính ra" in o["text"].lower():
            o["text"] = o["text"].replace("tính ra", "sinh ra")

    # 12. Standardize user-mode -> OS service transition to "một lệnh trap" across all variants
    if "chuyển điều khiển sang" in qt_low and ("dịch vụ" in qt_low or "system service" in qt_low):
        trap_opt = next((o for o in q["options"] if "lệnh trap" in o["text"].lower() and "ngắt hoặc" not in o["text"].lower()), None)
        if trap_opt:
            q["correct"] = [trap_opt["key"]]
            q["explanation"] = (
                "Khi tiến trình ở User mode chủ động gọi dịch vụ của HĐH (system call), CPU phải thực thi "
                "lệnh `trap` (ngắt mềm / software interrupt) để chuyển sang Kernel mode một cách đồng bộ. "
                "(Ngắt cứng `interrupt` phát sinh bất đồng bộ từ thiết bị I/O hoặc timer, không phải lệnh do tiến trình gọi dịch vụ thực thi)."
            )

    # 13. First-principles OS audit fixes & textbook vs course-note clarifications
    if "tuyến (thread) là gì" in qt_low:
        q["correct"] = ["A"]
        q["explanation"] = (
            "Theo giáo trình Silberschatz (Chương 4): Thread là đơn vị xử lý cơ bản của CPU, gồm thread ID, "
            "con trỏ lệnh (PC), tập thanh ghi và stack riêng; đồng thời chia sẻ vùng code/data/file với các thread cùng tiến trình. "
            "(Lưu ý: PDF tổng hợp BKHN in nhầm đáp án B không đầy đủ)."
        )

    if "xoá thư mục tên" in qt_low and "operating system" in qt_low:
        valid_bash = [
            o["key"] for o in q["options"]
            if o["text"].strip() in ('rm -r "Operating System"', 'rm -r Operating\\ System')
        ]
        if len(valid_bash) > 1:
            q["correct"] = valid_bash
            q["explanation"] = (
                "Trong Bash, tên thư mục có dấu cách bắt buộc phải bọc trong ngoặc kép (`\"Operating System\"`) "
                "hoặc escape dấu cách bằng dấu gạch chéo ngược (`Operating\\ System`). Cả A và D đều hợp lệ."
            )

    if "allocation unit = 4 byte" in qt_low and "32n" in qt_low:
        q["explanation"] = (
            "1 allocation unit = 4 byte = 32 bit được đại diện bởi 1 bit trong bitmap → kích thước bitmap chiếm 1/32 tổng bộ nhớ. "
            "(Nếu bộ nhớ 32n bit thì có n đơn vị cấp phát nên bitmap dài n bit = 1/32 bộ nhớ; phương án B '1/32 n' trong đề gốc là cách viết rút gọn '1/32 bộ nhớ')."
        )

    if "trong linux, system call nào sau sẽ được gọi" in qt_low and qt.startswith("…"):
        q["question"] = (
            "Sau khi một tiến trình được khởi tạo, bắt đầu được lập lịch và thực hiện công việc của nó, ngay sau đó nó sẽ kết thúc. "
            "Hầu hết các tiến trình kết thúc vì đã hoàn tất công việc. Nếu một chương trình đang sử dụng compiler, compiler thực hiện xong việc compile, "
            "tiếp theo compiler thực hiện một system call để báo cho hệ điều hành biết rằng nó đã thực hiện xong. "
            "Trong Linux, system call nào sau sẽ được gọi?"
        )
        qt = q["question"]
        qt_low = qt.lower()
        q["explanation"] = (
            "Khi tiến trình hoàn tất công việc bình thường trong Linux/UNIX, nó gọi system call `exit` (`_exit` / `exit_group`) để thông báo cho HĐH thu hồi tài nguyên "
            "(phân biệt với `ExitProcess` là Win32 API trên Windows, còn `kill` dùng để gửi tín hiệu tới tiến trình)."
        )

    if qt_low.startswith("shell là") and "shell là gì" not in qt_low:
        sw_opt = next((o for o in q["options"] if "software" in o["text"].lower() or "phần mềm" in o["text"].lower()), None)
        if sw_opt:
            q["correct"] = [sw_opt["key"]]
        q["explanation"] = (
            "Theo giáo trình gốc của câu hỏi này — Tanenbaum (*Modern Operating Systems*, Chương 1, trang 2, đoạn 2): "
            "HĐH là phần chạy ở kernel mode, còn **Shell (hay GUI) là phần mềm hệ thống ở user mode cung cấp giao diện cho người dùng** chứ không nằm trong nhân HĐH "
            "(*'a piece of software that essentially provides an interface for users'* → chọn đáp án có `software`). "
            "(Lưu ý: một số bản chép đề giữa kỳ từng khoanh nhầm 'một phần của HĐH' do Slide tổng hợp liệt kê Hệ vỏ vào các thành phần đi kèm HĐH)."
        )

    if "lỗi trang (page fault) xảy ra khi con trỏ tham chiếu" in qt_low:
        q["explanation"] = (
            "**Lỗi trang (Page Fault)** xảy ra khi CPU tham chiếu tới một trang ảo hợp lệ nhưng trang đó **hiện chưa được nạp vào bộ nhớ chính (RAM)** (`bit Present/Absent = 0`, dữ liệu đang nằm trên đĩa cứng/swap). "
            "Cần phân biệt rõ: *'Không nằm trên thiết bị lưu trữ'* là bẫy đánh tráo giữa ổ đĩa với RAM; còn *'Vượt quá phạm vi bộ nhớ cấp phát'* gây lỗi bảo vệ bộ nhớ (**Segmentation Fault / Protection Fault**), không phải Page Fault thông thường."
        )

    if "quản lý sự giao tiếp của thiết bị i/o và cpu" in qt_low:
        q["explanation"] = (
            "**Trình điều khiển thiết bị (Device Driver)** là thành phần trung gian trực tiếp phiên dịch và điều phối giao tiếp giữa phần cứng thiết bị I/O cụ thể với CPU / nhân hệ điều hành."
        )

    if "phát biểu nào sau đây về bios là đúng? (chọn đáp án đúng nhất)" in qt_low and len(q["correct"]) > 1:
        q["question"] = qt.replace("(chọn đáp án đúng nhất)", "(chọn nhiều đáp án)")
        qt = q["question"]
        qt_low = qt.lower()

    if "4 threads" in qt_low and "3 threads" in qt_low and "local scheduling" in qt_low:
        q["explanation"] = (
            "Với **Local scheduling** (lập lịch cục bộ cho user-level threads), kernel cấp cả lượng tử `50ms` cho một tiến trình; thư viện thread bên trong tiến trình đó mới chia tiếp mỗi đợt `10ms/CPU burst` (tức **5 lượt thread liên tiếp thuộc cùng 1 tiến trình** trước khi chuyển sang tiến trình kia, loại bỏ B và C vốn đan xen kiểu Global scheduling). "
            "Nếu A được cấp CPU trước thì chạy `A1, A2, A3, A4, A1` rồi đến B chạy `B1, B2, B3, B1, B2` (chọn A). "
            "*(Lưu ý thêm: ở bản câu hỏi chọn nhiều đáp án trên LMS thì cả A và D [trường hợp B chạy trước] đều hợp lệ; mặt khác về lý thuyết chặt chẽ, ở chu kỳ 50ms thứ hai của A, bộ lập lịch vòng tròn của A sẽ tiếp tục từ `A2, A3...`)*."
        )

    if "không cần dùng bảng fat" in qt_low and "bảng chỉ mục" in all_low:
        for o in q["options"]:
            if o["key"] == "D" and "a,b" in o["text"].lower():
                o["text"] = "Cả a, b, c đều đúng (bản gốc 414 câu in thiếu c là 'Câu a,b là đúng')"
        q["explanation"] = (
            "Cả 3 kỹ thuật: **Cấp phát liên tục (A)**, **Danh sách liên kết trực tiếp trên các khối (B)** và **Bảng chỉ mục / I-node (C)** đều **KHÔNG** sử dụng bảng FAT. "
            "(Lưu ý: tài liệu gốc ngân hàng 414 câu in sót ý `c` ở phương án D 'Câu a,b là đúng')."
        )

    # Clean verified OCR / spelling typos in raw Vietnamese exam banks without changing semantics
    stem_replacements = [
        ("??", "?"),
        ("chia sẽ", "chia sẻ"),
        ("nhập/xuẩt", "nhập/xuất"),
        ("thoã mãn", "thỏa mãn"),
        ("thoã ", "thỏa "),
        ("miền giăng", "miền găng"),
        ("Critical Session", "Critical Section"),
        ("DCB là một vùng nhớ", "PCB (tài liệu gốc in nhầm DCB) là một vùng nhớ"),
    ]
    for old_s, new_s in stem_replacements:
        if old_s in q["question"]:
            q["question"] = q["question"].replace(old_s, new_s)

    opt_replacements = [
        ("boottrap loader", "bootstrap loader"),
        ("Cyclinder", "Cylinder"),
        ("adjcency points", "adjacency points"),
        ("Cấu trúc Servicer-client", "Cấu trúc Client-Server"),
        ("không sử chung không sử chung", "không sử dụng chung"),
        ("không sử chung", "không sử dụng chung"),
        ("Semaphone", "Semaphore"),
        ("15bit(215bit)", "15 bit (không gian 2^15 byte)"),
        ("EAT= p*ma +(1-p)*(swapout+swapout);", "EAT= p*ma + (1-p)*(swapin+swapout);"),
        ("Tranfer time", "Transfer time"),
        ("miền giăng", "miền găng"),
        ("thoã mãn", "thỏa mãn"),
        ("chia sẽ", "chia sẻ"),
    ]
    for o in q["options"]:
        for old_s, new_s in opt_replacements:
            if old_s in o["text"]:
                o["text"] = o["text"].replace(old_s, new_s)

    if "thành phần nào không phải là thành phần của hệ điều hành" in qt_low:
        q["explanation"] = (
            "Theo slide BKHN cổ điển (bối cảnh MS-DOS/IBM PC), trình điều khiển phần cứng thiết bị (device driver) được tách riêng khỏi nhân quản lý bộ nhớ/CPU/file (chọn B). "
            "Lưu ý trên HĐH hiện đại (Linux/Windows, Silberschatz — xem thêm câu 'quản lý giao tiếp I/O và CPU'), device driver nằm trong kernel và LÀ một phần của HĐH."
        )

    if "phân vùng cố định sử dụng phương pháp nào để quản lí bộ nhớ tự do" in qt_low:
        q["explanation"] = (
            "Theo giáo trình/đáp án BKHN chọn A (Danh sách các vùng bộ nhớ tự do). "
            "Về mặt lý thuyết chung (Tanenbaum Ch.3), quản lý vùng trống có thể dùng Danh sách liên kết hoặc Bitmap (chia theo đơn vị cấp phát cố định)."
        )

    if "phân vùng động, cách thức quản lí bộ nhớ tự do bằng" in qt_low:
        q["explanation"] = (
            "Theo giáo trình/đáp án BKHN chọn A (Bản đồ bitmap). "
            "Lưu ý theo Tanenbaum (Ch.3): với phân vùng kích thước động (variable partitions), hệ điều hành thường dùng Danh sách liên kết các đoạn trống/đã cấp phát để hỗ trợ First-fit/Best-fit, còn Bitmap gắn với đơn vị cấp phát cố định."
        )

    if "giảm bớt số phần tử của bảng trang" in qt_low and "nhiều cấp" in qt_low:
        q["explanation"] = (
            "Theo ví dụ trong slide BKHN (tương ứng kiến trúc phân trang 4 cấp như x86-64: PML4 → PDPT → PD → PT) nên chọn C (4). "
            "Tổng quát trên thực tế, phân trang nhiều cấp có thể dùng 2 cấp (x86 32-bit), 3, 4 hoặc 5 cấp tùy CPU."
        )

    if "tài nguyên của hệ thống bao gồm" in qt_low:
        q["explanation"] = (
            "Theo slide BKHN, tài nguyên hệ thống gồm: Bộ xử lý, Bộ nhớ (trong/ngoài), Thiết bị vào/ra VÀ Thông tin/Tệp tin/Chương trình; các phương án A–C đều thiếu hoặc lẫn HĐH nên chọn D."
        )

    if "phần tử trong bảng fat16 là bao nhiêu thì chỉ ra cluster kết thúc" in qt_low:
        q["explanation"] = (
            "Theo đặc tả FAT16 của Microsoft, mọi giá trị từ `0xFFF8` đến `0xFFFF` đều báo hiệu kết thúc chuỗi cluster (End-Of-Chain), trong đó `0xFFFF` là giá trị chuẩn phổ biến nhất."
        )

    if ("không phải là vai trò của phòng đệm" in qt_low or "đâu không phải là vai trò của spool" in qt_low):
        q["explanation"] = (
            "Theo bảng liệt kê vai trò chuẩn trong giáo trình BKHN, 'Tăng hiệu suất hệ thống' không nằm trong danh sách gạch đầu dòng định nghĩa riêng của kỹ thuật này nên được chọn làm đáp án loại trừ. "
            "Trên thực tế vận hành HĐH, cả buffering và SPOOL đều giúp tăng thông lượng/hiệu suất chung nhờ chồng lấn CPU và I/O."
        )

    if "không có chuyển đổi từ trạng thái blocked sang trạng thái running" in qt_low:
        q["explanation"] = (
            "Khi sự kiện I/O hoàn tất, tiến trình mới có dữ liệu chờ nhưng vẫn CHƯA có CPU (nên chọn B theo đề BKHN) — nó phải quay về hàng đợi `Ready` để bộ lập lịch phân phối CPU rồi mới sang `Running`."
        )

    if "52454144 4d4252" in qt_low and "thời điểm (h/m/s) tạo file" in qt_low:
        q["explanation"] = (
            "Byte 14–15 (Creation Time, little-endian) là `86 5B` → `0x5B86` = `01011_011100_00110₂` → Giờ `11`, Phút `28`, Giây `6×2 = 12` → giá trị giải mã đúng là `11h28m12s`. "
            "(Lưu ý: đề gốc BKHN gõ nhầm phương án B thành `12h28m12s` lệch 1 giờ, còn A quên nhân 2 số giây)."
        )

    if "chương trình mồi là như nhau với mỗi hệ điều hành" in qt_low:
        q["explanation"] = (
            "Đề BKHN chọn Đúng (A) với hàm ý chương trình mồi phần cứng trong BIOS ROM (POST/IPL đọc MBR) là giống nhau bất kể cài HĐH nào. "
            "Lưu ý nếu xét Bootloader của từng HĐH (GRUB cho Linux, Windows Boot Manager, MS-DOS IO.SYS) thì mỗi HĐH có bootloader riêng (Sai)."
        )

    if "bộ nhớ logic bị giới hạn về kích thước" in qt_low:
        q["explanation"] = (
            "Đề BKHN chọn Sai (A) với ý bộ nhớ logic không bị giới hạn bởi dung lượng RAM vật lý thực tế (nhờ bộ nhớ ảo). "
            "Về mặt kiến trúc CPU, không gian địa chỉ logic vẫn có giới hạn tối đa theo số bit địa chỉ (ví dụ 2^32 = 4GB ở 32-bit)."
        )

    if "khi một tiến trình kết thúc xử lí, hệ điều hành huỷ bỏ nó" in qt_low:
        q["explanation"] = (
            "Theo ngân hàng câu hỏi gốc chọn A: tài nguyên và mục trong danh sách điều phối phải thu hồi ngay, còn PCB bị hủy (kéo theo giải phóng PID) sau khi tiến trình cha nhận trạng thái kết thúc qua `wait()` (nếu chưa gọi `wait()`, tiến trình thành zombie giữ lại PID/exit code)."
        )

    if "chức năng điều phối tác vụ của hệ điều hành được kích hoạt khi" in qt_low:
        q["explanation"] = (
            "'Điều phối tác vụ' (Job Scheduling / Long-term scheduler) quyết định nạp thêm tiến trình vào bộ nhớ/hàng đợi sẵn sàng, nên được kích hoạt khi hệ thống tạo tiến trình mới hoặc khi một tiến trình kết thúc (khác với Short-term CPU scheduler chạy khi có ngắt/chờ I/O)."
        )

    if "liên lạc trực tiếp giữa hai tiến trình" in qt_low and "đường ống" in all_low:
        q["explanation"] = (
            "Theo giáo trình nguồn ngân hàng 414 câu, Đường ống vô danh (Anonymous Pipe) nối trực tiếp luồng dữ liệu giữa hai tiến trình quan hệ cha-con (chọn A). "
            "Lưu ý theo thuật ngữ chặt chẽ của Silberschatz (Chương 3): Direct communication thuộc mô hình Message Passing (`send(P, msg)`/`receive(Q, msg)`), còn Pipe là kênh đệm FIFO qua nhân HĐH."
        )

    if "đĩa 20m kích thước một khối là 1k" in qt_low and "dslk" in qt_low:
        q["explanation"] = (
            "Đĩa 20 MB với khối 1 KB có 20 × 1024 = 20.480 khối (< 2^16 = 65.536), nên mỗi con trỏ khối cần 16 bit = 2 byte. "
            "Tổng dung lượng quản lý theo danh sách/bảng = 20.480 × 2 byte = 40 KB = 40 khối (1 KB/khối)."
        )

    valid_keys = {o["key"] for o in q["options"]}
    if not q["correct"] or not all(k in valid_keys for k in q["correct"]):
        return None
    return q


def classify_chapter(q_text: str, opts_text: str) -> tuple[int, str]:
    qt = q_text.lower()
    t = (q_text + " " + opts_text).lower()

    # Exact stem-first rules so distractor words like "bộ nhớ" or "file" don't hijack chapter
    if any(k in qt for k in [
        "chức năng chính", "thành phần nào không phải là thành phần của hệ điều hành",
        "hệ điều hành là chương trình hoạt động", "mainframe", "superscalar",
        "hệ điều hành server", "client-server", "loại có nhiều bộ xử lí cùng chia",
        "kiến trúc von neumann", "nhận xét nào sau đây đúng về ram", "ba bước cpu",
        "thanh ghi trỏ đến đỉnh ngăn xếp", "nghĩ rằng chúng có riêng cpu/ram",
        "phân vùng chính trong master boot", "lưu trữ thông tin về các phân vùng chính",
        "nguyên lí nào của hđh", "nguyên lí nào:", "minh hoạ cho nguyên lí nào",
        "nguyên lí giá trị chuẩn", "nguyên lí hai loại tham số",
        "tài nguyên của hệ thống bao gồm", "cpu thường thực thi tiến trình dịch vụ ngắt",
    ]):
        return 1, "Tổng quan HĐH, System Call & Phần cứng"

    if any(k in qt for k in [
        "vai trò của semaphore", "giữa các thread", "giữa hai tiến trình",
        "đồng bộ hóa giữa các tiến trình", "phát biểu nào sau đây về tiến trình",
        "tạo tiến trình mới bằng fork", "mỗi luồng đều có không gian địa chỉ riêng",
        "chuyển trạng thái nào sau đây", "danh sách sẵn sàng", "dcb là một vùng nhớ",
        "pcb (tài liệu gốc in nhầm dcb)", "bộ nhớ chưa đủ chỗ nó sẽ được chèn vào danh sách",
        "sinh ra tiểu trình", "trao đổi thông tin giữa các tiến trình",
        "liên lạc trực tiếp giữa hai tiến trình", "giải pháp đồng bộ tiến trình",
        "câu nào sau đây là không chính xác", "chế độ user và gọi",
        "srtf", "biến dùng chung, ghi vào tập tin", "yêu cầu cpu đầu tiên",
        "fork(): trạng thái nào", "trong linux, system call nào sau sẽ được gọi",
        "hệ thống phân tán" if "đường ống" in t else "__never__",
    ]):
        if "thread" in qt or "luồng" in qt or "tiểu trình" in qt:
            return 2, "Luồng (Threads) & Đa luồng"
        if "semaphore" in t or "đồng bộ" in t or "chia sẻ" in t or "pipe" in t or "đường ống" in t or "vùng găng" in t:
            if "fork()" not in qt and "system call nào sau sẽ được gọi" not in qt:
                return 2, "Đồng bộ tiến trình & IPC"
        if "srtf" in t or "danh sách sẵn sàng" in t or "fcfs" in t:
            return 2, "Lập lịch CPU (Scheduling)"
        return 2, "Tiến trình, PCB & Trạng thái"

    if any(k in qt for k in [
        "lỗi trang (page fault)", "phân mảnh ngoại vi",
        "phân vùng cố định sử dụng phương pháp nào",
        "phân vùng động, cách thức quản lí",
    ]) and "tập tin" not in qt:
        return 4, "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn" if "phân vùng" in qt else "Bộ nhớ ảo & Thay thế trang"

    if any(k in qt for k in ["giao tiếp của thiết bị i/o và cpu", "phát biểu nào sau đây về cmos"]):
        return 5, "Nguyên lý I/O, DMA & 4 lớp phần mềm" if "i/o" in qt else "Phần cứng đĩa cứng & Tính dung lượng"

    if any(k in qt for k in [
        "đọc dữ liệu của file thì thứ tự truy nhập", "không phải của fat",
        "bitdiskerror", "bitshutdown", "fat là tập hợp các phần tử",
        "cách cài đặt hệ thống tập tin nào không bị lãng phí",
        "nhận biết file đang đến", "thông báo một file đang đến",
    ]):
        if "file đang đến" in qt:
            return 6, "Cấu trúc File & Hệ thống tập tin"
        return 6, "Cấp phát file, FAT, I-node & Bitmap"

    if "cấu trúc một phần tử root" in qt or "một phần tử root có nội dung" in qt:
        return 6, "Cấu trúc Root, Boot Sector & Hex"

    # Chapter 3: Deadlock
    if any(k in t for k in [
        "deadlock", "bế tắc", "tắc nghẽn", "coffman", "ostrich", "banker",
        "người chủ ngân hàng", "safe state", "trạng thái an toàn", "tài nguyên găng",
        "circular wait", "hold and wait", "no preemption", "frame trống tối thiểu",
        "không bao giờ xảy ra", "chống xếp hàng chờ", "chuyển lớp, cần phải giải phóng",
        "bốn điều kiện", "4 điều kiện", "đồ thị cấp phát tài nguyên",
        "điều kiện nào sau đây không nằm trong nhóm điều kiện xảy ra",
        "để ngăn chặn một tắc nghẽn",
    ]) and "test-and-set" not in t and "lỗi trang" not in t:
        return 3, "Bế tắc (Deadlock) & Thuật toán xử lý"

    # Chapter 6: File systems, FAT, Root, i-node, bitmap, free blocks, directory, Linux
    if any(k in t for k in [
        "hệ thống file", "file system", "tập tin", "tệp tin", "magic number",
        "fat12", "fat16", "fat32", "phần tử root", "bảng fat", "cluster",
        "i-node", "inode", "bitmap", "vector bit", "cấp phát liên tục", "cấp phát không liên tục",
        "contiguous allocation", "linked list allocation", "thư mục", "directory",
        "cây thư mục", "root directory", "phần tử trong fat", "ext4", "ssd",
        "write amplification", "open được gọi", "mở file", "quyền truy cập",
        "3 loại quyền", "3 bộ quyền", "unix cung cấp", "cd /", "cd ~", "cd ..",
        "ls -la", "rm -r", "operating\\ system", "data area", "từ root",
        "phân vùng đĩa được định dạng", "kích thước của file là", "tên của file là",
        "kích thước file", "ngày (d/m/y)", "thời điểm (h/m/s)", "quản lí file",
        "quản lý file", "truy nhập file", "mount", "ntfs", "quản lí khối trống",
        "quản lý các block free", "mở một tập tin", "format mức cao", "high-level format",
        "allocation unit", "đơn vị cấp phát",
    ]):
        if any(k in t for k in ["bitmap", "vector bit", "cấp phát", "i-node", "inode", "fat", "cluster", "khối trống", "block free", "allocation unit"]):
            return 6, "Cấp phát file, FAT, I-node & Bitmap"
        if any(k in t for k in ["root", "424f4f54", "52454144", "ngày (", "thời điểm (", "bootsector", "boot sector"]):
            return 6, "Cấu trúc Root, Boot Sector & Hex"
        if any(k in t for k in ["thư mục", "directory", "cd ", "ls ", "rm ", "quyền", "hoa, thường", "thường, hoa"]):
            return 6, "Thư mục, Đường dẫn Linux & Phân quyền"
        return 6, "Cấu trúc File & Hệ thống tập tin"

    # Chapter 5: I/O, DMA, Disk hardware, Disk scheduling
    if any(k in t for k in [
        "vào/ra", "vào ra", "xuất nhập", "nhập/xuất", "nhập xuất", "i/o", "dma",
        "direct memory access", "trình điều khiển thiết bị", "device driver",
        "device-independent", "độc lập thiết bị", "độc lập với thiết bị",
        "thiết bị character", "character device", "thiết bị block", "block device",
        "đầu từ", "đầu đọc", "cylinder", "sector", "track", "recalibrate",
        "elevator", "sstf", "ssf", "c-scan", "c-look", "scan", "lập lịch đĩa",
        "disk scheduling", "format ở mức thấp", "format mức thấp", "bad sector",
        "cylinder skew", "rpm", "spool", "phòng đệm", "buffering", "chuẩn ide",
        "đĩa cứng", "đĩa mềm", "bộ điều khiển đĩa", "hàng đợi của đĩa",
        "truy xuất đĩa", "truy xuất được gửi đến hàng đợi", "truy xuất dữ liệu",
        "phân vùng này", "thiết bị ngoại vi",
    ]) and "master boot" not in t and "phân vùng chính" not in t and "tập tin" not in t:
        if any(k in t for k in ["sstf", "ssf", "elevator", "c-scan", "scan", "look", "fcfs", "đầu từ", "đầu đọc", "hàng đợi của đĩa", "thuật toán lập lịch"]):
            return 5, "Thuật toán lập lịch đĩa (FCFS/SSTF/SCAN/LOOK)"
        if any(k in t for k in ["cylinder", "sector", "head", "track", "rpm", "skew", "format", "recalibrate", "ide", "dung lượng", "seek time", "latency"]):
            return 5, "Phần cứng đĩa cứng & Tính dung lượng"
        if any(k in t for k in ["dma", "lớp phần mềm", "driver", "độc lập", "character", "block", "vào/ra", "vào ra", "xuất nhập", "spool", "đệm"]):
            return 5, "Nguyên lý I/O, DMA & 4 lớp phần mềm"
        return 5, "Quản lý Vào/Ra & Đĩa"

    # Chapter 4: Memory management, Virtual memory, Paging, Segmentation, Page Replacement
    if any(k in t for k in [
        "bộ nhớ", "memory", "phân trang", "paging", "bảng trang", "page table",
        "page fault", "lỗi trang", "địa chỉ ảo", "virtual address", "địa chỉ vật lý",
        "địa chỉ vật lí", "địa chỉ logic", "physical address", "mmu", "khung trang",
        "page frame", "frame", "offset", "pt1", "pt2", "present/absent", "modified",
        "dirty", "reference", "bit r", "bit m", "second chance", "second-chance",
        "cơ hội thứ hai", "nru", "not recently used", "optimal", "aging", "lru",
        "lfu", "nfu", "belady", "thay thế trang", "thay trang", "phân mảnh",
        "fragmentation", "first fit", "first-fit", "best fit", "best-fit",
        "worst fit", "worst-fit", "next fit", "phân đoạn", "segmentation",
        "phân vùng", "phân chương", "swapping", "hoán đổi", "overlay",
        "limit", "base", "base-limit", "linker-loader", "thanh ghi cơ sở",
        "tái định vị", "fifo", "trang nào sẽ được thay", "kích thước một trang",
        "kích thước 1 trang", "không gian địa chỉ", "vùng nhớ", "vùng trống",
        "eat=", "eat =", "bảng quản lí trang", "bảng quản lí đoạn", "module",
        "cấu trúc động", "cấu trúc tuyến tính",
    ]) and "lịch cpu" not in t and "ready-list" not in t and "text segment" not in t and "data segment" not in t and "trạng thái chương trình" not in t:
        if any(k in t for k in ["thay thế trang", "thay trang", "second chance", "second-chance", "cơ hội thứ hai", "nru", "aging", "optimal", "tối ưu", "lru", "lfu", "nfu", "belady", "bit r", "bit m", "dirty", "modified", "reference", "lỗi trang", "page fault", "eat"]):
            return 4, "Bộ nhớ ảo & Thay thế trang"
        if any(k in t for k in ["phân trang", "bảng trang", "page", "địa chỉ ảo", "địa chỉ vật", "địa chỉ logic", "pt1", "pt2", "offset", "mmu", "present/absent", "khung trang"]):
            return 4, "Phân trang & Ánh xạ địa chỉ"
        if any(k in t for k in ["first fit", "first-fit", "best fit", "best-fit", "worst fit", "worst-fit", "next fit", "phân mảnh", "fragmentation", "phân đoạn", "segmentation", "swapping", "hoán đổi", "vùng nhớ", "vùng trống", "overlay", "base-limit"]):
            return 4, "Cấp phát bộ nhớ, Phân mảnh & Phân đoạn"
        return 4, "Quản lý Bộ nhớ"

    # Chapter 2: Processes, Threads, CPU Scheduling, IPC/Sync
    if any(k in t for k in [
        "tiến trình", "tiểu trình", "process", "pcb", "dcb", "process control block",
        "process table", "luồng", "tuyến", "thread", "multithread", "đa luồng",
        "fork(", "daemon", "zombie", "trạng thái", "ready", "running", "blocked",
        "lập lịch", "điều phối", "phân phối", "scheduling", "fcfs", "sjf", "srtf",
        "round robin", "quantum", "lượng tử", "priority", "lottery", "preemptive",
        "non-preemptive", "độc quyền", "starvation", "đói", "vùng găng", "miền giăng",
        "critical section", "critical session", "race condition", "tương tranh",
        "mutual exclusion", "semaphore", "semaphone", "mutex", "monitor",
        "test-and-set", "tsl", "sleep và wakeup", "sleep and wakeup", "busy waiting",
        "chờ đợi tích cực", "triết gia", "dining philosophers", "producer", "consumer",
        "đồng bộ", "điều độ", "giao tiếp liên tiến trình", "trao đổi thông tin",
        "đường ống", "pipe", "thời gian chờ", "chuyển ngữ cảnh", "context switch",
        "local scheduling", "global scheduling", "biến cờ hiệu", "luân phiên", "peterson",
    ]) and "client-server" not in t and "system call" not in t[:50] and "cấu trúc phân lớp" not in t:
        if any(k in t for k in ["vùng găng", "miền giăng", "critical", "race", "mutual", "semaphore", "semaphone", "mutex", "monitor", "test-and-set", "tsl", "sleep", "wakeup", "busy", "triết gia", "đồng bộ", "điều độ cấp", "khoá trong", "khóa trong", "đường ống", "pipe", "trao đổi thông tin", "peterson", "cờ hiệu", "luân phiên"]):
            return 2, "Đồng bộ tiến trình & IPC"
        if any(k in t for k in ["lập lịch", "điều phối", "phân phối", "fcfs", "sjf", "srtf", "round robin", "quantum", "lượng tử", "priority", "lottery", "preemptive", "thời gian chờ", "starvation"]):
            return 2, "Lập lịch CPU (Scheduling)"
        if any(k in t for k in ["luồng", "tuyến", "thread", "tiểu trình", "multithread", "local scheduling", "global scheduling"]):
            return 2, "Luồng (Threads) & Đa luồng"
        return 2, "Tiến trình, PCB & Trạng thái"

    return 1, "Tổng quan HĐH, System Call & Phần cứng"


def generate_hint_and_explanation(q):
    qt = q["question"]
    t = (qt + " " + " ".join(o["text"] for o in q["options"])).lower()
    existing_exp = q.get("explanation", "").strip()
    correct_texts = [o["text"] for o in q["options"] if o["key"] in q["correct"]]
    correct_summary = "; ".join(correct_texts)

    m_chs = re.search(r"(\d+)\s*cylinder.*?(\d+)\s*head.*?(\d+)\s*sector.*?(\d+)\s*byte", t)
    if m_chs:
        c, h, s, b = map(int, m_chs.groups())
        total_b = c * h * s * b
        gb = total_b / (1024**3)
        hint = "Công thức tính dung lượng đĩa CHS: Dung lượng = Cylinders × Heads × (Sectors/track) × (Bytes/sector), rồi chia cho 2^30 (1024^3) để đổi sang GB."
        exp = existing_exp or f"Dung lượng = {c:,} × {h} × {s} × {b} = {total_b:,} bytes ≈ {gb:g} GB."
        return hint, exp

    if "16384 sector/toàn bộ đĩa" in t:
        hint = "Chú ý đề đã cho tổng số sector trên *toàn bộ đĩa* (không nhân thêm số head). Dung lượng = Tổng sector × Bytes/sector."
        return hint, existing_exp

    m_hs = re.search(r"(\d+)\s*head.*?(\d+)\s*sector", t)
    if m_hs and "dung lượng" in t:
        h, s = map(int, m_hs.groups())
        total_b = h * s * 512
        gb = total_b / (1024**3)
        hint = "Mỗi head ứng với 1 mặt đĩa. Dung lượng = Số head × Số sector/mặt × 512 bytes (1 GB = 2^30 bytes, 1 MB = 2^20 bytes)."
        exp = existing_exp or f"Dung lượng = {h} × {s} × 512 = {total_b:,} bytes = {gb:g} GB."
        return hint, exp

    m_vp = re.search(r"(?:địa chỉ ảo|không gian địa chỉ ảo)\s*(\d+)\s*bit", t)
    m_pg = re.search(r"(?:kích thước\s*(?:1|một)?\s*trang|page)\s*(?:là|=|:)?\s*(\d+)\s*(kb|mb|b|k)\b", t)
    if m_vp and m_pg and ("số trang ảo" in t or "số lượng trang" in t):
        vbits = int(m_vp.group(1))
        psize = int(m_pg.group(1))
        unit = m_pg.group(2)
        ubits = 10 if unit in ("kb", "k") else (20 if unit == "mb" else 0)
        pbits = int(math.log2(psize)) + ubits
        hint = "Đổi kích thước 1 trang về lũy thừa của 2 (số bit offset = log2(kích thước trang)). Số trang ảo = 2^(số bit địa chỉ ảo − số bit offset)."
        exp = existing_exp or f"Không gian địa chỉ ảo = 2^{vbits}. Kích thước 1 trang = {psize}{unit.upper()} = 2^{pbits} B (offset = {pbits} bit). Vậy số trang ảo = 2^{vbits} / 2^{pbits} = 2^{vbits - pbits}."
        return hint, exp

    m_hex = re.search(r"0x([0-9a-f]+)", t)
    if m_hex and "pt1" in t and "pt2" in t:
        hex_val = m_hex.group(1)
        val = int(hex_val, 16)
        pt1 = (val >> 22) & 0x3FF
        pt2 = (val >> 12) & 0x3FF
        off = val & 0xFFF
        hint = "Đổi địa chỉ hex thành chuỗi nhị phân 32 bit, rồi tách từ trái sang phải theo đúng số bit của PT1, PT2 và offset (offset = log2(kích thước trang)). Mẹo: 1 chữ số hex = 4 bit!"
        exp = existing_exp or f"Địa chỉ 0x{hex_val.upper()} ở hệ nhị phân 32 bit tách thành [10 bit PT1 | 10 bit PT2 | 12 bit offset]: PT1 = {pt1}, PT2 = {pt2}, offset = {off}."
        return hint, exp

    if "fat32" in t and ("4kb" in t or "4 kb" in t) and "dung lượng" in t:
        hint = "Trong các đề thi học phần, công thức quy ước tính theo số phần tử tối đa của 32 bit địa chỉ cluster: 2^32 × kích thước 1 block (2^40 = 1TB)."
        exp = existing_exp or "Theo công thức đề thi: 2^32 cluster × 4KB (2^12 B) = 2^44 bytes = 16 TB. (Lưu ý thực tế FAT32 dùng 28 bit hiệu dụng nên ~1 TB)."
        return hint, exp

    if "cylinder skew" in t:
        hint = "Cylinder skew = Thời gian di chuyển đầu từ sang track kế tiếp (track-to-track seek time) ÷ thời gian 1 sector đi qua dưới đầu đọc."
        exp = existing_exp or f"Trong lúc đầu từ nhảy track, đĩa vẫn quay. Số sector lệch = seek_time / sector_time → {correct_summary}."
        return hint, exp

    m_rbits = re.search(r"\b([01](?:\s*[01]){5,9})\b", t)
    if ("second chance" in t or "cơ hội thứ hai" in t) and m_rbits:
        bits_clean = re.sub(r"\s+", "", m_rbits.group(1))
        zero_idx = bits_clean.find("0")
        page_lbl = chr(ord("A") + zero_idx) if 0 <= zero_idx < 8 and "abcdefgh" in re.sub(r"\s+", "", t) else correct_summary
        hint = "Duyệt lần lượt từ trang đầu hàng đợi FIFO: nếu `R = 1` thì đặt lại `R = 0` và chuyển xuống cuối hàng đợi (tha mạng); trang **đầu tiên** gặp có `R = 0` sẽ bị thay thế."
        exp = existing_exp or (
            f"Dãy bit R theo thứ tự nạp là `{bits_clean}`: các trang đầu có `R = 1` lần lượt được hạ xuống `R = 0` và đưa về cuối hàng đợi; "
            f"trang đầu tiên có `R = 0` ngay khi xét tới là vị trí thứ {zero_idx + 1} (`{page_lbl}`) → Đáp án: **{correct_summary}**."
        )
        return hint, exp

    # Specific calculation, hex decoding & algorithm trace handlers
    qt_low = qt.lower()

    if "65536 khung trang" in qt_low and "4096" in qt_low:
        if "1 từ = 8 byte" in qt_low or "từ nhớ" in qt_low:
            return (
                "Đổi tổng số đơn vị đánh địa chỉ (từ nhớ) ra lũy thừa của 2: `Số khung × (Kích thước khung ÷ Kích thước 1 từ)`.",
                existing_exp or "Có `65536 = 2^16` khung trang; mỗi khung `4096 B / 8 B = 512 = 2^9` từ nhớ. Tổng không gian vật lý = `2^16 × 2^9 = 2^25` từ nhớ → cần **25 bits** địa chỉ vật lý.",
            )
        return (
            "Địa chỉ vật lý (theo byte) = `log2(Số khung trang) + log2(Kích thước 1 khung trang)`.",
            existing_exp or "Có `65536 = 2^16` khung trang, mỗi khung `4096 B = 2^12 B` → tổng dung lượng vật lý `2^16 × 2^12 = 2^28 B` → địa chỉ vật lý dài **28 bits**.",
        )

    if "32 khung trang" in qt_low and "2048 words" in qt_low:
        return (
            "Số bit địa chỉ vật lý (theo word) = `log2(Số khung trang) + log2(Số word mỗi khung)`.",
            existing_exp or "Có `32 = 2^5` khung trang, mỗi khung `2048 = 2^11` words → tổng `2^5 × 2^11 = 2^16` words → địa chỉ vật lý cần **16 bits**.",
        )

    if "4096 pages" in qt_low and "4096 bytes" in qt_low:
        return (
            "Độ dài địa chỉ ảo = `log2(Số trang ảo) + log2(Kích thước 1 trang)`.",
            existing_exp or "Số trang = `4096 = 2^12` (12 bit số hiệu trang); kích thước trang = `4096 B = 2^12 B` (12 bit offset) → độ dài địa chỉ ảo = `12 + 12 = 24 bits`.",
        )

    if "8 trang" in qt_low and "1k" in qt_low and "32 khung trang" in qt_low:
        if "logic" in qt_low:
            return (
                "Số bit địa chỉ logic = `log2(Số trang logic) + log2(Kích thước 1 trang)`.",
                existing_exp or "Không gian logic gồm `8 = 2^3` trang (3 bit trang), mỗi trang `1 KB = 2^10 B` (10 bit offset) → cần `3 + 10 = 13 bit`.",
            )
        return (
            "Số bit địa chỉ vật lý = `log2(Số khung trang vật lý) + log2(Kích thước 1 khung)`.",
            existing_exp or "Bộ nhớ vật lý có `32 = 2^5` khung trang (5 bit khung), mỗi khung `1 KB = 2^10 B` (10 bit offset) → cần `5 + 10 = 15 bit`.",
        )

    if "0 2 1 3 2 0 1 3" in qt_low and "lru" in qt_low:
        return (
            "LRU (Least Recently Used) thay thế trang có lần tham chiếu gần nhất nằm xa hiện tại nhất (lâu chưa được dùng nhất).",
            existing_exp or "Xét 4 trang đang nằm trong khung trước khi lỗi trang (`... 2, 0, 1, 3`): trang `3` vừa dùng gần nhất, tiếp theo là `1`, `0`, còn **Trang 2** lâu chưa được truy cập nhất nên bị thay thế.",
        )

    if "1, 2, 4, 5, 2, 1, 2, 4" in qt_low and "lru" in qt_low:
        return (
            "Theo dõi 3 frame ban đầu đã có `[1, 2, _]`: mỗi lần trang chưa có trong RAM gây 1 page fault; khi đầy thì đuổi trang lâu chưa dùng nhất.",
            existing_exp or "Ban đầu RAM có `[1, 2, _]`: `1`(hit), `2`(hit), `4`(lỗi #1 → `[1,2,4]`), `5`(lỗi #2, đuổi `1` → `[2,4,5]`), `2`(hit), `1`(lỗi #3, đuổi `4` → `[5,2,1]`), `2`(hit), `4`(lỗi #4, đuổi `5` → `[1,2,4]`). Tổng cộng **4 lỗi trang**.",
        )

    if "1,2,3,4,1,2" in qt_low and "fifo" in qt_low:
        return (
            "Với 3 khung trống ban đầu theo FIFO, trang nào vào RAM sớm nhất sẽ bị đuổi ra trước.",
            existing_exp or "Lần lượt với 3 khung trống: `1`(lỗi 1: `[1]`), `2`(lỗi 2: `[1,2]`), `3`(lỗi 3: `[1,2,3]`), `4`(lỗi 4, thay `1`: `[4,2,3]`), `1`(lỗi 5, thay `2`: `[4,1,3]`), `2`(lỗi 6, thay `3`: `[4,1,2]`) → **6 lỗi trang**.",
        )

    if "7,0,1,2,0,3" in qt_low and "lru" in qt_low:
        return (
            "Theo dõi 3 khung trống ban đầu theo LRU: trang hit sẽ được cập nhật thành vừa dùng gần nhất.",
            existing_exp or "Với 3 khung trống: `7`(lỗi 1), `0`(lỗi 2), `1`(lỗi 3 → `[7,0,1]`), `2`(lỗi 4, thay `7` → `[2,0,1]`), `0`(hit!), `3`(lỗi 5, thay `1` lâu dùng nhất → `[2,0,3]`) → tổng **5 lỗi trang**.",
        )

    if "5457" in qt_low and "4kb" in qt_low:
        return (
            "Chia địa chỉ logic cho `4096` (`4KB`): `Số trang p = Địa chỉ // 4096`, `Offset d = Địa chỉ % 4096`; sau đó `Địa chỉ vật lý = Khung × 4096 + d`.",
            existing_exp or "Ta có `5457 = 1 × 4096 + 1361` → Trang `1`, offset `1361`. Tra bảng trang: Trang `1` nằm ở Khung `7` → Địa chỉ vật lý = `7 × 4096 + 1361 = 28672 + 1361 = 30033`.",
        )

    if "6456" in qt_low and "4kb" in qt_low:
        return (
            "Chia địa chỉ logic cho `4096` (`4KB`): `p = 6456 // 4096`, `d = 6456 % 4096`, rồi ánh xạ sang khung trang tương ứng.",
            existing_exp or "Ta có `6456 = 1 × 4096 + 2360` → Trang `1`, offset `2360`. Tra bảng trang: Trang `1` thuộc Khung `6` → Địa chỉ vật lý = `6 × 4096 + 2360 = 24576 + 2360 = 26936`.",
        )

    if "overlay" in qt_low and "lớp 0: 80k" in qt_low:
        return (
            "Trong cấu trúc Overlay, mỗi lớp chỉ nạp tối đa 1 module lớn nhất tại một thời điểm → Tổng bộ nhớ cần = Tổng `max(kích thước module)` của từng lớp.",
            existing_exp or "Cộng kích thước module lớn nhất ở mỗi lớp: `80K (Lớp 0) + 100K (Lớp 1) + 80K (Lớp 2) + 70K (Lớp 3) + 90K (Lớp 4) = 420K`.",
        )

    if "100k, 250k, 260k, 300k, 200k, 260k" in qt_low and "210k" in qt_low:
        if "first fit" in qt_low:
            return (
                "First Fit duyệt từ đầu danh sách vùng trống và chọn **vùng đầu tiên** có kích thước `≥ 210K`.",
                existing_exp or "Duyệt từ trái sang phải: `100K` (< 210K, bỏ qua) → gặp **`250K`** (≥ 210K, chọn ngay theo First Fit).",
            )
        if "worst fit" in qt_low:
            return (
                "Worst Fit duyệt toàn bộ danh sách vùng trống và chọn **vùng lớn nhất** để phần dư còn lại đủ lớn.",
                existing_exp or "Trong các vùng trống `100K, 250K, 260K, 300K, 200K, 260K`, vùng lớn nhất đủ chứa `210K` là **`300K`**.",
            )

    if "p1(at=0,bt=5), p2(at=1,bt=7), p3(at=3,bt=4)" in qt_low.replace(" ", ""):
        return (
            "Vẽ trục thời gian: FCFS chạy hết từng tiến trình theo thứ tự đến; RR (`q=2`) cắt mỗi lượt tối đa 2 đơn vị và xếp tiến trình mới đến vào hàng đợi trước khi đẩy tiến trình vừa hết quantum về cuối.",
            existing_exp or (
                "**FCFS**: `P1[0..5]` → `P2[5..12]` → `P3[12..16]` (kết thúc: `P1, P2, P3`).\n"
                "**RR (q=2)**: `P1[0..2]`(còn 3) → `P2[2..4]`(còn 5, P3 đã đến ở t=3) → `P1[4..6]`(còn 1) → `P3[6..8]`(còn 2) → `P2[8..10]`(còn 3) → `P1[10..11]`(**P1 xong**) → `P3[11..13]`(**P3 xong**) → `P2[13..16]`(**P2 xong**). Thứ tự kết thúc RR: `P1, P3, P2`."
            ),
        )

    if "10, 6, 5, 8" in qt_low and "15" in qt_low and "thời gian chờ trung bình" in qt_low:
        return (
            "Định lý SJF (Shortest Job First): Sắp xếp các tiến trình theo thời gian CPU burst **tăng dần** luôn cho thời gian chờ trung bình nhỏ nhất.",
            existing_exp or "Theo nguyên lý Shortest Job First (SJF), xếp tiến trình ngắn chạy trước dài chạy sau (`5, 6, 8, 10, 15`) giúp tổng thời gian các tiến trình sau phải chờ là nhỏ nhất.",
        )

    if "(0, 14)" in qt_low and "(2, 4)" in qt_low and "srtf" in qt_low:
        return (
            "SRTF (Preemptive SJF): Mỗi khi có tiến trình mới đến, so sánh thời gian *còn lại* để nhường CPU cho tiến trình có phần còn lại ngắn nhất.",
            existing_exp or (
                "Biểu đồ chạy SRTF: `P1[0..2]`(còn 12) → `P2` đến (BT=4 < 12) chiếm CPU `P2[2..6]`(**P2 xong ở 6**, chờ `0ms`) → `P3` (đến ở 3, BT=6 < 12) chạy `P3[6..12]`(**P3 xong ở 12**, chờ `12−3−6 = 3ms`) → `P4` (đến ở 8, BT=5 < 12) chạy `P4[12..17]`(**P4 xong ở 17**, chờ `17−8−5 = 4ms`) → `P1[17..29]`(**P1 xong ở 29**, chờ `29−0−14 = 15ms`). "
                "Thời gian chờ trung bình = `(15 + 0 + 3 + 4) / 4 = 22 / 4 = 5.5 ms`."
            ),
        )

    if "thời điểm kích hoạt" in qt_low and "p0" in qt_low:
        if "fcfs" in qt_low:
            return (
                "FCFS: `Waiting = Start − Arrival`. Lần lượt cộng dồn thời gian chạy của p0, p1, p2, p3 rồi tính trung bình.",
                existing_exp or "Chạy theo FCFS: `p0[0..7]`(chờ `0`), `p1[7..12]`(chờ `7−2 = 5`), `p2[12..18]`(chờ `12−5 = 7`), `p3[18..22]`(chờ `18−8 = 10`). Trung bình = `(0 + 5 + 7 + 10) / 4 = 5.5`.",
            )
        if "sjf" in qt_low:
            return (
                "SJF độc quyền (non-preemptive): `p0` đến ở `t=0` chạy hết `[0..7]`; tại `t=7` chọn tiến trình đã đến có thời gian hoạt động ngắn nhất chạy tiếp.",
                existing_exp or "`p0[0..7]`(chờ `0`); ở `t=7` cả p1(5), p2(6), p3(4) đã đến → chạy `p3[7..11]`(chờ `7−5 = 2`) → `p1[11..16]`(chờ `11−2 = 9`) → `p2[16..22]`(chờ `16−4 = 12`). Trung bình = `(0 + 9 + 12 + 2) / 4 = 23 / 4 = 5.75`.",
            )
        if "round robin" in qt_low and "lượng tử là 3" in qt_low:
            return (
                "Vẽ Gantt cho RR (`q=3`): chú ý thời điểm `p1` đến (`t=2`) và `p2` đến (`t=5`) để xếp hàng đợi chính xác; `Waiting = Finish − Arrival − Burst`.",
                existing_exp or "Gantt RR (`q=3`): `p0[0..3]`(còn 4) → `p1[3..6]`(còn 2, `p2` đến ở 5) → `p0[6..9]`(còn 1) → `p2[9..12]`(còn 3) → `p1[12..14]`(**xong ở 14**, chờ `14−2−5 = 7`) → `p0[14..15]`(**xong ở 15**, chờ `15−0−7 = 8`) → `p2[15..18]`(**xong ở 18**, chờ `18−5−6 = 7`). TB = `(8 + 7 + 7) / 3 = 7.33`.",
            )

    if ("head 0, track 8, sector 5" in qt_low or "cylinder 8, head 0, sector 5" in qt_low):
        return (
            "Công thức sector logic (đánh số từ 1) trên đĩa mềm 1.44MB (`2 heads`, `18 sectors/track`): `(Cylinder × 2 + Head) × 18 + Sector`.",
            existing_exp or "Áp dụng công thức (đánh số từ 1): `(8 × 2 + 0) × 18 + 5 = 16 × 18 + 5 = 288 + 5 = 293`.",
        )

    if "chs (1,0,1)" in qt_low and "ổ đĩa mềm" in qt_low:
        return (
            "Đĩa mềm chuẩn có `2 heads`, `18 sectors/track`. Địa chỉ tuyệt đối (LBA tính từ 0) = `(C × 2 + H) × 18 + (S − 1)`.",
            existing_exp or "Với `CHS = (1, 0, 1)` trên đĩa mềm (`2 head`, `18 sector/track`): `LBA = (1 × 2 + 0) × 18 + (1 − 1) = 36`.",
        )

    if "địa chỉ tuyệt đối là 66" in qt_low or "địa chỉ tuyệt đối 4960" in qt_low:
        lba = 66 if "66" in qt_low else 4960
        trk = lba // 63
        sec = (lba % 63) + 1
        return (
            "Chuẩn IDE có `63 sectors/track` (256 heads): chia địa chỉ tuyệt đối `LBA` cho `63`: thương là tổng số track `(C × 256 + H)`, số dư `+ 1` là `Sector S`.",
            existing_exp or f"Với chuẩn IDE (`63 sector/track`): `{lba} = {trk} × 63 + {lba % 63}` → `C = 0`, `H = {trk}`, `S = {lba % 63} + 1 = {sec}` → **0,{trk},{sec}**.",
        )

    if "214, 154, 49, 126, 4, 23" in qt_low and "ssf" in qt_low:
        return (
            "Tính tổng quãng đường đầu từ theo SSTF xuất phát từ `50`: luôn nhảy tới cylinder gần nhất rồi cộng dồn `|vị trí mới − vị trí cũ|`.",
            existing_exp or "Thứ tự SSTF từ `50`: `50 → 49 → 70 → 23 → 4 → 126 → 154 → 214`. Tổng quãng đường = `1 + 21 + 47 + 19 + 122 + 28 + 60 = 298` cylinders (không khớp 300, 310 hay 320) → **Tất cả đều sai**.",
        )

    if "200, 171, 47, 126, 4, 124, 23, 500, 76" in qt_low:
        return (
            "Theo Elevator (LOOK) hướng tăng từ `50`: đi thẳng tới yêu cầu lớn nhất (`500`), rồi đảo chiều đi thẳng về yêu cầu nhỏ nhất (`4`).",
            existing_exp or "Đầu từ đi từ `50` lên cực đại `500` (`500 − 50 = 450`), rồi quay đầu về cực tiểu `4` (`500 − 4 = 496`). Tổng quãng đường = `450 + 496 = 946` cylinders.",
        )

    if "800001f9 0bfebf30 b9093d00 387b4c00" in qt_low:
        return (
            "Trong phần tử Partition Table 16 byte, **4 byte cuối cùng** (Little-Endian) biểu diễn tổng số sector của phân vùng.",
            existing_exp or "4 byte cuối là `38 7B 4C 00` đọc theo Little-Endian (đảo ngược thứ tự byte) thành `0x004C7B38` = `4×16^5 + 12×16^4 + 7×16^3 + 11×16^2 + 3×16 + 8 = 5,012,280` sectors.",
        )

    if "424f4f54 20202020 494e4900" in qt_low:
        if "kích thước" in qt_low:
            return (
                "Kích thước file nằm ở **4 byte cuối (byte 28..31)** của phần tử Root 32B, lưu theo chuẩn **Little-Endian** (đảo ngược byte trước khi đổi sang hệ 10).",
                existing_exp or "4 byte cuối `29 A2 00 00` đọc theo Little-Endian là `0x0000A229` = `10×4096 + 2×256 + 2×16 + 9 = 41,513` bytes (`41513B`).",
            )
        return (
            "Tên file chuẩn 8.3 nằm ở **11 byte đầu** (`8 byte tên + 3 byte phần mở rộng`) mã ASCII (`0x20` là dấu cách).",
            existing_exp or "8 byte đầu `42 4F 4F 54 20 20 20 20` = `\"BOOT    \"`; 3 byte tiếp `49 4E 49` = `\"INI\"` → Tên file là **`BOOT.INI`**.",
        )

    if "52454144 4d425220 43202020" in qt_low:
        if "kích thước" in qt_low:
            return (
                "Lấy **4 byte cuối (`BD 0A 00 00`)** đảo ngược theo Little-Endian rồi đổi từ hệ 16 sang hệ 10.",
                existing_exp or "4 byte cuối `BD 0A 00 00` theo Little-Endian là `0x00000ABD` = `10×256 + 11×16 + 13 = 2749B`.",
            )
        if "cluster bắt đầu" in qt_low:
            return (
                "Số hiệu cluster bắt đầu (2 byte thấp) nằm ngay trước trường kích thước file (**byte 26..27**: `40 2E`), đọc theo Little-Endian.",
                existing_exp or "Byte 26..27 là `40 2E` → đảo Little-Endian thành `0x2E40` = `2×4096 + 14×256 + 4×16 = 11,840`.",
            )
        if "tên file" in qt_low:
            return (
                "Đổi 8 byte đầu (tên chính) và 3 byte kế (phần mở rộng) từ mã hex ASCII sang ký tự (`0x20` là khoảng trắng).",
                existing_exp or "`52 45 41 44 4D 42 52 20` = `\"READMBR \"`; phần mở rộng `43 20 20` = `\"C  \"` → Tên file là **`READMBR.C`**.",
            )
        if "cập nhật cuối" in qt_low and "thời điểm" in qt_low:
            return (
                "Giờ cập nhật cuối nằm ở **byte 22..23 (`CF 79`)**: đảo Little-Endian thành `0x79CF`, tách 16 bit theo `5 bit Giờ | 6 bit Phút | 5 bit (Giây/2)`.",
                existing_exp or "Byte 22..23 `CF 79` → `0x79CF` = `01111_001110_01111₂` → Giờ `01111₂ = 15`, Phút `001110₂ = 14`, Giây/2 `01111₂ = 15` (`×2 = 30s`) → **`15h14m30s`**.",
            )
        if "ngày (d/m/y)" in qt_low:
            return (
                "Trường ngày (`A5 3E`) đọc theo Little-Endian là `0x3EA5`; tách 16 bit theo `7 bit (Năm−1980) | 4 bit Tháng | 5 bit Ngày`.",
                existing_exp or "2 byte ngày `A5 3E` → `0x3EA5` = `0011111_0101_00101₂` → Năm = `31 + 1980 = 2011`, Tháng = `5`, Ngày = `5` → **`05/05/2011`**.",
            )

    if "18 bytes đầu tiên của bảng fat12" in qt_low:
        if "ff0 fff 006" in qt_low:
            return (
                "Trong FAT12, mỗi phần tử chiếm **12 bit (3 chữ số hex)** đánh chỉ số từ `0, 1, 2...`. Từ cluster đầu, tra giá trị tại chỉ số đó để nhảy tiếp tới khi gặp `FFF` (EOC).",
                existing_exp or "Đánh chỉ số các phần tử 12-bit từ 0: `[0]=FF0, [1]=FFF, [2]=006, [3]=FFF, [4]=002, [5]=000, [6]=00A, ..., [10]=003`. Xuất phát từ `4`: `FAT[4]=2 → FAT[2]=6 → FAT[6]=10(00A) → FAT[10]=3 → FAT[3]=FFF` (kết thúc) → Chuỗi: **`4-2-6-10-3`**.",
            )
        if "ff0 fff ff0 005" in qt_low:
            return (
                "Đánh số thứ tự từng cụm 3 chữ số hex từ `0` (`FAT[0], FAT[1], ...`), bắt đầu từ `FAT[6]` và lần theo con trỏ tới khi gặp `FFF`.",
                existing_exp or "Chỉ số FAT12: `[3]=005, [4]=FFF, [5]=004, [6]=009, [7]=003, [8]=007, [9]=008`. Bắt đầu từ `6`: `FAT[6]=9 → FAT[9]=8 → FAT[8]=7 → FAT[7]=3 → FAT[3]=5 → FAT[5]=4 → FAT[4]=FFF` (EOC) → Chuỗi: **`6-9-8-7-3-5-4`**.",
            )

    if "đĩa 1 gb" in qt_low and "4k" in qt_low and "vector bit" in qt_low:
        return (
            "Tính tổng số khối trên đĩa (`Dung lượng đĩa ÷ Kích thước khối`), mỗi khối tốn `1 bit` → đổi kích thước bitmap ra byte rồi chia cho `4KB`.",
            existing_exp or "Số khối đĩa = `1 GB / 4 KB = 2^30 / 2^12 = 2^18` khối → Bitmap cần `2^18 bits = 2^15 bytes = 32 KB` = `32 KB / 4 KB = 8 khối`.",
        )

    if any(k in t for k in ["sstf", "ssf", "elevator", "c-scan", "scan", "look", "fcfs"]) and any(k in t for k in ["đầu từ", "đầu đọc", "cylinder"]):
        if "sstf" in t or "ssf" in t:
            hint = "SSTF: Ở mỗi bước, tính khoảng cách `|vị trí hiện tại − ứng viên|` và luôn chọn yêu cầu gần đầu từ nhất."
        elif "c-scan" in t:
            hint = "C-SCAN: Quét một chiều tới biên đĩa, nhảy vòng về biên đầu kia không phục vụ lúc về, rồi quét tiếp cùng chiều."
        elif "fcfs" in qt_low:
            hint = "FCFS lập lịch đĩa: phục vụ các yêu cầu theo đúng thứ tự xuất hiện trong hàng đợi."
        else:
            hint = "SCAN / Elevator / LOOK: Phục vụ hết các yêu cầu theo hướng đang đi trước (SCAN đi tới biên, LOOK dừng ở yêu cầu xa nhất), sau đó mới đảo chiều."
        exp = existing_exp or f"Theo quy tắc lập lịch đầu đọc đĩa tương ứng, trình tự/kết quả đúng là: **{correct_summary}**."
        return hint, exp

    if "bitmap" in t and "file a" in t:
        hint = "Vẽ 20 bit (bit 0 = `1` cho Root). Khi ghi file liên tục, tìm cụm bit `0` liên tiếp **đầu tiên** đủ độ dài; khi xóa file, trả các bit của file đó về `0`."
        exp = existing_exp or f"Ban đầu: `1` + 19 số `0`. Ghi A(6) → bit 1..6; ghi B(5) → bit 7..11; xóa A → bit 1..6 trống (chỉ 6 ô, không đủ cho C=8!); ghi C(8) → bit 12..19; xóa B → bit 7..11 về 0. Kết quả: **{correct_summary}**."
        return hint, exp

    # Fix specific cross-chapter concept collisions before generic rules
    if "khối dữ liệu có kích thước cố định của bộ nhớ vật lý" in qt_low:
        return (
            "Phân biệt trong Paging: không gian địa chỉ ảo chia thành **Page (trang)**, còn bộ nhớ vật lý (RAM) chia thành các khung kích thước tương ứng.",
            existing_exp or "Trong kỹ thuật phân trang, bộ nhớ vật lý được chia thành các khối cố định gọi là **Page frame (khung trang)** có cùng kích thước với Page của bộ nhớ logic.",
        )

    if "nối cột a và cột b" in qt_low and "buddy system" in qt_low:
        return (
            "Ghép từng khái niệm: Swapping hoán đổi tiến trình với đĩa; Thrashing làm tụt hiệu suất do lỗi trang liên tục; C-SCAN/Elevator là lập lịch đĩa; Buddy system cấp phát bộ nhớ.",
            existing_exp or "`(1) Swapping` → `(d)` chuyển dữ liệu đến/đi ở đĩa; `(2) Thrashing` → `(a)` giảm hiệu suất nghiêm trọng; `(3) Disk scheduling` → `(b)` C-SCAN/Elevator; `(4) Buddy system` → `(c)` quản lý bộ nhớ.",
        )

    if "xoá thư mục" in qt_low or "xóa thư mục" in qt_low or "xem danh sách tất cả tập tin" in qt_low:
        return (
            "Trong Bash: xóa thư mục cần cờ đệ quy `-r` và phải bọc ngoặc kép hoặc escape `\\ ` nếu tên có dấu cách; xem cả file ẩn (`.`) dùng `ls -a` kết hợp `-l`.",
            existing_exp or f"Cú pháp lệnh Linux/Bash chính xác là: **{correct_summary}** (lưu ý `rm` xóa thư mục phải có `-r`, khoảng trắng phải escape bằng `\\ ` hoặc dấu nháy kép; `ls -la` liệt kê chi tiết gồm cả file ẩn).",
        )

    if ("open được gọi" in qt_low or "file đang đến" in qt_low):
        return (
            "Phân biệt: `CREATE` báo hệ thống tạo file mới & thiết lập thuộc tính ban đầu; `OPEN` nạp thuộc tính và danh sách địa chỉ đĩa của file vào RAM để truy cập nhanh.",
            existing_exp or (
                "`CREATE` dùng để khai báo tạo tập tin mới và gắn thuộc tính; còn `OPEN` tìm file và nạp thuộc tính + bảng địa chỉ khối đĩa vào bộ nhớ chính (bảng open-file) giúp các lệnh đọc/ghi kế tiếp không phải tra lại thư mục trên đĩa."
            ),
        )

    if "cách cài đặt hệ thống tập tin nào" in qt_low:
        return (
            "So sánh 4 cách cấp phát file: Liên tục (nhanh, bị phân mảnh ngoài); Danh sách liên kết (không phân mảnh ngoài, không cần FAT, truy cập ngẫu nhiên chậm); FAT (bảng ở RAM); I-node/chỉ mục (tốt cho hệ thống lớn).",
            existing_exp or f"Trong quản lý không gian tập tin trên đĩa: phương pháp phù hợp với mô tả của đề là **{correct_summary}**.",
        )

    concept_rules = [
        (["chống phân mảnh", "defragmentation"],
         "Chống phân mảnh đĩa (Defragmentation) sắp xếp lại các mảnh của file nằm rải rác trên ổ đĩa về liền kề nhau (khác với nén RAM).",
         "Chống phân mảnh đĩa gom các block rời rạc của cùng một tập tin về liên tiếp nhau trên đĩa cứng để giảm thời gian di chuyển đầu đọc và tăng tốc độ đọc/ghi."),
        (["pcb", "process control block", "process table"],
         "PCB là cấu trúc dữ liệu quản lý tiến trình (PID, trạng thái, thanh ghi, con trỏ file, lập lịch...), không chứa mã khởi động (Bootstrap) hay dữ liệu bên ngoài tiến trình.",
         "PCB (Process Control Block) nằm trong Process Table của HĐH, lưu trạng thái, bộ đếm chương trình PC, thanh ghi CPU, thông tin lập lịch và tài nguyên của tiến trình."),
        (["chuyển đổi giữa các tiến trình", "context switch", "chuyển ngữ cảnh"],
         "Khi chuyển ngữ cảnh (Context Switch) giữa hai tiến trình, HĐH phải lưu trạng thái thanh ghi CPU (PC, SP, PSW...), còn TLB/bộ đệm hay dữ liệu không cần lưu vào PCB.",
         "Context switch lưu trạng thái CPU hiện tại (thanh ghi, PC, SP, PSW) vào PCB của tiến trình cũ và nạp từ PCB của tiến trình mới; TLB sẽ được flush/gắn ASID chứ không cần lưu."),
        (["thông dịch", "shell", "command interpreter"],
         "Trong Linux/UNIX, chương trình giao diện dòng lệnh nhận và thông dịch lệnh người dùng gửi cho kernel thực thi được gọi là gì?",
         "Shell (như Bash, sh, zsh) là bộ thông dịch lệnh (command interpreter) nhận lệnh từ người dùng và gọi thực thi chương trình/system call tương ứng."),
        (["chế độ kép", "dual-mode", "kernel mode", "user mode", "mode bit", "system call", "lời gọi hệ thống", "trap"],
         "Nhớ cơ chế Dual-mode: Tiến trình ở User mode (bit=1) không thể tự gọi thẳng hàm kernel mà phải phát lệnh ngắt mềm (trap) để chuyển sang Kernel mode (bit=0).",
         "System call là cầu nối giữa tiến trình User mode và dịch vụ của HĐH. Lệnh trap chuyển CPU từ User mode sang Kernel mode để kernel thực thi dịch vụ an toàn."),
        (["bios", "cmos", "mbr", "master boot", "boot"],
         "Phân biệt vai trò khi khởi động: BIOS (ROM/Flash) lo I/O mức thấp, CMOS lưu cấu hình & danh sách thiết bị boot, MBR (Sector 0) chứa Partition Table đánh dấu phân vùng Active.",
         "Khi bật máy, BIOS đọc danh sách thiết bị boot trong CMOS, nạp Sector 0 (MBR - 512B, chữ ký 55AA), kiểm tra cờ Active trong bảng phân vùng (4×16B) để nạp Boot Sector của HĐH."),
        (["client-server", "microkernel", "monolithic", "phân lớp", "kiến trúc", "hệ thống phân tán"],
         "Đặc điểm kiến trúc HĐH: Monolithic chạy chung trong kernel; Microkernel tối giản kernel; Client-Server đặt các server dịch vụ ở user mode và giao tiếp qua message passing (phù hợp hệ phân tán).",
         "Trong mô hình Client-Server, các server chạy ở chế độ user và giao tiếp với client bằng truyền thông điệp (message passing) qua kernel, phù hợp cho hệ phân tán."),
        (["text segment", "data segment", "stack", "heap"],
         "Phân biệt vùng nhớ tiến trình: Text segment chứa mã lệnh thực thi (read-only, kích thước cố định); Data segment chứa biến toàn cục/tĩnh/chuỗi/mảng (có thể tăng/swap).",
         "Text segment do compiler/assembler tạo ra chứa mã thực thi nên thường chỉ đọc (read-only) và không tăng kích thước; Data segment lưu dữ liệu biến/mảng/chuỗi."),
        (["thread", "tuyến", "tiểu trình", "luồng", "multithread", "local scheduling", "global scheduling"],
         "Các thread trong cùng 1 tiến trình dùng chung Code, Data, Heap, file; nhưng MỖI thread có Stack và tập thanh ghi (PC, SP) riêng. User-level thread dùng Local scheduling.",
         "Các thread cùng tiến trình chia sẻ không gian địa chỉ (code, data, file) nhưng bắt buộc có Stack và thanh ghi riêng để thực thi độc lập."),
        (["fork", "exit", "kill", "daemon"],
         "fork() nhân bản tiến trình cha (tạo tổng 2^n tiến trình, tức thêm 2^n − 1 con mới). Kết thúc bình thường trong Linux dùng exit(). Tiến trình chạy nền là daemon.",
         "Tiến trình Linux kết thúc bình thường qua system call exit(). Tiến trình chạy nền xử lý dịch vụ (in ấn, web, email) gọi là daemon."),
        (["fcfs", "sjf", "srtf", "round robin", "lập lịch", "điều phối", "starvation", "lottery"],
         "So sánh lập lịch CPU: FCFS đơn giản theo thứ tự đến; SJF/SRTF tối ưu thời gian chờ nhưng có thể gây Starvation cho tiến trình dài; RR dùng quantum đảm bảo công bằng.",
         "SJF/SRTF ưu tiên công việc ngắn nhất nên giảm thời gian chờ trung bình nhưng tiến trình dài có thể bị đói (starvation). Round Robin chia đều CPU theo lượng tử thời gian."),
        (["semaphore", "mutex", "test-and-set", "tsl", "sleep", "wakeup", "vùng găng", "miền găng", "critical", "race", "triết gia", "busy"],
         "Phân biệt Busy Waiting (TSL, kiểm tra liên tục → tốn CPU) và Sleep/Wakeup (chặn tiến trình khi chưa vào CS → không tốn CPU). Semaphore gồm Binary và Counting.",
         "Giải pháp đồng bộ phải đảm bảo loại trừ tương hỗ trong vùng găng (Critical Section). Sleep/Wakeup giúp không lãng phí CPU; Semaphore là biến nguyên dùng P/V để đồng bộ."),
        (["deadlock", "bế tắc", "tắc nghẽn", "coffman", "banker", "ngân hàng", "phòng ngừa"],
         "Nhớ 4 điều kiện Coffman (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) và 4 chiến lược: Ostrich (bỏ qua), Detection & Recovery, Banker (tránh), Prevention (phá 1 điều kiện).",
         "Banker kiểm tra trạng thái an toàn trước khi cấp tài nguyên (Dự báo & Tránh - áp dụng khi xác suất nhỏ, tổn thất lớn). Phòng ngừa phá 1 điều kiện Coffman (khi bế tắc hay xảy ra)."),
        (["phân mảnh", "fragmentation", "first fit", "first-fit", "best fit", "best-fit", "worst fit", "worst-fit", "next fit", "swapping", "phân đoạn", "base-limit"],
         "Phân biệt: Phân mảnh NỘI (lãng phí bên trong trang/khối cố định - Paging) vs Phân mảnh NGOÀI (trống rải rác - cấp phát động/Segmentation). Best Fit chọn ô nhỏ nhất đủ dùng; First Fit chọn ô đầu tiên.",
         "Paging chia bộ nhớ thành frame cố định nên loại bỏ phân mảnh ngoài nhưng gây phân mảnh nội. Cấp phát động (First/Best/Worst Fit) và Segmentation gây phân mảnh ngoài."),
        (["modified", "dirty", "reference", "present", "lỗi trang", "page fault", "second chance", "nru", "aging", "belady", "bảng trang", "eat"],
         "Nhớ vai trò các bit trong Page Table Entry: P/A (có trong RAM hay gây Page Fault), R (vừa được tham chiếu), M (đã sửa đổi — nếu M=0 thì không cần ghi ra đĩa khi thay trang).",
         "Bit Present/Absent xác định lỗi trang (Page Fault). Bit M giảm thời gian thay trang vì trang chưa sửa không cần ghi lại ra đĩa. Bit R được dùng trong NRU, Second Chance và Aging."),
        (["dma", "driver", "độc lập", "thiết bị character", "thiết bị block", "vào/ra", "vào ra", "xuất nhập", "recalibrate", "format ở mức thấp", "format mức thấp"],
         "Phân biệt 4 lớp phần mềm I/O: Interrupt Handler → Driver (nạp thanh ghi phần cứng) → Độc lập thiết bị (đặt tên, bảo vệ/quyền, đệm, định khối) → Mức User (API/spooling).",
         "DMA truyền khối dữ liệu trực tiếp giữa thiết bị và RAM giúp giảm tải CPU. Thiết bị Character truyền dãy ký tự liên tiếp (put/get, không seek); thiết bị Block đọc/ghi theo khối độc lập."),
        (["cd /", "cd ~", "cd .."],
         "Đường dẫn bắt đầu bằng `/` tính từ gốc hệ thống (root); `~` là thư mục home của user (`/home/userx`); `..` lùi lên thư mục cha 1 cấp.",
         "Trong cây thư mục Linux, `/Pictures/...` là sai nếu `Pictures` nằm trong `/home/userx/Pictures`; các đường dẫn `../`, `~/Pictures/...` và `/home/userx/Pictures/...` đều trỏ đúng đích."),
        (["root", "fat", "cluster", "i-node", "inode", "magic number", "thư mục", "directory", "unix", "ext4", "hoa, thường", "thường, hoa"],
         "Nhớ trình tự đọc file FAT: Root → FAT → Data. I-node lưu thuộc tính & địa chỉ đĩa (không lưu tên file). UNIX/Linux phân biệt chữ hoa/thường; đường dẫn `/` từ gốc, `..` là cha.",
         "Hầu hết HĐH dùng cây thư mục (Tree). Trên FAT thứ tự truy cập là Root → FAT → Data. UNIX/Linux phân biệt chữ hoa và chữ thường trong tên file."),
    ]

    qt_low = qt.lower()
    for search_text in (qt_low, t):
        for kws, h_txt, e_txt in concept_rules:
            if any(k in search_text for k in kws):
                exp = existing_exp if existing_exp else f"{e_txt}\n→ Đáp án đúng: {correct_summary}."
                return h_txt, exp

    hint = f"Hãy liên hệ kiến thức cốt lõi của Chương {q.get('chapter', '')}: xác định khái niệm trung tâm và loại trừ các phương án sai bản chất."
    exp = existing_exp if existing_exp else f"Theo kiến thức Nguyên lý Hệ điều hành, phương án chính xác là: {correct_summary}."
    return hint, exp


def main():
    all_items = []
    anhtoan_files = [
        ("ANHTOAN/ThiCK.txt", "thick"),
        ("ANHTOAN/All_DeLH_HDHcki1.txt", "de_lh_cki1"),
        ("ANHTOAN/All_DeQ.txt", "de_q"),
        ("ANHTOAN/All_midtermexam_k22_k23.txt", "midterm_k22_k23"),
        ("ANHTOAN/GG_Form (1).txt", "gg_form"),
        ("ANHTOAN/Chi_Thao.txt", "chi_thao"),
        ("ANHTOAN/All_DeAlbum.txt", "de_album"),
    ]
    for rel, eid in anhtoan_files:
        path = os.path.join(NLH_ROOT, rel)
        with open(path, encoding="utf-8", errors="replace") as f:
            raw_txt = f.read().replace("□", "[ ]")
        tmp_items = parse_anhtoan_text(raw_txt, os.path.basename(rel), eid)
        print(f"{rel:40s} -> {len(tmp_items)} Qs")
        all_items.extend(tmp_items)

    hn14 = parse_hn14_docx(os.path.join(NLH_ROOT, "CHIHN/HN14.docx"))
    print(f"{'CHIHN/HN14.docx':40s} -> {len(hn14)} Qs")
    all_items.extend(hn14)

    th = parse_tonghop_pdf(os.path.join(NLH_ROOT, "ANHMANH/tonghopcauhoitracnghiemhdh-130529183632-phpapp02.pdf"))
    print(f"{'ANHMANH/tonghop_BKHN.pdf':40s} -> {len(th)} Qs")
    all_items.extend(th)

    nh = parse_ngan_hang_pdf(os.path.join(NLH_ROOT, "ANHMANH/ngan_hang_nlchdh_414.pdf"))
    print(f"{'ANHMANH/ngan_hang_414.pdf':40s} -> {len(nh)} Qs")
    all_items.extend(nh)

    # Apply fixes BEFORE deduplication so normalized keys/options match cleanly
    fixed_items = []
    for it in all_items:
        fixed = sanitize_and_fix_question(it)
        if fixed is not None:
            fixed_items.append(fixed)

    fixed_items.sort(key=lambda x: SOURCE_PRIORITY.get(x["source"], 0), reverse=True)

    dedup = {}
    for it in fixed_items:
        opt_sig = "|".join(sorted(norm_stem(o["text"])[:45] for o in it["options"]))
        key = norm_stem(it["question"]) + "::" + opt_sig
        if key not in dedup:
            it["examSets"] = [it["examSet"]] if it["examSet"] else []
            it["sources"] = [it["source"]]
            dedup[key] = it
        else:
            existing = dedup[key]
            if it["examSet"] and it["examSet"] not in existing["examSets"]:
                existing["examSets"].append(it["examSet"])
            if it["source"] not in existing["sources"]:
                existing["sources"].append(it["source"])
            if len(it["explanation"]) > len(existing["explanation"]):
                existing["explanation"] = it["explanation"]

    questions = list(dedup.values())
    chap_counts = Counter()
    for idx, q in enumerate(questions, 1):
        opts_txt = " ".join(o["text"] for o in q["options"])
        chap, topic = classify_chapter(q["question"], opts_txt)
        q["id"] = f"Q{idx:04d}"
        q["chapter"] = chap
        q["topic"] = topic
        q["multi"] = len(q["correct"]) > 1 or bool(
            re.search(r"chọn nhiều|trả lời nhiều|lựa chọn nhiều|chọn tất cả", q["question"], re.I)
        )
        hint, exp = generate_hint_and_explanation(q)
        q["hint"] = hint
        q["explanation"] = exp
        q["extId"] = assign_extended_topic(q)
        q.pop("examSet", None)
        q.pop("source", None)
        chap_counts[chap] += 1

    print("\n=== CHAPTER DISTRIBUTION ===")
    for c in sorted(chap_counts):
        print(f"Chương {c}: {chap_counts[c]} câu")
    print(f"TOTAL UNIQUE QUESTIONS: {len(questions)}")

    exam_sets = [
        {"id": "thick", "name": "Đề Thi Cuối Kỳ (Có giải thích chuẩn)", "durationMin": 30, "badge": "Chuẩn CK"},
        {"id": "de_lh_cki1", "name": "Đề Cuối Kỳ HK1 (Bộ đầy đủ)", "durationMin": 60, "badge": "58 câu"},
        {"id": "gg_form", "name": "Đề Thực hành Google Form", "durationMin": 50, "badge": "50 câu"},
        {"id": "midterm_k22_k23", "name": "Đề Tổng hợp K22–K23", "durationMin": 50, "badge": "Đa dạng"},
        {"id": "de_q", "name": "Đề Ôn Cuối Kỳ (Bộ Q)", "durationMin": 40, "badge": "34 câu"},
        {"id": "chi_thao", "name": "Đề Chị Thảo", "durationMin": 25, "badge": "21 câu"},
        {"id": "de_album", "name": "Đề Tổng hợp Ảnh (Album)", "durationMin": 20, "badge": "Thực chiến"},
    ]
    for es in exam_sets:
        cnt = sum(1 for q in questions if es["id"] in q["examSets"])
        es["count"] = cnt
        print(f"ExamSet {es['id']:18s}: {cnt} Qs")

    payload = {
        "chapters": CHAPTER_META,
        "knowledgeCards": KNOWLEDGE_CARDS,
        "extendedTopics": EXTENDED_TOPICS,
        "examSets": exam_sets,
        "questions": questions,
    }

    out_dir = os.path.join(QUIZ_ROOT, "data")
    os.makedirs(out_dir, exist_ok=True)
    js_path = os.path.join(out_dir, "quiz_data.js")
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from verified OS Principles question banks & lecture slides\n")
        f.write("window.OS_QUIZ_DATA = ")
        json.dump(payload, f, ensure_ascii=False)
        f.write(";\n")
    print(f"\nExported -> {js_path} ({os.path.getsize(js_path)/1024:.1f} KB)")


if __name__ == "__main__":
    main()
