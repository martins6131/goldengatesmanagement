import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const propertyId = searchParams.get('property_id');
    const assignedTo = searchParams.get('assigned_to');

    let query = `
      SELECT 
        t.*,
        p.name as property_name,
        u_assigned.name as assigned_to_name,
        u_created.name as created_by_name,
        tc.name as category_name,
        tc.color as category_color
      FROM tasks t
      LEFT JOIN properties p ON t.property_id = p.id
      LEFT JOIN auth_users u_assigned ON t.assigned_to = u_assigned.id
      LEFT JOIN auth_users u_created ON t.created_by = u_created.id
      LEFT JOIN task_categories tc ON t.category_id = tc.id
      WHERE 1=1
    `;
    
    const values = [];
    let paramCount = 0;

    if (status) {
      paramCount++;
      query += ` AND t.status = $${paramCount}`;
      values.push(status);
    }

    if (priority) {
      paramCount++;
      query += ` AND t.priority = $${paramCount}`;
      values.push(priority);
    }

    if (propertyId) {
      paramCount++;
      query += ` AND t.property_id = $${paramCount}`;
      values.push(propertyId);
    }

    if (assignedTo) {
      paramCount++;
      query += ` AND t.assigned_to = $${paramCount}`;
      values.push(assignedTo);
    }

    query += ` ORDER BY t.created_at DESC`;

    const tasks = await sql(query, values);
    return Response.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return Response.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, property_id, assigned_to, category_id, priority, due_date } = body;

    if (!title || !property_id) {
      return Response.json({ error: "Title and property_id are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO tasks (title, description, property_id, assigned_to, created_by, category_id, priority, due_date)
      VALUES (${title}, ${description}, ${property_id}, ${assigned_to}, ${session.user.id}, ${category_id}, ${priority || 'medium'}, ${due_date})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    return Response.json({ error: "Failed to create task" }, { status: 500 });
  }
}