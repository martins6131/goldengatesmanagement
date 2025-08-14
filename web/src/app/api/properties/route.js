import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const properties = await sql`
      SELECT 
        p.*,
        u.name as property_manager_name,
        COUNT(t.id) as total_tasks,
        COUNT(CASE WHEN t.status = 'completed' THEN 1 END) as completed_tasks,
        COUNT(CASE WHEN t.status = 'pending' THEN 1 END) as pending_tasks
      FROM properties p
      LEFT JOIN auth_users u ON p.property_manager_id = u.id
      LEFT JOIN tasks t ON p.id = t.property_id
      GROUP BY p.id, u.name
      ORDER BY p.created_at DESC
    `;

    return Response.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    return Response.json({ error: "Failed to fetch properties" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, address, description } = body;

    if (!name || !address) {
      return Response.json({ error: "Name and address are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO properties (name, address, description, property_manager_id)
      VALUES (${name}, ${address}, ${description}, ${session.user.id})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating property:', error);
    return Response.json({ error: "Failed to create property" }, { status: 500 });
  }
}