import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "アクロマ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、おたがいのベンチポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568189 },
		},
	],
	rarity: "None",
}

export default card
