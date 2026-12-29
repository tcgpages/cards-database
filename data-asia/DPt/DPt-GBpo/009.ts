import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ムックル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "むれを つくることで １ぴきでの よわさを カバーしあっているが むれが おおきくなると もめだす。" },
	stage: "Basic",
	level: 5,

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678437,
				tcgplayer: 608990,
			},
		},
	],
	rarity: "None",
	dexId: [396],
}

export default card
