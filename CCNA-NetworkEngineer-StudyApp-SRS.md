# Software Requirements Specification (SRS)
## Network Engineer / CCNA Study & Practice Web App

**Version:** 1.0  
**Date:** 20/12/2026  
**Status:** Draft for Development  
**Target Users:** Người chuẩn bị phỏng vấn Network Engineer và/hoặc thi CCNA 200-301

---

## 1. Introduction

### 1.1 Purpose
Xây dựng web app hỗ trợ ôn tập cấp tốc kiến thức Network Engineer và CCNA. App tập trung vào **hiểu đúng bản chất**, **trực quan hóa**, và **thực hành được**, thay vì chỉ đọc lý thuyết.

### 1.2 Scope
- Ôn tập các chủ đề cốt lõi CCNA 200-301 (v1.1 chủ yếu, có ghi chú v2.0)
- Trực quan hóa các khái niệm khó (subnetting, VLAN/STP, OSPF, routing decision, ACL…)
- Thực hành (tính toán, chọn đáp án, giải thích từng bước)
- Ngân hàng câu hỏi phỏng vấn Network Engineer
- Chạy local hoặc deploy lên VPS (static + API nhẹ hoặc full Next.js)

### 1.3 Definitions
| Term | Meaning |
|------|---------|
| CCNA | Cisco Certified Network Associate (200-301) |
| VLSM | Variable Length Subnet Masking |
| STP | Spanning Tree Protocol |
| DR/BDR | Designated Router / Backup Designated Router |
| AD | Administrative Distance |

---

## 2. Overall Description

### 2.1 Product Perspective
Web application responsive, có thể chạy offline một phần (PWA optional), hoặc full online. Ưu tiên độ chính xác kỹ thuật cao hơn giao diện đẹp.

### 2.2 User Characteristics
- Người đang chuẩn bị phỏng vấn Network Engineer (junior → mid)
- Người ôn CCNA
- Có kiến thức mạng cơ bản hoặc đang học từ đầu

### 2.3 Constraints
- Nội dung phải chính xác theo chuẩn Cisco CCNA
- Trực quan hóa phải giúp hiểu đúng, không gây hiểu lầm
- Không quá phức tạp về UI (tránh “cầu kỳ”)

---

## 3. Functional Requirements

### 3.1 Module Tổng quan (Dashboard)
- Hiển thị các domain CCNA với trọng số:
  - Network Fundamentals (20%)
  - Network Access (20%)
  - IP Connectivity (25%)
  - IP Services (10%)
  - Security Fundamentals (15%)
  - Automation & Programmability (10%)
- Tiến độ học tập (nếu có lưu local)
- Lối tắt đến các công cụ thực hành

### 3.2 Module Subnetting (Ưu tiên cao nhất)

**Yêu cầu chức năng:**
- Nhập IP + CIDR (ví dụ `192.168.10.77/26`)
- Tính và hiển thị:
  - Subnet mask (dotted decimal)
  - Wildcard mask
  - Network address
  - Broadcast address
  - First usable host
  - Last usable host
  - Số usable hosts
  - Block size
- **Trực quan hóa:**
  - Biểu diễn dải địa chỉ theo block
  - Highlight vị trí của IP đầu vào trong block
  - So sánh binary đơn giản (optional, chỉ khi cần)
- Chế độ luyện tập:
  - Random IP + prefix
  - Người dùng nhập các giá trị → hệ thống kiểm tra đúng/sai + giải thích từng bước
- Hỗ trợ VLSM cơ bản: cho nhiều yêu cầu host, gợi ý cách chia

### 3.3 Module Switching & VLAN

**Nội dung trực quan:**
- Access port vs Trunk port
- Native VLAN mismatch (minh họa frame tagged/untagged)
- STP: Root Bridge election, Port roles (Root, Designated, Blocking)
- EtherChannel (LACP) concept

**Thực hành:**
- Cho topology đơn giản → xác định Root Bridge, port role
- Câu hỏi về native VLAN mismatch hậu quả

### 3.4 Module Routing & OSPF

**Trực quan hóa:**
- Routing table interpretation (longest prefix match → AD → metric)
- OSPF neighbor states (Down → Init → 2-Way → Full)
- DR/BDR election trên multi-access network
- Administrative Distance so sánh (Connected 0, Static 1, OSPF 110…)

**Thực hành:**
- Cho routing table mẫu → hỏi next-hop cho một destination
- Cho thông số OSPF (Router ID, Priority) → xác định DR/BDR

### 3.5 Module Security & Services

- ACL: Standard vs Extended, vị trí đặt (near source / near destination)
- NAT/PAT concept (optional visual)
- DHCP DORA process
- Port Security, DHCP Snooping (mô tả + scenario)

### 3.6 Module Troubleshooting

