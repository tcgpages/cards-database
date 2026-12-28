import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を 溜める 性質。 時々 思い切り 放電 しないと ストレスを 感じる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ピカガード" },
			effect: { ja: "このポケモンはマヒにならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 10,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 598319 },
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [25],
}

export default card
