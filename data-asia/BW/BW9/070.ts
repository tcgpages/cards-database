import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "リバーサルトリガー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけている「プラズマ団」のポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567582,
				tcgplayer: 602765,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567582,
				tcgplayer: 602765,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
