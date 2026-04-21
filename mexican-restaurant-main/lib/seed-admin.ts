import { createServerSupabaseClient } from "./supabase"

export async function seedAdminUser() {
  const supabase = createServerSupabaseClient()

  try {
    // First, check if the profiles table exists
    const { data: tableExists, error: tableError } = await supabase.rpc("exec", {
      query: `
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = 'profiles'
        );
      `,
    })

    if (tableError) {
      console.error("Error checking if profiles table exists:", tableError)

      // Try to create the profiles table if it doesn't exist
      await supabase.rpc("exec", {
        query: `
          CREATE TABLE IF NOT EXISTS public.profiles (
            id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
            email TEXT UNIQUE,
            role TEXT DEFAULT 'user',
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
          );
        `,
      })
    }

    // Check if admin user already exists
    const { data: existingAdmins, error: checkError } = await supabase
      .from("profiles")
      .select("id, email")
      .eq("role", "admin")
      .limit(1)

    if (checkError && checkError.code !== "42P01") {
      console.error("Error checking for existing admin:", checkError)
      throw new Error(`Failed to check for existing admin: ${checkError.message}`)
    }

    if (existingAdmins && existingAdmins.length > 0) {
      const existingAdmin = existingAdmins[0]
      console.log("Admin user already exists:", existingAdmin.email)
      return {
        message: "Admin user already exists",
        created: false,
        email: existingAdmin.email,
      }
    }

    // Use hardcoded values for admin credentials
    const adminEmail = "admin@elfogon.com"
    const adminPassword = "Admin123!" // Simple password for easy access

    // Check if the user already exists in auth.users
    const { data: existingUser, error: userError } = await supabase.auth.admin.listUsers()

    if (userError) {
      console.error("Error checking existing users:", userError)
      throw new Error(`Failed to check existing users: ${userError.message}`)
    }

    const userExists = existingUser.users.find((user) => user.email === adminEmail)
    let userId

    if (userExists) {
      console.log("User already exists in auth.users, updating password")
      userId = userExists.id

      // Update the user's password
      const { error: updateError } = await supabase.auth.admin.updateUserById(userId, { password: adminPassword })

      if (updateError) {
        console.error("Error updating user password:", updateError)
        throw new Error(`Failed to update user password: ${updateError.message}`)
      }
    } else {
      // Create the admin user with Supabase Auth
      const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
        email: adminEmail,
        password: adminPassword,
        email_confirm: true,
      })

      if (authError) {
        console.error("Error creating admin user:", authError)
        throw new Error(`Failed to create admin user: ${authError.message}`)
      }

      if (!authUser.user) {
        throw new Error("Failed to create admin user: No user returned")
      }

      userId = authUser.user.id
    }

    // Create or update the profile with admin role
    const { error: profileError } = await supabase.from("profiles").upsert({
      id: userId,
      email: adminEmail,
      role: "admin",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })

    if (profileError) {
      console.error("Error creating admin profile:", profileError)
      throw new Error(`Failed to create admin profile: ${profileError.message}`)
    }

    console.log(`Admin user created/updated successfully with email: ${adminEmail}`)
    console.log(`Admin password: ${adminPassword}`)

    return {
      message: "Admin user created/updated successfully",
      created: true,
      email: adminEmail,
      password: adminPassword,
    }
  } catch (error) {
    console.error("Error in seedAdminUser:", error)
    throw error
  }
}
