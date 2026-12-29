import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の手札にある2進化ポケモンを1枚、そのポケモンへと進化する自分の場のたねポケモンにのせて進化させる。（最初の自分の番と、この番出したばかりのたねポケモンには使えない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564990,
				tcgplayer: 599328,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
