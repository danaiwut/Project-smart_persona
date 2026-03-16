-- ล้างข้อมูลทั้งหมด (DANGEROUS - ใช้เฉพาะตอน development)
-- รันก่อน create-database.sql ถ้าจะสร้างใหม่ทั้งหมด

-- ลบ triggers ก่อน
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_personas_updated_at ON personas;
DROP TRIGGER IF EXISTS update_companies_updated_at ON companies;
DROP TRIGGER IF EXISTS update_jobs_updated_at ON jobs;
DROP TRIGGER IF EXISTS update_job_applications_updated_at ON job_applications;
DROP TRIGGER IF EXISTS update_user_preferences_updated_at ON user_preferences;
DROP TRIGGER IF EXISTS update_community_posts_updated_at ON community_posts;
DROP TRIGGER IF EXISTS increment_likes ON community_likes;
DROP TRIGGER IF EXISTS decrement_likes ON community_likes;
DROP TRIGGER IF EXISTS increment_comments ON community_comments;

-- ลบ policies
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view own personas" ON personas;
DROP POLICY IF EXISTS "Users can update own personas" ON personas;
DROP POLICY IF EXISTS "Users can insert own personas" ON personas;
DROP POLICY IF EXISTS "Users can view own company" ON companies;
DROP POLICY IF EXISTS "Users can update own company" ON companies;
DROP POLICY IF EXISTS "Users can insert own company" ON companies;
DROP POLICY IF EXISTS "Everyone can view active jobs" ON jobs;
DROP POLICY IF EXISTS "Company can manage own jobs" ON jobs;
DROP POLICY IF EXISTS "Users can view own applications" ON job_applications;
DROP POLICY IF EXISTS "Users can create applications" ON job_applications;
DROP POLICY IF EXISTS "Companies can view applications for their jobs" ON job_applications;
DROP POLICY IF EXISTS "Users can view own notifications" ON notifications;
DROP POLICY IF EXISTS "Users can update own notifications" ON notifications;
DROP POLICY IF EXISTS "Users can manage own preferences" ON user_preferences;
DROP POLICY IF EXISTS "Companies can manage saved talents" ON saved_talents;
DROP POLICY IF EXISTS "Everyone can view posts" ON community_posts;
DROP POLICY IF EXISTS "Users can manage own posts" ON community_posts;
DROP POLICY IF EXISTS "Everyone can view comments" ON community_comments;
DROP POLICY IF EXISTS "Users can manage own comments" ON community_comments;
DROP POLICY IF EXISTS "Everyone can view likes" ON community_likes;
DROP POLICY IF EXISTS "Users can manage own likes" ON community_likes;
DROP POLICY IF EXISTS "Users can manage endorsements" ON endorsements;
DROP POLICY IF EXISTS "Users can manage follows" ON follows;

-- ปิด RLS
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE personas DISABLE ROW LEVEL SECURITY;
ALTER TABLE companies DISABLE ROW LEVEL SECURITY;
ALTER TABLE jobs DISABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences DISABLE ROW LEVEL SECURITY;
ALTER TABLE saved_talents DISABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts DISABLE ROW LEVEL SECURITY;
ALTER TABLE community_comments DISABLE ROW LEVEL SECURITY;
ALTER TABLE community_likes DISABLE ROW LEVEL SECURITY;
ALTER TABLE endorsements DISABLE ROW LEVEL SECURITY;
ALTER TABLE follows DISABLE ROW LEVEL SECURITY;

-- ลบตาราง (ลบตามลำดับ dependency)
DROP TABLE IF EXISTS follows CASCADE;
DROP TABLE IF EXISTS endorsements CASCADE;
DROP TABLE IF EXISTS community_likes CASCADE;
DROP TABLE IF EXISTS community_comments CASCADE;
DROP TABLE IF EXISTS community_posts CASCADE;
DROP TABLE IF EXISTS saved_talents CASCADE;
DROP TABLE IF EXISTS user_preferences CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS job_applications CASCADE;
DROP TABLE IF EXISTS jobs CASCADE;
DROP TABLE IF EXISTS companies CASCADE;
DROP TABLE IF EXISTS personas CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- ลบฟังก์ชัน
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS increment_post_likes() CASCADE;
DROP FUNCTION IF EXISTS decrement_post_likes() CASCADE;
DROP FUNCTION IF EXISTS increment_post_comments() CASCADE;

SELECT 'All tables dropped successfully!' as result;
