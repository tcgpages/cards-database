import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルティメットゾーン" },
	illustrator: "Yusuke Ishikawa",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとに何回でも、自分のベンチポケモンのエネルギーを1個選び、自分のバトル場の「アルセウス」につけ替えてよい。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676247,
				tcgplayer: 607729,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676247 },
		},
	],
	rarity: "Uncommon",
}

export default card
