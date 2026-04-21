import { createServerSupabaseClient } from "./supabase"

export async function ensureProfilesTable() {
  const supabase = createServerSupabaseClient()

  try {
    // Check if profiles table exists
    const { error: tableError } = await supabase.from("profiles").select("id").limit(1)

    if (tableError && tableError.code === "42P01") {
      // Table doesn't exist
      console.log("Profiles table doesn't exist, creating it...")

      // Create profiles table
      const { error: createError } = await supabase.rpc("create_profiles_table")

      if (createError) {
        console.error("Error creating profiles table:", createError)
        throw createError
      }

      console.log("Profiles table created successfully")
    }

    return { success: true }
  } catch (error) {
    console.error("Error ensuring profiles table:", error)
    return { success: false, error }
  }
}

// Function to manually add admin role to a user
export async function addAdminRoleToUser(email: string) {
  const supabase = createServerSupabaseClient()

  try {
    // Get user by email
    const { data: userData, error: userError } = await supabase.auth.admin.listUsers()

    if (userError) {
      console.error("Error getting users:", userError)
      throw userError
    }

    const user = userData.users.find((u) => u.email === email)

    if (!user) {
      console.error("User not found:", email)
      return { success: false, error: "User not found" }
    }

    // Update or create profile with admin role
    const { error: upsertError } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email,
      role: "admin",
      updated_at: new Date().toISOString(),
    })

    if (upsertError) {
      console.error("Error updating profile:", upsertError)
      throw upsertError
    }

    console.log("Admin role added to user:", email)
    return { success: true }
  } catch (error) {
    console.error("Error adding admin role:", error)
    return { success: false, error }
  }
}