- Scenario-based: “PC ping được gateway nhưng không vào được website”
- Hướng dẫn bottom-up hoặc divide-and-conquer
- Liệt kê lệnh kiểm tra phổ biến:
  - `show ip interface brief`
  - `show interfaces`
  - `show vlan`
  - `show interfaces trunk`
  - `show ip route`
  - `show ip ospf neighbor`
  - `show access-lists`

### 3.7 Module Interview Q&A

- Ngân hàng câu hỏi phân loại theo chủ đề
- Mỗi câu có:
  - Câu hỏi
  - Đáp án ngắn
  - Giải thích chi tiết
  - Lệnh liên quan (nếu có)
- Chế độ ôn: hiện câu hỏi trước, click để xem đáp án

### 3.8 Module Quiz

- Quiz theo chủ đề hoặc mixed
- Hiển thị giải thích sau mỗi câu
- Tính điểm + review câu sai

---

## 4. Non-Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-01 | Nội dung chính xác theo CCNA 200-301 | Must |
| NFR-02 | Trực quan hóa rõ ràng, không gây hiểu nhầm | Must |
| NFR-03 | Responsive (mobile + desktop) | High |
| NFR-04 | Load nhanh, tương tác mượt | High |
| NFR-05 | Có thể deploy dễ lên VPS (Docker hoặc static + Node) | High |
| NFR-06 | Dữ liệu lưu localStorage (tiến độ, lịch sử) | Medium |
| NFR-07 | Hỗ trợ offline cơ bản (PWA optional) | Low |

---

## 5. UI/UX Requirements

- Giao diện tối (dark mode) hoặc sáng sạch, ưu tiên dễ đọc lâu
- Mỗi khái niệm khó phải có **ít nhất 1 visualization**
- Visualization ưu tiên:
  - Diagram đơn giản (SVG hoặc Canvas nhẹ)
  - Highlight + annotation
  - Step-by-step animation nhẹ (không bắt buộc)
- Không dùng animation phức tạp gây phân tâm

---

## 6. Content Accuracy Requirements

- Tất cả công thức subnetting phải đúng:
  - Usable hosts = \( 2^{32 - prefix} - 2 \)
  - Block size = \( 256 - \) mask_octet
- OSPF AD = 110, Static = 1, Connected = 0
- VLAN = broadcast domain, Subnet = Layer 3 boundary
- Standard ACL chỉ match source IP
- Mọi giải thích phải có thể verify bằng Cisco documentation hoặc Packet Tracer

---

## 7. Recommended Tech Stack

**Khuyến nghị (phù hợp hướng B):**

| Layer | Technology | Lý do |
|-------|------------|-------|
| Frontend | Next.js (App Router) + React + TypeScript | SSR/SSG tốt, dễ deploy VPS |
| UI | Tailwind CSS + shadcn/ui | Nhanh, sạch, không cầu kỳ |
| Visualization | SVG + React hoặc D3 nhẹ / custom SVG | Kiểm soát tốt, chính xác |
| State | Zustand hoặc React Context | Đơn giản |
| Deploy | Docker + nginx hoặc Node trực tiếp trên VPS | Dễ quản lý |
| Database | Không bắt buộc (localStorage) hoặc SQLite nếu cần | Giữ đơn giản |

**Alternative nhẹ hơn:** Vue 3 + Vite + Tailwind (nếu thích Vue hơn React).

---

## 8. Data Structure (Content)

Mỗi topic nên có cấu trúc:

```json
{
  "id": "subnetting-basics",
  "title": "Subnetting Basics",
  "domain": "Network Fundamentals",
  "explanation": "...",
  "visualization": "subnet-block",
  "practice": [...],
  "interviewQuestions": [...]
}
```

---

## 9. Acceptance Criteria

- [ ] Người dùng có thể tính đúng subnet bất kỳ IP/CIDR phổ biến
- [ ] Hiểu được sự khác biệt Access vs Trunk, Native VLAN mismatch
- [ ] Đọc được routing table và giải thích thứ tự chọn route
- [ ] Biết DR/BDR được bầu như thế nào
- [ ] Trả lời được các câu phỏng vấn phổ biến kèm giải thích
- [ ] App chạy được local và deploy được lên VPS

---

## 10. Future Enhancements (Out of Scope hiện tại)

- Spaced repetition (SM-2)
- Packet Tracer integration / lab guide
- Multi-user + progress tracking server-side
- AI giải thích thêm (optional)

---

## 11. Notes về CCNA Version

- Hiện tại (đến 02/02/2027): **CCNA 200-301 v1.1**
- Từ 03/02/2027: **CCNA 200-301 v2.0** (thêm OSPFv3, HSRP/VRRP chi tiết hơn, AI in network ops…)
- App nên ưu tiên v1.1, có thể thêm badge “v2.0” cho nội dung mới sau này.

---

**End of SRS**
