import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ボスの指令" },
	illustrator: "NC Empire",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807580,
				tcgplayer: 676140,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
