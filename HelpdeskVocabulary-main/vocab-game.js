// ==========================================
// 1. DỮ LIỆU TỪ VỰNG (Bạn có thể thêm tiếp vào đây)
// ==========================================
const vocabulary = [
  
    // ======================================================
// Customer Support
// ======================================================

{ en: "support ticket", vi: "phiếu hỗ trợ", category: "Customer Support", level: 1 },
{ en: "customer inquiry", vi: "yêu cầu của khách hàng", category: "Customer Support", level: 1 },
{ en: "technical support", vi: "hỗ trợ kỹ thuật", category: "Customer Support", level: 1 },
{ en: "remote support", vi: "hỗ trợ từ xa", category: "Customer Support", level: 1 },
{ en: "onsite support", vi: "hỗ trợ tại chỗ", category: "Customer Support", level: 1 },
{ en: "live chat", vi: "trò chuyện trực tuyến", category: "Customer Support", level: 1 },
{ en: "email support", vi: "hỗ trợ qua email", category: "Customer Support", level: 1 },
{ en: "phone support", vi: "hỗ trợ qua điện thoại", category: "Customer Support", level: 1 },
{ en: "case number", vi: "mã yêu cầu hỗ trợ", category: "Customer Support", level: 1 },
{ en: "case status", vi: "trạng thái yêu cầu", category: "Customer Support", level: 1 },

{ en: "service request", vi: "yêu cầu dịch vụ", category: "Customer Support", level: 1 },
{ en: "feature request", vi: "yêu cầu tính năng", category: "Customer Support", level: 2 },
{ en: "bug report", vi: "báo cáo lỗi", category: "Customer Support", level: 1 },
{ en: "issue report", vi: "báo cáo sự cố", category: "Customer Support", level: 1 },
{ en: "system information", vi: "thông tin hệ thống", category: "Customer Support", level: 1 },
{ en: "system log", vi: "nhật ký hệ thống", category: "Customer Support", level: 1 },
{ en: "diagnostic information", vi: "thông tin chẩn đoán", category: "Customer Support", level: 2 },
{ en: "log file", vi: "tệp nhật ký", category: "Customer Support", level: 1 },
{ en: "debug log", vi: "nhật ký gỡ lỗi", category: "Customer Support", level: 2 },
{ en: "event log", vi: "nhật ký sự kiện", category: "Customer Support", level: 2 },

{ en: "firmware version", vi: "phiên bản firmware", category: "Customer Support", level: 1 },
{ en: "hardware model", vi: "mẫu phần cứng", category: "Customer Support", level: 1 },
{ en: "serial number", vi: "số sê-ri", category: "Customer Support", level: 1 },
{ en: "product key", vi: "mã sản phẩm", category: "Customer Support", level: 1 },
{ en: "purchase date", vi: "ngày mua", category: "Customer Support", level: 1 },
{ en: "proof of purchase", vi: "hóa đơn mua hàng", category: "Customer Support", level: 2 },
{ en: "warranty period", vi: "thời hạn bảo hành", category: "Customer Support", level: 1 },
{ en: "warranty service", vi: "dịch vụ bảo hành", category: "Customer Support", level: 1 },
{ en: "replacement unit", vi: "thiết bị thay thế", category: "Customer Support", level: 2 },
{ en: "repair service", vi: "dịch vụ sửa chữa", category: "Customer Support", level: 1 },

{ en: "customer satisfaction", vi: "mức độ hài lòng của khách hàng", category: "Customer Support", level: 2 },
{ en: "follow up", vi: "theo dõi sau hỗ trợ", category: "Customer Support", level: 1 },
{ en: "feedback", vi: "phản hồi", category: "Customer Support", level: 1 },
{ en: "escalation", vi: "chuyển cấp xử lý", category: "Customer Support", level: 2 },
{ en: "escalate the case", vi: "chuyển vụ việc lên cấp cao hơn", category: "Customer Support", level: 2 },
{ en: "priority", vi: "mức độ ưu tiên", category: "Customer Support", level: 1 },
{ en: "urgent issue", vi: "sự cố khẩn cấp", category: "Customer Support", level: 1 },
{ en: "critical issue", vi: "sự cố nghiêm trọng", category: "Customer Support", level: 2 },
{ en: "temporary solution", vi: "giải pháp tạm thời", category: "Customer Support", level: 2 },
{ en: "permanent solution", vi: "giải pháp lâu dài", category: "Customer Support", level: 2 },

{ en: "knowledge base", vi: "cơ sở kiến thức", category: "Customer Support", level: 2 },
{ en: "user guide", vi: "hướng dẫn sử dụng", category: "Customer Support", level: 1 },
{ en: "quick start guide", vi: "hướng dẫn bắt đầu nhanh", category: "Customer Support", level: 1 },
{ en: "administrator guide", vi: "hướng dẫn quản trị", category: "Customer Support", level: 2 },
{ en: "installation guide", vi: "hướng dẫn cài đặt", category: "Customer Support", level: 1 },
{ en: "release notes", vi: "ghi chú phát hành", category: "Customer Support", level: 2 },
{ en: "known issue", vi: "lỗi đã biết", category: "Customer Support", level: 2 },
{ en: "workaround", vi: "giải pháp thay thế tạm thời", category: "Customer Support", level: 2 },
{ en: "best practice", vi: "thực tiễn tốt nhất", category: "Customer Support", level: 2 },
{ en: "recommended configuration", vi: "cấu hình được khuyến nghị", category: "Customer Support", level: 2 },

{ en: "collect logs", vi: "thu thập nhật ký", category: "Customer Support", level: 1 },
{ en: "remote session", vi: "phiên điều khiển từ xa", category: "Customer Support", level: 1 },
{ en: "screen sharing", vi: "chia sẻ màn hình", category: "Customer Support", level: 1 },
{ en: "reproduce the issue", vi: "tái hiện lỗi", category: "Customer Support", level: 2 },
{ en: "verify the problem", vi: "xác minh sự cố", category: "Customer Support", level: 2 },
{ en: "confirm the result", vi: "xác nhận kết quả", category: "Customer Support", level: 1 },
{ en: "provide details", vi: "cung cấp chi tiết", category: "Customer Support", level: 1 },
{ en: "additional information", vi: "thông tin bổ sung", category: "Customer Support", level: 1 },
{ en: "thank you for your patience", vi: "cảm ơn bạn đã kiên nhẫn", category: "Customer Support", level: 1 },
{ en: "please let us know", vi: "vui lòng cho chúng tôi biết", category: "Customer Support", level: 1 },

// ======================================================
// Troubleshooting
// ======================================================

{ en: "troubleshoot", vi: "xử lý sự cố", category: "Troubleshooting", level: 1 },
{ en: "troubleshooting guide", vi: "hướng dẫn xử lý sự cố", category: "Troubleshooting", level: 1 },
{ en: "diagnose the issue", vi: "chẩn đoán sự cố", category: "Troubleshooting", level: 1 },
{ en: "identify the cause", vi: "xác định nguyên nhân", category: "Troubleshooting", level: 1 },
{ en: "root cause", vi: "nguyên nhân gốc", category: "Troubleshooting", level: 2 },
{ en: "root cause analysis", vi: "phân tích nguyên nhân gốc", category: "Troubleshooting", level: 2 },
{ en: "replicate the issue", vi: "tái hiện lỗi", category: "Troubleshooting", level: 2 },
{ en: "intermittent issue", vi: "lỗi xảy ra không thường xuyên", category: "Troubleshooting", level: 2 },
{ en: "unexpected behavior", vi: "hoạt động bất thường", category: "Troubleshooting", level: 2 },
{ en: "system crash", vi: "hệ thống bị treo", category: "Troubleshooting", level: 1 },

{ en: "system freeze", vi: "hệ thống bị đứng", category: "Troubleshooting", level: 1 },
{ en: "kernel panic", vi: "lỗi kernel panic", category: "Troubleshooting", level: 3 },
{ en: "boot failure", vi: "lỗi khởi động", category: "Troubleshooting", level: 1 },
{ en: "boot loop", vi: "khởi động lặp", category: "Troubleshooting", level: 2 },
{ en: "startup failure", vi: "không thể khởi động", category: "Troubleshooting", level: 1 },
{ en: "shutdown unexpectedly", vi: "tắt máy đột ngột", category: "Troubleshooting", level: 1 },
{ en: "restart unexpectedly", vi: "khởi động lại đột ngột", category: "Troubleshooting", level: 1 },
{ en: "power failure", vi: "mất nguồn", category: "Troubleshooting", level: 1 },
{ en: "power interruption", vi: "nguồn điện bị gián đoạn", category: "Troubleshooting", level: 2 },
{ en: "hardware failure", vi: "lỗi phần cứng", category: "Troubleshooting", level: 1 },

{ en: "firmware corruption", vi: "firmware bị hỏng", category: "Troubleshooting", level: 2 },
{ en: "configuration error", vi: "lỗi cấu hình", category: "Troubleshooting", level: 1 },
{ en: "permission denied", vi: "không đủ quyền truy cập", category: "Troubleshooting", level: 1 },
{ en: "access denied", vi: "từ chối truy cập", category: "Troubleshooting", level: 1 },
{ en: "authentication failed", vi: "xác thực thất bại", category: "Troubleshooting", level: 1 },
{ en: "connection timeout", vi: "hết thời gian kết nối", category: "Troubleshooting", level: 1 },
{ en: "network timeout", vi: "quá thời gian mạng", category: "Troubleshooting", level: 1 },
{ en: "network unreachable", vi: "không thể truy cập mạng", category: "Troubleshooting", level: 2 },
{ en: "host unreachable", vi: "không thể truy cập máy chủ", category: "Troubleshooting", level: 2 },
{ en: "DNS resolution failed", vi: "phân giải DNS thất bại", category: "Troubleshooting", level: 2 },

{ en: "IP conflict", vi: "xung đột địa chỉ IP", category: "Troubleshooting", level: 1 },
{ en: "packet loss", vi: "mất gói tin", category: "Troubleshooting", level: 2 },
{ en: "high latency", vi: "độ trễ cao", category: "Troubleshooting", level: 2 },
{ en: "slow performance", vi: "hiệu năng chậm", category: "Troubleshooting", level: 1 },
{ en: "performance degradation", vi: "suy giảm hiệu năng", category: "Troubleshooting", level: 2 },
{ en: "high CPU usage", vi: "CPU sử dụng cao", category: "Troubleshooting", level: 1 },
{ en: "high memory usage", vi: "RAM sử dụng cao", category: "Troubleshooting", level: 1 },
{ en: "disk utilization", vi: "mức sử dụng ổ đĩa", category: "Troubleshooting", level: 2 },
{ en: "storage full", vi: "bộ nhớ đầy", category: "Troubleshooting", level: 1 },
{ en: "insufficient storage", vi: "không đủ dung lượng lưu trữ", category: "Troubleshooting", level: 1 },

{ en: "bad sector", vi: "sector lỗi", category: "Troubleshooting", level: 2 },
{ en: "disk failure", vi: "ổ đĩa hỏng", category: "Troubleshooting", level: 1 },
{ en: "disk disconnected", vi: "ổ đĩa bị ngắt kết nối", category: "Troubleshooting", level: 1 },
{ en: "disk not detected", vi: "không nhận ổ đĩa", category: "Troubleshooting", level: 1 },
{ en: "disk read error", vi: "lỗi đọc ổ đĩa", category: "Troubleshooting", level: 2 },
{ en: "disk write error", vi: "lỗi ghi ổ đĩa", category: "Troubleshooting", level: 2 },
{ en: "SMART warning", vi: "cảnh báo SMART", category: "Troubleshooting", level: 2 },
{ en: "SMART failure", vi: "SMART báo lỗi", category: "Troubleshooting", level: 2 },
{ en: "degraded RAID", vi: "RAID suy giảm", category: "Troubleshooting", level: 2 },
{ en: "RAID rebuilding", vi: "RAID đang rebuild", category: "Troubleshooting", level: 2 },

{ en: "RAID synchronization", vi: "đồng bộ RAID", category: "Troubleshooting", level: 2 },
{ en: "volume unavailable", vi: "volume không khả dụng", category: "Troubleshooting", level: 2 },
{ en: "filesystem error", vi: "lỗi hệ thống tập tin", category: "Troubleshooting", level: 2 },
{ en: "corrupted data", vi: "dữ liệu bị hỏng", category: "Troubleshooting", level: 2 },
{ en: "restore from backup", vi: "khôi phục từ bản sao lưu", category: "Troubleshooting", level: 1 },
{ en: "factory reset", vi: "khôi phục cài đặt gốc", category: "Troubleshooting", level: 1 },
{ en: "reinitialize", vi: "khởi tạo lại", category: "Troubleshooting", level: 2 },
{ en: "apply the changes", vi: "áp dụng thay đổi", category: "Troubleshooting", level: 1 },
{ en: "verify the configuration", vi: "kiểm tra cấu hình", category: "Troubleshooting", level: 1 },
{ en: "problem resolved", vi: "đã giải quyết sự cố", category: "Troubleshooting", level: 1 },

// ======================================================
// QTS & Applications
// ======================================================

{ en: "QTS", vi: "Hệ điều hành QTS", category: "QTS", level: 1 },
{ en: "Control Panel", vi: "Bảng điều khiển", category: "QTS", level: 1 },
{ en: "Desktop", vi: "Màn hình chính", category: "QTS", level: 1 },
{ en: "Main Menu", vi: "Menu chính", category: "QTS", level: 1 },
{ en: "Notification Center", vi: "Trung tâm thông báo", category: "QTS", level: 1 },
{ en: "Resource Monitor", vi: "Trình giám sát tài nguyên", category: "QTS", level: 1 },
{ en: "Storage Manager", vi: "Trình quản lý lưu trữ", category: "QTS", level: 1 },
{ en: "Storage & Snapshots", vi: "Lưu trữ và Snapshot", category: "QTS", level: 1 },
{ en: "File Station", vi: "Trình quản lý tập tin", category: "QTS", level: 1 },
{ en: "App Center", vi: "Kho ứng dụng", category: "QTS", level: 1 },

{ en: "Hybrid Backup Sync", vi: "Đồng bộ và sao lưu lai", category: "QTS", level: 1 },
{ en: "HBS 3", vi: "Hybrid Backup Sync 3", category: "QTS", level: 1 },
{ en: "HybridMount", vi: "HybridMount", category: "QTS", level: 2 },
{ en: "Snapshot", vi: "Ảnh chụp nhanh", category: "QTS", level: 1 },
{ en: "Snapshot Replica", vi: "Sao chép Snapshot", category: "QTS", level: 2 },
{ en: "Snapshot Vault", vi: "Kho lưu Snapshot", category: "QTS", level: 2 },
{ en: "Snapshot Schedule", vi: "Lịch Snapshot", category: "QTS", level: 2 },
{ en: "Restore Point", vi: "Điểm khôi phục", category: "QTS", level: 1 },
{ en: "Version Control", vi: "Quản lý phiên bản", category: "QTS", level: 2 },
{ en: "Recycle Bin", vi: "Thùng rác", category: "QTS", level: 1 },

{ en: "QuFirewall", vi: "Tường lửa QuFirewall", category: "QTS", level: 2 },
{ en: "Security Counselor", vi: "Cố vấn bảo mật", category: "QTS", level: 2 },
{ en: "Malware Remover", vi: "Trình gỡ mã độc", category: "QTS", level: 2 },
{ en: "Antivirus", vi: "Chống virus", category: "QTS", level: 1 },
{ en: "QuLog Center", vi: "Trung tâm nhật ký", category: "QTS", level: 2 },
{ en: "Notification Rule", vi: "Quy tắc thông báo", category: "QTS", level: 2 },
{ en: "Event Notification", vi: "Thông báo sự kiện", category: "QTS", level: 1 },
{ en: "Alert", vi: "Cảnh báo", category: "QTS", level: 1 },
{ en: "Email Notification", vi: "Thông báo qua email", category: "QTS", level: 1 },
{ en: "Push Notification", vi: "Thông báo đẩy", category: "QTS", level: 2 },

{ en: "Virtualization Station", vi: "Virtualization Station", category: "QTS", level: 2 },
{ en: "Container Station", vi: "Container Station", category: "QTS", level: 2 },
{ en: "Linux Station", vi: "Linux Station", category: "QTS", level: 2 },
{ en: "Multimedia Console", vi: "Bảng điều khiển đa phương tiện", category: "QTS", level: 2 },
{ en: "Media Streaming", vi: "Phát đa phương tiện", category: "QTS", level: 1 },
{ en: "Photo Station", vi: "Photo Station", category: "QTS", level: 2 },
{ en: "Music Station", vi: "Music Station", category: "QTS", level: 2 },
{ en: "Video Station", vi: "Video Station", category: "QTS", level: 2 },
{ en: "Download Station", vi: "Download Station", category: "QTS", level: 1 },
{ en: "Surveillance Station", vi: "Surveillance Station", category: "QTS", level: 2 },

{ en: "shared folder", vi: "thư mục chia sẻ", category: "QTS", level: 1 },
{ en: "shared permission", vi: "quyền thư mục chia sẻ", category: "QTS", level: 1 },
{ en: "user account", vi: "tài khoản người dùng", category: "QTS", level: 1 },
{ en: "user group", vi: "nhóm người dùng", category: "QTS", level: 1 },
{ en: "administrator", vi: "quản trị viên", category: "QTS", level: 1 },
{ en: "guest account", vi: "tài khoản khách", category: "QTS", level: 1 },
{ en: "privilege settings", vi: "thiết lập quyền", category: "QTS", level: 2 },
{ en: "permission management", vi: "quản lý quyền", category: "QTS", level: 2 },
{ en: "domain user", vi: "người dùng domain", category: "QTS", level: 2 },
{ en: "LDAP authentication", vi: "xác thực LDAP", category: "QTS", level: 2 },

{ en: "system update", vi: "cập nhật hệ thống", category: "QTS", level: 1 },
{ en: "firmware update", vi: "cập nhật firmware", category: "QTS", level: 1 },
{ en: "online update", vi: "cập nhật trực tuyến", category: "QTS", level: 1 },
{ en: "manual update", vi: "cập nhật thủ công", category: "QTS", level: 1 },
{ en: "reboot required", vi: "cần khởi động lại", category: "QTS", level: 1 },
{ en: "system migration", vi: "di chuyển hệ thống", category: "QTS", level: 2 },
{ en: "configuration backup", vi: "sao lưu cấu hình", category: "QTS", level: 1 },
{ en: "configuration restore", vi: "khôi phục cấu hình", category: "QTS", level: 1 },
{ en: "system initialization", vi: "khởi tạo hệ thống", category: "QTS", level: 2 },
{ en: "factory default", vi: "mặc định nhà sản xuất", category: "QTS", level: 1 },

// ======================================================
// Storage & RAID
// ======================================================

{ en: "storage pool", vi: "nhóm lưu trữ", category: "Storage", level: 1 },
{ en: "volume", vi: "phân vùng lưu trữ", category: "Storage", level: 1 },
{ en: "static volume", vi: "volume tĩnh", category: "Storage", level: 1 },
{ en: "thick volume", vi: "volume dày", category: "Storage", level: 2 },
{ en: "thin volume", vi: "volume mỏng", category: "Storage", level: 2 },
{ en: "volume expansion", vi: "mở rộng volume", category: "Storage", level: 2 },
{ en: "volume resize", vi: "thay đổi kích thước volume", category: "Storage", level: 2 },
{ en: "storage capacity", vi: "dung lượng lưu trữ", category: "Storage", level: 1 },
{ en: "available capacity", vi: "dung lượng khả dụng", category: "Storage", level: 1 },
{ en: "allocated capacity", vi: "dung lượng đã cấp phát", category: "Storage", level: 2 },

{ en: "RAID", vi: "RAID", category: "Storage", level: 1 },
{ en: "RAID group", vi: "nhóm RAID", category: "Storage", level: 1 },
{ en: "RAID 0", vi: "RAID 0", category: "Storage", level: 1 },
{ en: "RAID 1", vi: "RAID 1", category: "Storage", level: 1 },
{ en: "RAID 5", vi: "RAID 5", category: "Storage", level: 1 },
{ en: "RAID 6", vi: "RAID 6", category: "Storage", level: 1 },
{ en: "RAID 10", vi: "RAID 10", category: "Storage", level: 1 },
{ en: "JBOD", vi: "JBOD", category: "Storage", level: 1 },
{ en: "single disk", vi: "ổ đĩa đơn", category: "Storage", level: 1 },
{ en: "disk array", vi: "mảng ổ đĩa", category: "Storage", level: 2 },

{ en: "RAID migration", vi: "chuyển đổi RAID", category: "Storage", level: 2 },
{ en: "RAID expansion", vi: "mở rộng RAID", category: "Storage", level: 2 },
{ en: "RAID rebuild", vi: "khôi phục RAID", category: "Storage", level: 1 },
{ en: "RAID synchronization", vi: "đồng bộ RAID", category: "Storage", level: 2 },
{ en: "RAID scrubbing", vi: "kiểm tra RAID Scrubbing", category: "Storage", level: 2 },
{ en: "degraded mode", vi: "chế độ suy giảm", category: "Storage", level: 2 },
{ en: "rebuild priority", vi: "ưu tiên rebuild", category: "Storage", level: 3 },
{ en: "consistency check", vi: "kiểm tra tính nhất quán", category: "Storage", level: 3 },
{ en: "parity check", vi: "kiểm tra parity", category: "Storage", level: 3 },
{ en: "redundancy", vi: "dự phòng dữ liệu", category: "Storage", level: 2 },

{ en: "hot spare", vi: "ổ dự phòng nóng", category: "Storage", level: 2 },
{ en: "global hot spare", vi: "ổ dự phòng nóng toàn cục", category: "Storage", level: 3 },
{ en: "dedicated hot spare", vi: "ổ dự phòng nóng riêng", category: "Storage", level: 3 },
{ en: "drive replacement", vi: "thay ổ đĩa", category: "Storage", level: 1 },
{ en: "replace the failed disk", vi: "thay ổ đĩa bị lỗi", category: "Storage", level: 2 },
{ en: "disk health", vi: "tình trạng ổ đĩa", category: "Storage", level: 1 },
{ en: "disk information", vi: "thông tin ổ đĩa", category: "Storage", level: 1 },
{ en: "disk temperature", vi: "nhiệt độ ổ đĩa", category: "Storage", level: 1 },
{ en: "disk latency", vi: "độ trễ ổ đĩa", category: "Storage", level: 2 },
{ en: "disk throughput", vi: "băng thông ổ đĩa", category: "Storage", level: 2 },

{ en: "SSD cache", vi: "bộ nhớ đệm SSD", category: "Storage", level: 1 },
{ en: "read cache", vi: "bộ nhớ đệm đọc", category: "Storage", level: 2 },
{ en: "write cache", vi: "bộ nhớ đệm ghi", category: "Storage", level: 2 },
{ en: "cache acceleration", vi: "tăng tốc bằng cache", category: "Storage", level: 2 },
{ en: "cache hit rate", vi: "tỷ lệ cache hit", category: "Storage", level: 3 },
{ en: "cache mode", vi: "chế độ cache", category: "Storage", level: 2 },
{ en: "cache policy", vi: "chính sách cache", category: "Storage", level: 3 },
{ en: "NVMe SSD", vi: "ổ NVMe SSD", category: "Storage", level: 1 },
{ en: "M.2 SSD", vi: "ổ M.2 SSD", category: "Storage", level: 1 },
{ en: "PCIe SSD", vi: "ổ SSD PCIe", category: "Storage", level: 2 },

{ en: "SMART information", vi: "thông tin SMART", category: "Storage", level: 1 },
{ en: "SMART short test", vi: "kiểm tra SMART nhanh", category: "Storage", level: 2 },
{ en: "SMART extended test", vi: "kiểm tra SMART mở rộng", category: "Storage", level: 2 },
{ en: "bad block scan", vi: "quét bad block", category: "Storage", level: 2 },
{ en: "I/O error", vi: "lỗi I/O", category: "Storage", level: 2 },
{ en: "read error", vi: "lỗi đọc dữ liệu", category: "Storage", level: 1 },
{ en: "write error", vi: "lỗi ghi dữ liệu", category: "Storage", level: 1 },
{ en: "sector error", vi: "lỗi sector", category: "Storage", level: 2 },
{ en: "disk offline", vi: "ổ đĩa ngoại tuyến", category: "Storage", level: 2 },
{ en: "disk online", vi: "ổ đĩa trực tuyến", category: "Storage", level: 1 },

{ en: "iSCSI target", vi: "đích iSCSI", category: "Storage", level: 2 },
{ en: "iSCSI LUN", vi: "LUN iSCSI", category: "Storage", level: 2 },
{ en: "block-based LUN", vi: "LUN dạng block", category: "Storage", level: 3 },
{ en: "file-based LUN", vi: "LUN dạng file", category: "Storage", level: 3 },
{ en: "LUN snapshot", vi: "Snapshot của LUN", category: "Storage", level: 3 },
{ en: "mount point", vi: "điểm gắn kết", category: "Storage", level: 2 },
{ en: "filesystem", vi: "hệ thống tập tin", category: "Storage", level: 1 },
{ en: "EXT4", vi: "hệ thống tập tin EXT4", category: "Storage", level: 2 },
{ en: "file integrity", vi: "tính toàn vẹn dữ liệu", category: "Storage", level: 2 },
{ en: "storage optimization", vi: "tối ưu lưu trữ", category: "Storage", level: 2 },

// ======================================================
// NAS Hardware
// ======================================================

{ en: "NAS chassis", vi: "khung máy NAS", category: "Hardware", level: 1 },
{ en: "mainboard", vi: "bo mạch chủ", category: "Hardware", level: 1 },
{ en: "system board", vi: "bo mạch hệ thống", category: "Hardware", level: 1 },
{ en: "backplane", vi: "bo mạch backplane", category: "Hardware", level: 1 },
{ en: "power supply", vi: "bộ nguồn", category: "Hardware", level: 1 },
{ en: "redundant power supply", vi: "nguồn dự phòng", category: "Hardware", level: 2 },
{ en: "power adapter", vi: "bộ đổi nguồn", category: "Hardware", level: 1 },
{ en: "power button", vi: "nút nguồn", category: "Hardware", level: 1 },
{ en: "reset button", vi: "nút đặt lại", category: "Hardware", level: 1 },
{ en: "status LED", vi: "đèn trạng thái", category: "Hardware", level: 1 },

{ en: "LAN LED", vi: "đèn mạng LAN", category: "Hardware", level: 1 },
{ en: "disk LED", vi: "đèn ổ đĩa", category: "Hardware", level: 1 },
{ en: "system buzzer", vi: "loa cảnh báo hệ thống", category: "Hardware", level: 2 },
{ en: "cooling fan", vi: "quạt làm mát", category: "Hardware", level: 1 },
{ en: "fan module", vi: "cụm quạt", category: "Hardware", level: 2 },
{ en: "fan speed", vi: "tốc độ quạt", category: "Hardware", level: 1 },
{ en: "fan failure", vi: "quạt bị lỗi", category: "Hardware", level: 2 },
{ en: "CPU", vi: "bộ xử lý", category: "Hardware", level: 1 },
{ en: "processor", vi: "vi xử lý", category: "Hardware", level: 1 },
{ en: "CPU heatsink", vi: "tản nhiệt CPU", category: "Hardware", level: 2 },

{ en: "thermal paste", vi: "keo tản nhiệt", category: "Hardware", level: 2 },
{ en: "memory module", vi: "thanh RAM", category: "Hardware", level: 1 },
{ en: "ECC memory", vi: "RAM ECC", category: "Hardware", level: 2 },
{ en: "DIMM slot", vi: "khe cắm RAM", category: "Hardware", level: 2 },
{ en: "memory upgrade", vi: "nâng cấp RAM", category: "Hardware", level: 1 },
{ en: "memory test", vi: "kiểm tra RAM", category: "Hardware", level: 2 },
{ en: "PCIe slot", vi: "khe PCIe", category: "Hardware", level: 1 },
{ en: "expansion card", vi: "card mở rộng", category: "Hardware", level: 1 },
{ en: "network adapter", vi: "card mạng", category: "Hardware", level: 1 },
{ en: "10GbE adapter", vi: "card mạng 10GbE", category: "Hardware", level: 2 },

{ en: "SFP+ module", vi: "module SFP+", category: "Hardware", level: 2 },
{ en: "RJ45 port", vi: "cổng RJ45", category: "Hardware", level: 1 },
{ en: "USB port", vi: "cổng USB", category: "Hardware", level: 1 },
{ en: "HDMI port", vi: "cổng HDMI", category: "Hardware", level: 1 },
{ en: "serial port", vi: "cổng serial", category: "Hardware", level: 2 },
{ en: "drive bay", vi: "khay ổ đĩa", category: "Hardware", level: 1 },
{ en: "drive tray", vi: "khay gắn ổ đĩa", category: "Hardware", level: 1 },
{ en: "hot-swappable drive", vi: "ổ đĩa thay nóng", category: "Hardware", level: 2 },
{ en: "drive bracket", vi: "giá đỡ ổ đĩa", category: "Hardware", level: 2 },
{ en: "disk carrier", vi: "khay chứa ổ đĩa", category: "Hardware", level: 2 },

{ en: "SATA interface", vi: "giao tiếp SATA", category: "Hardware", level: 1 },
{ en: "SAS interface", vi: "giao tiếp SAS", category: "Hardware", level: 2 },
{ en: "NVMe interface", vi: "giao tiếp NVMe", category: "Hardware", level: 2 },
{ en: "M.2 slot", vi: "khe M.2", category: "Hardware", level: 1 },
{ en: "M.2 adapter", vi: "card chuyển M.2", category: "Hardware", level: 2 },
{ en: "expansion enclosure", vi: "thiết bị mở rộng", category: "Hardware", level: 2 },
{ en: "expansion unit", vi: "bộ mở rộng", category: "Hardware", level: 2 },
{ en: "rackmount NAS", vi: "NAS dạng rack", category: "Hardware", level: 1 },
{ en: "tower NAS", vi: "NAS dạng tower", category: "Hardware", level: 1 },
{ en: "rack rail", vi: "thanh ray tủ rack", category: "Hardware", level: 2 },

{ en: "CMOS battery", vi: "pin CMOS", category: "Hardware", level: 2 },
{ en: "BIOS", vi: "BIOS", category: "Hardware", level: 1 },
{ en: "UEFI firmware", vi: "firmware UEFI", category: "Hardware", level: 2 },
{ en: "boot device", vi: "thiết bị khởi động", category: "Hardware", level: 1 },
{ en: "boot order", vi: "thứ tự khởi động", category: "Hardware", level: 2 },
{ en: "hardware diagnostic", vi: "chẩn đoán phần cứng", category: "Hardware", level: 2 },
{ en: "hardware inspection", vi: "kiểm tra phần cứng", category: "Hardware", level: 2 },
{ en: "hardware replacement", vi: "thay thế phần cứng", category: "Hardware", level: 1 },
{ en: "firmware recovery", vi: "khôi phục firmware", category: "Hardware", level: 2 },
{ en: "motherboard replacement", vi: "thay bo mạch chủ", category: "Hardware", level: 2 },

{ en: "RMA", vi: "đổi trả bảo hành", category: "Hardware", level: 1 },
{ en: "replacement part", vi: "linh kiện thay thế", category: "Hardware", level: 1 },
{ en: "spare part", vi: "linh kiện dự phòng", category: "Hardware", level: 2 },
{ en: "part number", vi: "mã linh kiện", category: "Hardware", level: 1 },
{ en: "compatibility list", vi: "danh sách tương thích", category: "Hardware", level: 2 },
{ en: "qualified hardware", vi: "phần cứng được chứng nhận", category: "Hardware", level: 2 },
{ en: "hardware compatibility", vi: "khả năng tương thích phần cứng", category: "Hardware", level: 2 },
{ en: "hardware revision", vi: "phiên bản phần cứng", category: "Hardware", level: 2 },
{ en: "manufacturing date", vi: "ngày sản xuất", category: "Hardware", level: 1 },
{ en: "service life", vi: "tuổi thọ thiết bị", category: "Hardware", level: 2 },

// ======================================================
// Technical Support Email & Ticket Phrases
// ======================================================

{ en: "Could you provide the system logs?", vi: "Bạn có thể cung cấp nhật ký hệ thống được không?", category: "Support English", level: 1 },
{ en: "Please collect the diagnostic logs.", vi: "Vui lòng thu thập nhật ký chẩn đoán.", category: "Support English", level: 1 },
{ en: "Please attach a screenshot of the error.", vi: "Vui lòng gửi ảnh chụp màn hình của lỗi.", category: "Support English", level: 1 },
{ en: "Could you describe the issue in detail?", vi: "Bạn có thể mô tả chi tiết sự cố không?", category: "Support English", level: 1 },
{ en: "When did the problem start?", vi: "Sự cố bắt đầu từ khi nào?", category: "Support English", level: 1 },
{ en: "Can the issue be reproduced?", vi: "Bạn có thể tái hiện lỗi không?", category: "Support English", level: 2 },
{ en: "How often does the issue occur?", vi: "Sự cố xảy ra thường xuyên như thế nào?", category: "Support English", level: 1 },
{ en: "Does the issue happen every time?", vi: "Lỗi có xảy ra mỗi lần không?", category: "Support English", level: 1 },
{ en: "What firmware version are you using?", vi: "Bạn đang sử dụng phiên bản firmware nào?", category: "Support English", level: 1 },
{ en: "Please confirm your NAS model.", vi: "Vui lòng xác nhận model NAS của bạn.", category: "Support English", level: 1 },

{ en: "We have reviewed your case.", vi: "Chúng tôi đã xem xét yêu cầu của bạn.", category: "Support English", level: 1 },
{ en: "We are currently investigating the issue.", vi: "Chúng tôi đang điều tra sự cố.", category: "Support English", level: 1 },
{ en: "Our engineering team is reviewing the logs.", vi: "Đội ngũ kỹ sư của chúng tôi đang xem xét nhật ký.", category: "Support English", level: 2 },
{ en: "Thank you for your patience.", vi: "Cảm ơn bạn đã kiên nhẫn.", category: "Support English", level: 1 },
{ en: "We apologize for the inconvenience.", vi: "Chúng tôi xin lỗi vì sự bất tiện này.", category: "Support English", level: 1 },
{ en: "Thank you for your cooperation.", vi: "Cảm ơn bạn đã hợp tác.", category: "Support English", level: 1 },
{ en: "We appreciate your understanding.", vi: "Chúng tôi cảm ơn sự thông cảm của bạn.", category: "Support English", level: 1 },
{ en: "We will keep you updated.", vi: "Chúng tôi sẽ tiếp tục cập nhật cho bạn.", category: "Support English", level: 1 },
{ en: "Please let us know if you have any questions.", vi: "Vui lòng cho chúng tôi biết nếu bạn có bất kỳ câu hỏi nào.", category: "Support English", level: 1 },
{ en: "Feel free to contact us anytime.", vi: "Hãy liên hệ với chúng tôi bất cứ lúc nào.", category: "Support English", level: 1 },

{ en: "Please reboot the NAS.", vi: "Vui lòng khởi động lại NAS.", category: "Support English", level: 1 },
{ en: "Please update the firmware to the latest version.", vi: "Vui lòng cập nhật firmware lên phiên bản mới nhất.", category: "Support English", level: 1 },
{ en: "Please try again after restarting the device.", vi: "Vui lòng thử lại sau khi khởi động lại thiết bị.", category: "Support English", level: 1 },
{ en: "Please check the network connection.", vi: "Vui lòng kiểm tra kết nối mạng.", category: "Support English", level: 1 },
{ en: "Please verify your network settings.", vi: "Vui lòng kiểm tra cấu hình mạng.", category: "Support English", level: 1 },
{ en: "Please make sure the drive is properly installed.", vi: "Vui lòng đảm bảo ổ đĩa được lắp đúng cách.", category: "Support English", level: 1 },
{ en: "Please replace the failed drive.", vi: "Vui lòng thay ổ đĩa bị lỗi.", category: "Support English", level: 1 },
{ en: "Please wait until the RAID rebuild is complete.", vi: "Vui lòng chờ quá trình rebuild RAID hoàn tất.", category: "Support English", level: 2 },
{ en: "Please avoid shutting down the NAS during the rebuild process.", vi: "Vui lòng không tắt NAS trong quá trình rebuild.", category: "Support English", level: 2 },
{ en: "Please perform a SMART test.", vi: "Vui lòng thực hiện kiểm tra SMART.", category: "Support English", level: 1 },

{ en: "The issue has been resolved.", vi: "Sự cố đã được giải quyết.", category: "Support English", level: 1 },
{ en: "The problem still persists.", vi: "Sự cố vẫn còn xảy ra.", category: "Support English", level: 1 },
{ en: "The logs do not show any hardware errors.", vi: "Nhật ký không cho thấy lỗi phần cứng.", category: "Support English", level: 2 },
{ en: "The RAID status is healthy.", vi: "Trạng thái RAID đang bình thường.", category: "Support English", level: 1 },
{ en: "The storage pool is operating normally.", vi: "Storage Pool đang hoạt động bình thường.", category: "Support English", level: 2 },
{ en: "The firmware update completed successfully.", vi: "Việc cập nhật firmware đã hoàn tất thành công.", category: "Support English", level: 1 },
{ en: "The NAS is functioning as expected.", vi: "NAS đang hoạt động như mong đợi.", category: "Support English", level: 1 },
{ en: "No abnormal events were found.", vi: "Không phát hiện sự kiện bất thường.", category: "Support English", level: 2 },
{ en: "No data loss has been detected.", vi: "Không phát hiện mất dữ liệu.", category: "Support English", level: 2 },
{ en: "The system is back to normal.", vi: "Hệ thống đã trở lại bình thường.", category: "Support English", level: 1 },

{ en: "We recommend creating a backup before proceeding.", vi: "Chúng tôi khuyến nghị tạo bản sao lưu trước khi tiếp tục.", category: "Support English", level: 2 },
{ en: "We recommend updating all installed applications.", vi: "Chúng tôi khuyến nghị cập nhật tất cả ứng dụng đã cài.", category: "Support English", level: 2 },
{ en: "We recommend replacing the disk as soon as possible.", vi: "Chúng tôi khuyến nghị thay ổ đĩa càng sớm càng tốt.", category: "Support English", level: 2 },
{ en: "Please monitor the system for the next 24 hours.", vi: "Vui lòng theo dõi hệ thống trong 24 giờ tới.", category: "Support English", level: 2 },
{ en: "If the issue happens again, please send us the logs immediately.", vi: "Nếu sự cố tái diễn, vui lòng gửi nhật ký cho chúng tôi ngay.", category: "Support English", level: 2 },
{ en: "We will escalate this case to our engineering team.", vi: "Chúng tôi sẽ chuyển vụ việc này đến đội ngũ kỹ sư.", category: "Support English", level: 2 },
{ en: "This issue requires further investigation.", vi: "Sự cố này cần được điều tra thêm.", category: "Support English", level: 2 },
{ en: "This behavior is expected.", vi: "Đây là hành vi bình thường của hệ thống.", category: "Support English", level: 2 },
{ en: "This issue has been fixed in the latest firmware.", vi: "Sự cố này đã được khắc phục trong firmware mới nhất.", category: "Support English", level: 2 },
{ en: "The ticket can now be closed.", vi: "Yêu cầu hỗ trợ hiện có thể được đóng.", category: "Support English", level: 1 },
]


