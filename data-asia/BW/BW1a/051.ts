import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "まんたんのくすり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPをすべて回復する。その後、そのポケモンについているエネルギーをすべてトラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570041,
				tcgplayer: 600813,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570041,
				tcgplayer: 600813,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
