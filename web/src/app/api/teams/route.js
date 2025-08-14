import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const teams = await sql`
      SELECT 
        t.*,
        u.name as property_manager_name,
        COUNT(tm.user_id) as member_count
      FROM teams t
      LEFT JOIN auth_users u ON t.property_manager_id = u.id
      LEFT JOIN team_members tm ON t.id = tm.team_id
      GROUP BY t.id, u.name
      ORDER BY t.created_at DESC
    `;

    return Response.json(teams);
  } catch (error) {
    console.error('Error fetching teams:', error);
    return Response.json({ error: "Failed to fetch teams" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, description } = body;

    if (!name) {
      return Response.json({ error: "Team name is required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO teams (name, description, property_manager_id)
      VALUES (${name}, ${description}, ${session.user.id})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating team:', error);
    return Response.json({ error: "Failed to create team" }, { status: 500 });
  }
}