// ==========================================
// 2. LOGIC TÌM KIẾM & MODAL TỪ ĐIỂN
// ==========================================
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchInput && searchResults) {
    searchInput.addEventListener('input', function() {
        const keyword = this.value.toLowerCase().trim();
        searchResults.innerHTML = '';

        if (keyword === '') return;

        const filteredWords = vocabulary.filter(word => 
            word.en.toLowerCase().includes(keyword) || 
            word.vi.toLowerCase().includes(keyword)
        );

        if (filteredWords.length > 0) {
            filteredWords.forEach(word => {
                const div = document.createElement('div');
                div.className = 'search-item';
                div.innerHTML = `<span><strong>${word.en}</strong></span> <span>${word.vi}</span>`;
                
                // CLICK VÀO TỪ SẼ MỞ MODAL
                div.onclick = () => {
                    showWordDetails(word.en, word.vi);
                    searchResults.innerHTML = ''; 
                    searchInput.value = ''; 
                };
                
                searchResults.appendChild(div);
            });
        } else {
            searchResults.innerHTML = `<div class="search-item" style="color:#7f8c8d; justify-content:center;">Không tìm thấy từ vựng.</div>`;
        }
    });
}

// Hàm xử lý Modal
function showWordDetails(en, vi) {
    document.getElementById('modalEnWord').innerText = en;
    document.getElementById('modalViMeaning').innerText = vi;
    document.getElementById('wordModal').style.display = 'flex';
    
    // Chỉ đọc tiếng Anh khi mở Modal
    speak(en); 
}

