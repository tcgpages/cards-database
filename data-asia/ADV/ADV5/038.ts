import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "レジアイスex" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "クリスタルボディー" },
			effect: { ja: "このポケモンは、相手のワザによる効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "フリーズロック" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784038 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784038 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [378],
}

export default card
