import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "夜のタンカ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンまたは基本エネルギーを1枚選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807565,
				tcgplayer: 632807,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
