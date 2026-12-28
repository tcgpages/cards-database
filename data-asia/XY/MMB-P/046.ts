import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "灼熱の大地" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の手札から炎エネルギーまたは闘エネルギーを1枚選び、トラッシュしてよい。トラッシュした場合、自分の山札を2枚引く。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792483,
				tcgplayer: 606429,
			},
		},
	],
	rarity: "None",
}

export default card
