import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "エレキジェネレーター" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から5枚見て、その中から「基本雷エネルギー」を2枚まで選び、ベンチの雷ポケモンに好きなようにつける。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807552,
				tcgplayer: 632787,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
