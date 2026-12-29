import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "レポーター" },
	illustrator: "Teeziro",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。相手の手札を見る。相手の山札を上から1枚見て、もとにもどす。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735489 },
		},
	],
	regulationMark: "J",
	rarity: "Ultra Rare",
}

export default card
