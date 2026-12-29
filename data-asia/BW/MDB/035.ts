import { Card } from "../../../interfaces"
import Set from "../MDB"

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
			thirdParty: {
				tcgplayer: 604804,
				cardmarket: 568240,
			},
		},
	],
	rarity: "None",
}

export default card
