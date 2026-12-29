import { Card } from "../../../interfaces"
import Set from "../SMC"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンキャッチャー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565116,
				tcgplayer: 598622,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
