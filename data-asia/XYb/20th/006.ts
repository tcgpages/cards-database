import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "パラス" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "穴を 掘り 木の根っこから 栄養を 取るが ほとんどは 背中の キノコに 奪われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっとすいとる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563037,
				tcgplayer: 605237,
			},
		},
	],
	rarity: "None",
	dexId: [46],
}

export default card
