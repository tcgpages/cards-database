import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーリターナー" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュの基本エネルギーを4枚、相手に見せてから、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669890 },
		},
	],
	rarity: "None",
}

export default card
