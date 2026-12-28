import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "クラッシュハンマー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手のポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570039,
				tcgplayer: 600796,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570039,
				tcgplayer: 600796,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
