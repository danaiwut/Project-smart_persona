import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// อ่านค่าจาก environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables:')
  console.error('   - NEXT_PUBLIC_SUPABASE_URL')
  console.error('   - SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function runSQL(sqlContent) {
  try {
    const { data, error } = await supabase.rpc('exec_sql', {
      sql_query: sqlContent
    })

    if (error) {
      console.error('❌ SQL Error:', error.message)
      return false
    }

    console.log('✅ SQL executed successfully')
    if (data) console.log('Result:', data)
    return true
  } catch (err) {
    console.error('❌ Error:', err.message)
    return false
  }
}

async function runSQLFromFile(filePath) {
  const fullPath = path.resolve(filePath)

  if (!fs.existsSync(fullPath)) {
    console.error(`❌ File not found: ${fullPath}`)
    process.exit(1)
  }

  console.log(`📄 Running SQL from: ${fullPath}`)
  const sqlContent = fs.readFileSync(fullPath, 'utf-8')
  return await runSQL(sqlContent)
}

// CLI usage
const args = process.argv.slice(2)

if (args.length === 0) {
  console.log(`
Usage:
  node run-sql.js <sql-file-path>
  
Examples:
  node run-sql.js ./sql/create-tables.sql
  node run-sql.js ./sql/seed-data.sql
`)
  process.exit(0)
}

const filePath = args[0]
runSQLFromFile(filePath)
