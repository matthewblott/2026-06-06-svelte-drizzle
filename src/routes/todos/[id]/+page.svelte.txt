<script lang="ts">
  import { getTodoById } from "../todos.remote";
  import { page } from '$app/state'

  const id = parseInt(page.params.id!);
  const todo = await getTodoById(id);

</script>

<h1>Todo</h1>

<form>

  <input type="text" value={todo?.title} name="title">
  
</form>

