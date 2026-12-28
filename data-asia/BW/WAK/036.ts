import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "鋼の 体を つくるために 鉄鉱石を 食べている。 ときどき レールも 食べてしまう 困りもの。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567938 },
		},
	],
	rarity: "None",
	dexId: [304],
}

export default card
