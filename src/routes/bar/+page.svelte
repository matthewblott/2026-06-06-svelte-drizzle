<script lang="ts">
  import { get_bar, get_todos } from "./bar.remote";
  import { resolve } from "$app/paths";

  const data = await get_bar();
  const todos = await get_todos();

</script>

<h1>Bar</h1>

<p>{data.bar}</p>

<a href={resolve("/foo")}>Baz</a>

{#each todos as todo(todo.id)}
  <p>{todo.title}</p>
{/each}

