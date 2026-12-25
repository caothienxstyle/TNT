// Thứ tự phải khớp với data-project="0,1,2" trong index.html
const projectsData = [
    {
        title: "Cơ Khí Cao Cường",
        category: "Website giới thiệu sản phẩm",
        year: "Vai trò: Web Developer",
        image: "images/caocuong_1.jpg",
        challenge: "Cơ sở cơ khí có nhiều sản phẩm dân dụng đã thực hiện, nhưng khách hàng khó xem hết mẫu mã và hình ảnh thực tế trước khi liên hệ. Cần một nơi giới thiệu sản phẩm rõ ràng, dễ xem trên cả máy tính lẫn điện thoại.",
        solution: "Mình thiết kế và xây dựng toàn bộ website bằng HTML và CSS: trình bày các mẫu sản phẩm đã thực hiện theo từng nhóm, để khách dễ tham khảo, đồng thời có thông tin liên hệ để khách trao đổi nhu cầu thiết kế và gia công theo yêu cầu riêng.",
        impact: "Website đã được đưa lên mạng và truy cập được công khai qua đường link . Khách hàng có thể xem các sản phẩm thực tế và liên hệ tư vấn thuận tiện hơn. Đây cũng là sản phẩm đầu tiên giúp mình làm quen với quy trình làm website cho khách hàng thật.",
        tags: ["HTML", "CSS"],
        demoUrl: "https://caothienxstyle.github.io/cao-cuong-co-khi/#trang-chu"
    },
    {
        title: "Quản Lý Kho",
        category: "Ứng dụng web quản lý kho hàng",
        year: "Vai trò: Full-Stack Developer",
        image: "images/kho_1.jpg",
        challenge: "Quản lý kho bằng sổ sách hoặc bảng tính thủ công dễ sai sót, khó theo dõi chính xác lượng hàng nhập, xuất và tồn, và mất nhiều thời gian khi cần tra cứu thông tin.",
        solution: "Mình xây dựng hệ thống theo hướng full-stack: phần máy chủ viết bằng NestJS, giao diện người dùng bằng React, dữ liệu lưu trên SQL Server và đóng gói bằng Docker để dễ cài đặt, chạy ở nhiều môi trường. Hệ thống quản lý quy trình nhập, xuất, tồn kho và cho phép tra cứu hàng hóa nhanh.",
        impact: "Hoàn thành hệ thống quản lý kho với dữ liệu tập trung, theo dõi được số lượng hàng hóa và tra cứu nhanh chóng. Qua dự án, mình hiểu rõ hơn cách các phần frontend, backend và cơ sở dữ liệu phối hợp với nhau, cũng như cách triển khai ứng dụng bằng Docker.",
        tags: ["NestJS", "React", "SQL Server", "Docker"]
    },
    {
        title: "Hệ thống AI Dự đoán món ăn",
        category: "AI / Deep Learning",
        year: "Vai trò: Junior Machine Learning Engineer",
        image: "images/AI_1.jpg",
        challenge: "Nhận diện món ăn Việt Nam qua hình ảnh không dễ, vì nhiều món có hình thức khá giống nhau, còn ảnh chụp thực tế thì khác nhau về góc chụp, ánh sáng và cách bày biện.",
        solution: "Mình nghiên cứu và áp dụng Deep Learning vào bài toán này: xử lý dữ liệu ảnh bằng NumPy, xây dựng và huấn luyện mô hình CNN bằng TensorFlow và Keras. Sau đó dùng Streamlit làm giao diện web để người dùng tải ảnh lên và nhận kết quả dự đoán ngay.",
        impact: "Hoàn thành hệ thống nhận diện và phân loại món ăn Việt Nam từ hình ảnh, có giao diện để thử trực tiếp. Dự án giúp mình nắm được quy trình của một bài toán học máy từ chuẩn bị dữ liệu, huấn luyện mô hình đến đưa kết quả lên ứng dụng.",
        tags: ["Python", "TensorFlow", "Keras", "NumPy", "Streamlit", "CNN"]
    }
];