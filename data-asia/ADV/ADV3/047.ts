import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "レックウザex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "スパイラルグロウ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドラゴンバースト" },
			damage: "40×",
			cost: ["Fire", "Lightning"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784367 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784367 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [384],
}

export default card
