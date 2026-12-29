import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の手札から2進化ポケモンを1枚選び、そのポケモンへと進化する自分の場のたねポケモンにのせ、1進化をとばして進化させる。（最初の自分の番と、この番出したばかりのポケモンには使えない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482169,
				tcgplayer: 595002,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
