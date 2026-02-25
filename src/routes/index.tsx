import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <main>
      <section class="min-h-screen h-max w-full relative bg-gradient-1 text-white">
        <h1>Hello world</h1>
        <div>
          Can't wait to see what you build with qwik!
          <br />
          Happy coding.
        </div>
      </section>
      <section class="h-[250vh] bg-amber-50 w-full">

      </section>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
