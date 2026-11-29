import { maxBy } from "@std/collections";
import { DoublyLinkedList } from "@utilities/DoublyLinkedList.ts";
import { identity } from "@utilities/identity.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseGame = (input: string) => {
  const [, numberOfPlayers, lastMarbleNumber] = (
    input.match(/(\d+) players; last marble is worth (\d+) points/) ?? throw_()
  ).map(Number);
  return { numberOfPlayers, lastMarbleNumber };
};

export const play = (numberOfPlayers: number, lastMarbleNumber: number) => {
  const scoreBoard = range(1, numberOfPlayers)
    .map(() => 0)
    .toArray();
  const marbles = new DoublyLinkedList<number>();
  marbles.push(0);

  let currentPlayer = 0;
  let [currentMarbleNode] = marbles.nodes();
  let nextMarbleNumber = 1;

  function takeTurn() {
    let score: number;

    if (nextMarbleNumber % 23 === 0) {
      const [removedMarbleNode] = marbles
        .counterClockwiseCircle(currentMarbleNode)
        .drop(7);
      [currentMarbleNode] = marbles.clockwiseCircle(removedMarbleNode).drop(1);
      marbles.remove(removedMarbleNode);

      score = nextMarbleNumber + removedMarbleNode.value;
    } else {
      const [insertAfterNode] = marbles
        .clockwiseCircle(currentMarbleNode)
        .drop(1);
      currentMarbleNode = marbles.insertAfter(
        nextMarbleNumber,
        insertAfterNode,
      );

      score = 0;
    }

    nextMarbleNumber++;

    scoreBoard[currentPlayer] += score;
    currentPlayer = (currentPlayer + 1) % numberOfPlayers;

    return score;
  }

  do {
    takeTurn();
  } while (nextMarbleNumber <= lastMarbleNumber);

  return scoreBoard;
};

export const part1 = (input: string) => {
  const { numberOfPlayers, lastMarbleNumber } = parseGame(input);
  const scoreBoard = play(numberOfPlayers, lastMarbleNumber);
  return maxBy(scoreBoard, identity);
};

export const part2 = (input: string) => {
  const { numberOfPlayers, lastMarbleNumber } = parseGame(input);
  const scoreBoard = play(numberOfPlayers, lastMarbleNumber * 100);
  return maxBy(scoreBoard, identity);
};

await run(import.meta, { part1, part2 });
