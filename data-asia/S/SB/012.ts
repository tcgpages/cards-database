import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "いれかえフロート" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトル場の水ポケモンをベンチポケモンと入れ替える。その後、ベンチに入れ替えたポケモンのHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524900,
				tcgplayer: 596101,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
