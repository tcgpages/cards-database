import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "ボスの指令" },
	illustrator: "akagi",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709139 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
