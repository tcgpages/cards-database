import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "アメモース" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "アメタマ" },

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぎんいろのかぜ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783920 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783920 },
		},
	],
	rarity: "Holo Rare",
	dexId: [284],
}

export default card
