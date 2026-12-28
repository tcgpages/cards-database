import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンキャッチャー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563247,
				tcgplayer: 605362,
			},
		},
	],
	rarity: "None",
}

export default card
