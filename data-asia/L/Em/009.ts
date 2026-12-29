import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Noriko Hotta",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のポケモン1匹から進化するポケモン、またはその上のポケモンを、手札から1枚選び、そのポケモンにのせて進化させる。[ポケモンを選んだ場合、ポケモンをとばして進化させる。］",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669162,
				tcgplayer: 608715,
			},
		},
	],
	rarity: "None",
}

export default card
