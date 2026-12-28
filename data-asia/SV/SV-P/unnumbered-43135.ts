import { Card } from "../../../interfaces"
import Set from "../SV-P"

const card: Card = {
	set: Set,
	name: { ja: "勝利のしるし" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["2nd-place"],
		},
	],
	rarity: "Promo",
	regulationMark: "G",
}

export default card
