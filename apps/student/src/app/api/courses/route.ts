import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export async function GET(_request: Request) {
  const allCourses = await db.query.course.findMany();

  return Response.json(allCourses, { status: 200 });
}
