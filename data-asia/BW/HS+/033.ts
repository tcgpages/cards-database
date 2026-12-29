import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "ポケモン図鑑" },
	illustrator: "Noriko Hotta",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569894 },
		},
	],
	rarity: "None",
}

export default card