function closeModal() {
    document.getElementById('wordModal').style.display = 'none';
}

function speakModalWord() {
    const word = document.getElementById('modalEnWord').innerText;
    speak(word); // Đọc tiếng Anh khi bấm nút loa
}

// Click ra ngoài khoảng đen để đóng Modal
window.addEventListener('click', function(event) {
    const modal = document.getElementById('wordModal');
    if (event.target === modal) {
        closeModal();
    }
});
// ==========================================
// 3. LOGIC GAME GHÉP TỪ (CÓ BỘ LỌC CHỦ ĐỀ)
// ==========================================
const PAIRS_PER_LESSON = 5;
let currentCategory = "ALL";
let currentVocabList = [...vocabulary];
let lesson = 0;
let score = 0;
let matched = 0;
let selectedCard = null;
let isProcessing = false;

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

// Xử lý khi người dùng đổi chủ đề
function changeCategory() {
    const select = document.getElementById("categorySelect");
    currentCategory = select.value;
    
    if (currentCategory === "ALL") {
        currentVocabList = [...vocabulary];
    } else {
        currentVocabList = vocabulary.filter(item => item.category === currentCategory);
    }
    
    lesson = 0;
    score = 0;
    updateScore();
    loadLesson();
}

function loadLesson() {
    matched = 0;
    let start = lesson * PAIRS_PER_LESSON;
    let words = currentVocabList.slice(start, start + PAIRS_PER_LESSON);

    if (words.length === 0) {
        alert("Chủ đề này chưa có từ vựng hoặc đã hoàn thành!");
        return;
    }

    renderBoard(words);
    document.getElementById("lesson").innerText = lesson + 1;
}

