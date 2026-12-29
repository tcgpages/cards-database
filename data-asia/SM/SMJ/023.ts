import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "まんたんのくすり" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモン1匹のHPを、すべて回復する。その後、そのポケモンについているエネルギーを、すべてトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564828,
				tcgplayer: 596617,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
