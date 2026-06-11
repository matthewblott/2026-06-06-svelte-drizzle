import { form, query } from "$app/server"
import { db } from "$lib/server/db"
import * as v from 'valibot';

export const getTodos = query(async () => db.query.todos.findMany());

// export const getTodoById = query(v.string(), async (id) =>
//   await db.query.todos.findFirst({
//     where: { id: parseInt(id) } 
//   })
// );

// export const getTodoById = query(v.number(), async (id) =>
//   await db.query.todos.findFirst({
//     where: (todos, { eq }) => eq(todos.id, id),
//   })
// );

// export const create_todo = form(v.object({
//     title: v.pipe(v.string(), v.nonEmpty()),
//     description: v.pipe(v.string(), v.nonEmpty()),
//   }),
//   async ({ title, description }) => {
//     // const todo = db.query.todos.insert({ title, description });
//     // return { todo };
//   });
//   
//
