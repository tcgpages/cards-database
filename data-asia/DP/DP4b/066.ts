import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "夜明けのスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の草ポケモンまたは水ポケモンに、手札からエネルギーを出して1枚つけるたび、そのポケモンのダメージカウンターを1個とり、特殊状態をすべて回復させる。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698656,
				tcgplayer: 606826,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698656,
				tcgplayer: 606826,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
