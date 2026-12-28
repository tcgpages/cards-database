import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "鍛冶屋" },
	illustrator: "Masakazu Fukuda",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュから炎エネルギーを2枚選び、自分の炎ポケモン1匹につける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792473,
				tcgplayer: 606406,
			},
		},
	],
	rarity: "None",
}

export default card
