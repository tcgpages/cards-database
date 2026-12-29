import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ヤロー" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を2枚までトラッシュし、その枚数×2枚、自分の山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570266 },
		},
	],
	regulationMark: "D",
	rarity: "Hyper rare",
}

export default card
