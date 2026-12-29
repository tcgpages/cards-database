import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやかし" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダークバインド" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784418 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784418 },
		},
	],
	rarity: "Holo Rare",
	dexId: [302],
}

export default card
