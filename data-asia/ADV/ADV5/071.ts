import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "メタグロスex" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "メタルリバース" },
			damage: 40,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "コメットパンチ" },
			damage: "50+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784086 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784086 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [376],
}

export default card
