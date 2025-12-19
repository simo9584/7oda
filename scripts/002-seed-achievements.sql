-- Seed Achievements Data

INSERT OR IGNORE INTO achievements (id, type, title, title_ar, description, description_ar, icon, points) VALUES
('ach-1', 'first_upload', 'First Upload', 'أول رفع', 'Upload your first file', 'ارفع ملفك الأول', '🎉', 50),
('ach-2', 'helpful_contributor', 'Helpful Contributor', 'مساهم مفيد', 'Receive 10 helpful votes', 'احصل على 10 تقييمات مفيدة', '👍', 100),
('ach-3', 'popular_file', 'Popular File', 'ملف شائع', 'Have a file downloaded 100 times', 'اجعل ملفًا يُحمّل 100 مرة', '🔥', 150),
('ach-4', 'five_star_rating', 'Five Star Rating', 'تقييم خمس نجوم', 'Receive a 5-star rating', 'احصل على تقييم 5 نجوم', '⭐', 75),
('ach-5', 'ten_uploads', 'Ten Uploads', 'عشر رفعات', 'Upload 10 files', 'ارفع 10 ملفات', '📤', 200),
('ach-6', 'fifty_uploads', 'Fifty Uploads', 'خمسون رفعة', 'Upload 50 files', 'ارفع 50 ملف', '🏆', 500),
('ach-7', 'hundred_downloads', 'Hundred Downloads', 'مئة تحميل', 'Your files have been downloaded 100 times', 'تم تحميل ملفاتك 100 مرة', '💯', 250);