function renderBoard(words) {
    let viColumn = document.getElementById("viColumn");
    let enColumn = document.getElementById("enColumn");

    viColumn.innerHTML = "";
    enColumn.innerHTML = "";

    let viList = shuffle([...words]);
    let enList = shuffle([...words]);

    viList.forEach(v => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerText = v.vi;
        card.dataset.match = v.en;
        card.dataset.lang = "vi";
        viColumn.appendChild(card);
    });

    enList.forEach(v => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerText = v.en;
        card.dataset.match = v.vi;
        card.dataset.lang = "en";
        enColumn.appendChild(card);
    });

    addEvents();
}

function addEvents() {
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", () => {
            if (card.classList.contains("correct") || isProcessing) return;

            if (card.dataset.lang === "en") {
                speak(card.innerText);
            }

            if (!selectedCard) {
                selectedCard = card;
                card.classList.add("selected");
                return;
            }

            if (selectedCard === card) return;

            isProcessing = true; 

            if (selectedCard.dataset.match === card.innerText) {
                correctPair(selectedCard, card);
            } else {
                wrongPair(selectedCard, card);
            }
            selectedCard = null;
        });
    });
}

function correctPair(card1, card2) {
    card1.classList.add("correct");
    card2.classList.add("correct");
    score += 10;
    matched++;
    updateScore();

    setTimeout(() => {
        card1.style.visibility = "hidden";
        card2.style.visibility = "hidden";
        isProcessing = false; 
        checkLessonComplete();
    }, 600);
}

