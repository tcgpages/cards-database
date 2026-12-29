import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ピクニックガール" },
	illustrator: "Susumu Maeya",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "コインを1回投げる。オモテなら4枚、ウラなら2枚、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761106 },
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
