<script lang="ts">
  import { getTodos } from "./todos.remote";
  import { resolve } from "$app/paths";

  const todos = await getTodos();

</script>

<h1>Todos</h1>

{#each todos as todo(todo.id)}
  <p>{todo.title}</p>
  
  <a href={resolve(`/todos/${todo.id}`)}>Todo</a>

{/each}

