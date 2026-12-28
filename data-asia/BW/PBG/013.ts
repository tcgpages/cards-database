import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "ゲーチス" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手の手札を見て、その中の「グッズ」をすべて相手の山札にもどし、山札を切る。その後、もどしたカードの枚数ぶん、このカードの持ち主は山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567987 },
		},
	],
	rarity: "None",
}

export default card
