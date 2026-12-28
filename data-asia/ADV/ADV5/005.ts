import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ラフレシアex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "どくせいアロマ" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783913 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783913 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [45],
}

export default card
