-- ฟังก์ชันสำหรับรัน SQL ผ่าน Supabase
-- รันไฟล์นี้ใน Supabase SQL Editor ก่อนใช้งาน run-sql.js

CREATE OR REPLACE FUNCTION exec_sql(sql_query TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  EXECUTE sql_query;
END;
$$;

-- ให้สิทธิ์ role anon และ authenticated
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO service_role;
