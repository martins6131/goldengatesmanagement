import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const result = await sql`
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
      WHERE t.id = ${id}
    `;

    if (result.length === 0) {
      return Response.json({ error: "Task not found" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error fetching task:', error);
    return Response.json({ error: "Failed to fetch task" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { title, description, property_id, assigned_to, category_id, priority, status, due_date } = body;

    const setClauses = [];
    const values = [];
    let paramCount = 0;

    if (title !== undefined) {
      paramCount++;
      setClauses.push(`title = $${paramCount}`);
      values.push(title);
    }

    if (description !== undefined) {
      paramCount++;
      setClauses.push(`description = $${paramCount}`);
      values.push(description);
    }

    if (property_id !== undefined) {
      paramCount++;
      setClauses.push(`property_id = $${paramCount}`);
      values.push(property_id);
    }

    if (assigned_to !== undefined) {
      paramCount++;
      setClauses.push(`assigned_to = $${paramCount}`);
      values.push(assigned_to);
    }

    if (category_id !== undefined) {
      paramCount++;
      setClauses.push(`category_id = $${paramCount}`);
      values.push(category_id);
    }

    if (priority !== undefined) {
      paramCount++;
      setClauses.push(`priority = $${paramCount}`);
      values.push(priority);
    }

    if (status !== undefined) {
      paramCount++;
      setClauses.push(`status = $${paramCount}`);
      values.push(status);
      
      // If marking as completed, set completed_at
      if (status === 'completed') {
        paramCount++;
        setClauses.push(`completed_at = $${paramCount}`);
        values.push(new Date().toISOString());
      }
    }

    if (due_date !== undefined) {
      paramCount++;
      setClauses.push(`due_date = $${paramCount}`);
      values.push(due_date);
    }

    if (setClauses.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    // Add updated_at
    paramCount++;
    setClauses.push(`updated_at = $${paramCount}`);
    values.push(new Date().toISOString());

    // Add task id for WHERE clause
    paramCount++;
    values.push(id);

    const query = `UPDATE tasks SET ${setClauses.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: "Task not found" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating task:', error);
    return Response.json({ error: "Failed to update task" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const result = await sql`DELETE FROM tasks WHERE id = ${id} RETURNING id`;

    if (result.length === 0) {
      return Response.json({ error: "Task not found" }, { status: 404 });
    }

    return Response.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error('Error deleting task:', error);
    return Response.json({ error: "Failed to delete task" }, { status: 500 });
  }
}