function wrongPair(card1, card2) {
    card1.classList.add("wrong");
    card2.classList.add("wrong");
    score -= 2;
    if (score < 0) score = 0;
    updateScore();

    setTimeout(() => {
        card1.classList.remove("wrong", "selected");
        card2.classList.remove("wrong", "selected");
        isProcessing = false; 
    }, 600);
}

function updateScore() {
    document.getElementById("score").innerText = score;
}

function checkLessonComplete() {
    let start = lesson * PAIRS_PER_LESSON;
    let currentBatchSize = currentVocabList.slice(start, start + PAIRS_PER_LESSON).length;

    if (matched === currentBatchSize) {
        setTimeout(() => {
            lesson++;
            if (lesson * PAIRS_PER_LESSON >= currentVocabList.length) {
                alert(`🎉 Chúc mừng! Bạn đã hoàn thành toàn bộ từ vựng thuộc chủ đề: ${currentCategory}!`);
                lesson = 0;
                loadLesson();
            } else {
                loadLesson();
            }
        }, 800);
    }
}

// // ==========================================
// // 3. LOGIC GAME GHÉP TỪ
// // ==========================================
// const PAIRS_PER_LESSON = 5;
// let lesson = 0;
// let score = 0;
// let matched = 0;
// let selectedCard = null;
// let isProcessing = false;

