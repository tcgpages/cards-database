import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "まんたんのくすり" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPをすべて回復する。その後、そのポケモンについているエネルギーをすべてトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563248,
				tcgplayer: 605361,
			},
		},
	],
	rarity: "None",
}

export default card
