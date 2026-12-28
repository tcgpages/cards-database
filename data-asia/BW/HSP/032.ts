import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875552 },
		},
	],
	rarity: "None",
}

export default card