// function shuffle(arr) {
//     return arr.sort(() => Math.random() - 0.5);
// }

// function loadLesson() {
//     matched = 0;
//     let start = lesson * PAIRS_PER_LESSON;
//     let words = vocabulary.slice(start, start + PAIRS_PER_LESSON);

//     renderBoard(words);
//     document.getElementById("lesson").innerText = lesson + 1;
// }

// function renderBoard(words) {
//     let viColumn = document.getElementById("viColumn");
//     let enColumn = document.getElementById("enColumn");

//     viColumn.innerHTML = "";
//     enColumn.innerHTML = "";

//     let viList = shuffle([...words]);
//     let enList = shuffle([...words]);

//     viList.forEach(v => {
//         let card = document.createElement("div");
//         card.className = "card";
//         card.innerText = v.vi;
//         card.dataset.match = v.en;
//         card.dataset.lang = "vi";
//         viColumn.appendChild(card);
//     });

//     enList.forEach(v => {
//         let card = document.createElement("div");
//         card.className = "card";
//         card.innerText = v.en;
//         card.dataset.match = v.vi;
//         card.dataset.lang = "en";
//         enColumn.appendChild(card);
//     });

//     addEvents();
// }

// function addEvents() {
//     document.querySelectorAll(".card").forEach(card => {
//         card.addEventListener("click", () => {
//             if (card.classList.contains("correct") || isProcessing) return;

