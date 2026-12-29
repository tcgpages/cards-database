import { Card } from "../../../interfaces"
import Set from "../SM-P"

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
				tcgplayer: 598170,
				cardmarket: 468839,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
