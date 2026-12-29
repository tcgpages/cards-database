import { Card } from "../../../interfaces"
import Set from "../SP3"

const card: Card = {
	set: Set,
	name: { ja: "妖しいカンヅメ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のポケモンを1匹選び、HPを「80」回復する。その後、そのポケモンについている超エネルギーを1個選び、トラッシュする。（超エネルギーがついていないポケモンには使えない。）",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 560997,
				tcgplayer: 593957,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
