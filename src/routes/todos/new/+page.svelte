<script>
  import { createTodo } from "../todos.remote";
  // console.log(createTodo);
  // console.log(createTodo.fields);
  console.log(createTodo.fields.title.issues());
</script>
<form {...createTodo}>
<input placeholder="Title" name="title" />
{#each createTodo.fields.title.issues() as issue}
  <p>{issue.message}</p>
{/each}


  <input placeholder="Description" name="description" />
  <button type="submit">Create</button>
</form>
