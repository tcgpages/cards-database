import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "メリープ" },
	illustrator: "Orca",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "体毛が こすれて 静電気が たまる。  電力が 沢山 たまるほど 尻尾の  先に ついた 電球が 明るく 光る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "ピッカリだま" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761039 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [179],
}

export default card
