import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ヨーギラス" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "地底 奥深くで 生まれる。 まわりの 土を たいらげると 地上に 現われ サナギになる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなしぶき" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "つきさす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570313 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [246],
}

export default card
