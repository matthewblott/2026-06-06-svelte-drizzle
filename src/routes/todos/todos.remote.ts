import { form, query, getRequestEvent } from "$app/server"
import { db } from "$lib/server/db"
import { eq } from "drizzle-orm";
import { todos } from "$lib/server/db/schema"
import { redirect } from "@sveltejs/kit";
import * as v from 'valibot';

export const getTodos = query(async () => db.query.todos.findMany());

export const getTodoById = query(v.number(), async (id) =>
  await db.query.todos.findFirst({
    where: (todos, { eq }) => eq(todos.id, id),
  })
);


export const getTodoById2 = query(v.number(), async (id) =>
  // await db.query.todos.findFirst({
  //   where: (todos, { eq }) => eq(todos.id, id),
  // })
  await db.select().from(todos).where(eq(todos.id, id))
);

export const createTodo = form(v.object({
    title: v.pipe(v.string(), v.nonEmpty('Title is required')),
    description: v.pipe(v.string(), v.nonEmpty()),
  }),
  async ({ title, description }) => {
    // const event = getRequestEvent();

    await db.insert(todos).values({
      title, description
    });
    
    redirect(303, '/todos');

  });
  