//             // CHỈ PHÁT ÂM NẾU THẺ ĐƯỢC CHỌN LÀ TIẾNG ANH
//             if (card.dataset.lang === "en") {
//                 speak(card.innerText);
//             }

//             if (!selectedCard) {
//                 selectedCard = card;
//                 card.classList.add("selected");
//                 return;
//             }

//             if (selectedCard === card) return;

//             isProcessing = true; 

//             if (selectedCard.dataset.match === card.innerText) {
//                 correctPair(selectedCard, card);
//             } else {
//                 wrongPair(selectedCard, card);
//             }
//             selectedCard = null;
//         });
//     });
// }

// function correctPair(card1, card2) {
//     card1.classList.add("correct");
//     card2.classList.add("correct");
//     score += 10;
//     matched++;
//     updateScore();

//     setTimeout(() => {
//         card1.style.visibility = "hidden";
//         card2.style.visibility = "hidden";
//         isProcessing = false; 
//         checkLessonComplete();
//     }, 600);
// }

// function wrongPair(card1, card2) {
//     card1.classList.add("wrong");
//     card2.classList.add("wrong");
//     score -= 2;
//     if (score < 0) score = 0;
//     updateScore();

//     setTimeout(() => {
//         card1.classList.remove("wrong", "selected");
//         card2.classList.remove("wrong", "selected");
//         isProcessing = false; 
//     }, 600);
// }

// function updateScore() {
//     document.getElementById("score").innerText = score;
// }

// function checkLessonComplete() {
//     if (matched === PAIRS_PER_LESSON) {
//         setTimeout(() => {
//             lesson++;
//             if (lesson * PAIRS_PER_LESSON >= vocabulary.length) {
//                 alert("🎉 Chúc mừng! Bạn đã hoàn thành toàn bộ từ vựng!");
//             } else {
//                 loadLesson();
//             }
//         }, 800);
//     }
// }

// ==========================================
// 4. HÀM PHÁT ÂM (CHỈ ĐỌC TIẾNG ANH)
// ==========================================
function speak(word) {
    // Ngắt giọng đọc hiện tại nếu người dùng bấm quá nhanh
    speechSynthesis.cancel();
    
    let speech = new SpeechSynthesisUtterance();
    speech.text = word;
    speech.lang = "en-US"; // Ép cứng đọc theo giọng tiếng Anh (Mỹ)
    speech.rate = 0.9;     // Tốc độ đọc hơi chậm lại một chút cho dễ nghe (tùy chọn)
    
    speechSynthesis.speak(speech);
}

window.onload = () => {
    loadLesson();
};