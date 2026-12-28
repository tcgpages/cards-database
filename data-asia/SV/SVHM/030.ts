import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の手札から2進化ポケモンを1枚選び、そのポケモンへと進化する自分の場のたねポケモンにのせ、1進化をとばして進化させる。（最初の自分の番や、出したばかりのポケモンには使えない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752348,
				tcgplayer: 588777,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
