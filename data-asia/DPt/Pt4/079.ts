import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "はじまりの扉" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札の「アルセウス」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676229 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676229 },
		},
	],
	rarity: "Uncommon",
}

export default card
