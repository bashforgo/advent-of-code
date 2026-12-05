import { bfs } from "@utilities/bfs";
import { dijkstras } from "@utilities/dijkstras";
import { bench, run } from "mitata";
import { fancyMicrowave, parseInput } from "./main";

const buttons = parseInput("[9] [*9] [/2] [1->9] [oct] [bksp]").buttons;

bench("dijkstras", function* () {
  yield {
    bench: () => {
      dijkstras(
        { value: 0 },
        function* (state) {
          for (const button of buttons) {
            const nextValue = fancyMicrowave([button], state.value);
            if (state.value === nextValue) continue;
            yield { value: nextValue };
          }
        },
        () => 1,
      );
    },
  };
});

bench("bfs", function* () {
  yield {
    bench: () => {
      bfs({ value: 0 }, function* (state) {
        for (const button of buttons) {
          const nextValue = fancyMicrowave([button], state.value);
          if (state.value === nextValue) continue;
          yield { value: nextValue };
        }
      });
    },
  };
});

bench("bfs 0", function* () {
  yield {
    bench: () => {
      bfs(0, function* (value) {
        for (const button of buttons) {
          const nextValue = fancyMicrowave([button], value);
          if (value === nextValue) continue;
          yield nextValue;
        }
      });
    },
  };
});

await run();
