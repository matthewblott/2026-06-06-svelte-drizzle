import { form, query } from "$app/server"
import { db } from "$lib/server/db"
import * as v from 'valibot';

export const get_bar = query(async () => {
  return {
    bar: "barz!"
  }
});

export const get_todos = query(async () => db.query.todos.findMany());

export const create_todo = form(v.object({
    title: v.pipe(v.string(), v.nonEmpty()),
    description: v.pipe(v.string(), v.nonEmpty()),
  }),
  async ({ title, description }) => {
    // const todo = db.query.todos.insert({ title, description });
    // return { todo };


  });
  
