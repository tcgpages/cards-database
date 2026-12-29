import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー転送" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札の基本エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676462,
				tcgplayer: 608740,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 676462 },
		},
	],
	rarity: "None",
}

export default card
