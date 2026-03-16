-- ข้อมูลตัวอย่างสำหรับ Smart Persona
-- รันหลังจากสร้างตารางเสร็จแล้ว

-- สร้างผู้ใช้ตัวอย่าง (ต้องสร้างผ่าน Supabase Auth ก่อน)
-- สมมติว่ามี user IDs จาก Supabase Auth แล้ว
-- ใช้ UUID ตัวอย่างเหล่านี้:
-- admin_user: 00000000-0000-0000-0000-000000000001
-- company_user: 00000000-0000-0000-0000-000000000002  
-- talent_user: 00000000-0000-0000-0000-000000000003

-- สร้าง Profiles
INSERT INTO profiles (user_id, role, first_name, last_name, bio, location) VALUES
('00000000-0000-0000-0000-000000000001', 'ADMIN', 'Admin', 'User', 'System Administrator', 'Bangkok'),
('00000000-0000-0000-0000-000000000002', 'COMPANY', 'John', 'Smith', 'CEO at TechCorp', 'Bangkok'),
('00000000-0000-0000-0000-000000000003', 'TALENT', 'Jane', 'Doe', 'Full Stack Developer', 'Chiang Mai');

-- สร้าง Companies
INSERT INTO companies (user_id, name, slug, description, industry, size, website, location) VALUES
('00000000-0000-0000-0000-000000000002', 'TechCorp Solutions', 'techcorp-solutions', 'Leading technology company specializing in web and mobile development', 'Technology', 'MEDIUM', 'https://techcorp.example.com', 'Bangkok');

-- สร้าง Personas สำหรับ talent
INSERT INTO personas (user_id, name, title, summary, experience_years, skills, education, work_experience) VALUES
('00000000-0000-0000-0000-000000000003', 
 'Jane Doe - Full Stack Developer', 
 'Senior Full Stack Developer', 
 'Experienced developer with 5+ years in React, Node.js, and cloud technologies',
 5,
 '["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker"]',
 '[{"degree": "Bachelor of Computer Science", "school": "Chulalongkorn University", "year": 2018}]',
 '[{"company": "StartupXYZ", "position": "Full Stack Developer", "duration": "2 years"}, {"company": "TechCorp", "position": "Frontend Developer", "duration": "3 years"}]');

-- สร้าง Jobs สำหรับ company
INSERT INTO jobs (company_id, title, description, requirements, salary_min, salary_max, location, work_type) VALUES
((SELECT id FROM companies WHERE user_id = '00000000-0000-0000-0000-000000000002'),
 'Senior Full Stack Developer',
 'We are looking for an experienced Full Stack Developer to join our team. You will work on cutting-edge web applications using modern technologies.',
 '3+ years of experience with React and Node.js. Strong knowledge of TypeScript and PostgreSQL. Experience with cloud services is a plus.',
 60000, 120000, 'Bangkok', 'HYBRID');

-- สร้าง Job Applications
INSERT INTO job_applications (job_id, user_id, persona_id, cover_letter, status) VALUES
((SELECT id FROM jobs WHERE title = 'Senior Full Stack Developer'),
 '00000000-0000-0000-0000-000000000003',
 (SELECT id FROM personas WHERE user_id = '00000000-0000-0000-0000-000000000003'),
 'I am very interested in this position as it aligns perfectly with my experience and skills. I would love to contribute to your team.',
 'APPLIED');

-- สร้าง Community Posts
INSERT INTO community_posts (user_id, content, images) VALUES
('00000000-0000-0000-0000-000000000003', 
 'Just completed a new React project! 🚀 Check out my latest portfolio piece featuring real-time collaboration features.',
 '["https://example.com/image1.jpg"]'),
('00000000-0000-0000-0000-000000000002',
 'We are hiring! Looking for talented developers to join our growing team. DM me for details!',
 '[]');

-- สร้าง Community Comments
INSERT INTO community_comments (post_id, user_id, content) VALUES
((SELECT id FROM community_posts WHERE user_id = '00000000-0000-0000-0000-000000000003' LIMIT 1),
 '00000000-0000-0000-0000-000000000002',
 'Great work! The real-time features look impressive. We might have a position that fits your skills!');

-- สร้าง Community Likes
INSERT INTO community_likes (post_id, user_id) VALUES
((SELECT id FROM community_posts WHERE user_id = '00000000-0000-0000-0000-000000000003' LIMIT 1),
 '00000000-0000-0000-0000-000000000002');

-- สร้าง Notifications
INSERT INTO notifications (user_id, type, title, message, link) VALUES
('00000000-0000-0000-0000-000000000003', 'JOB_MATCH', 'New Job Match!', 'A new position matches your skills perfectly.', '/jobs/123'),
('00000000-0000-0000-0000-000000000003', 'POST_LIKED', 'Your post was liked!', 'TechCorp liked your recent post.', '/community/posts/456'),
('00000000-0000-0000-0000-000000000002', 'JOB_APPLICATION', 'New Application Received', 'Jane Doe applied for your Senior Full Stack Developer position.', '/dashboard/applications/789');

-- สร้าง User Preferences
INSERT INTO user_preferences (user_id, remember_me, email_notifications, push_notifications) VALUES
('00000000-0000-0000-0000-000000000001', true, true, false),
('00000000-0000-0000-0000-000000000002', false, true, true),
('00000000-0000-0000-0000-000000000003', false, true, true);

-- สร้าง Saved Talents (company saves talent)
INSERT INTO saved_talents (company_id, profile_id, note) VALUES
((SELECT id FROM companies WHERE user_id = '00000000-0000-0000-0000-000000000002'),
 (SELECT id FROM profiles WHERE user_id = '00000000-0000-0000-0000-000000000003'),
 'Excellent full stack developer with strong React skills. Potential candidate for future positions.');

-- สร้าง Endorsements
INSERT INTO endorsements (endorser_id, endorsed_id, skill) VALUES
('00000000-0000-0000-0000-000000000002', 
 (SELECT id FROM profiles WHERE user_id = '00000000-0000-0000-0000-000000000003'),
 'React'),
('00000000-0000-0000-0000-000000000002',
 (SELECT id FROM profiles WHERE user_id = '00000000-0000-0000-0000-000000000003'),
 'Node.js');

-- สร้าง Follows
INSERT INTO follows (follower_id, following_id) VALUES
('00000000-0000-0000-0000-000000000002',
 (SELECT id FROM profiles WHERE user_id = '00000000-0000-0000-0000-000000000003'));

-- แสดงข้อมูลที่สร้าง
SELECT 'Profiles created:' as info, COUNT(*) as count FROM profiles;
SELECT 'Companies created:' as info, COUNT(*) as count FROM companies;
SELECT 'Personas created:' as info, COUNT(*) as count FROM personas;
SELECT 'Jobs created:' as info, COUNT(*) as count FROM jobs;
SELECT 'Applications created:' as info, COUNT(*) as count FROM job_applications;
SELECT 'Posts created:' as info, COUNT(*) as count FROM community_posts;
SELECT 'Notifications created:' as info, COUNT(*) as count FROM notifications;
