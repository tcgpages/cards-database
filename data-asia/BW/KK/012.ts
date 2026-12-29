import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンキャッチャー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604723,
				cardmarket: 567505,
			},
		},
	],
	rarity: "None",
}

export default card
