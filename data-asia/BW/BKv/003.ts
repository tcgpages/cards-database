import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "モンメン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "風に 吹かれて 気ままに 移動。 雨の 日は 体が 重いので 大木の 根元で 雨宿り。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すいとる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605027,
				cardmarket: 569804,
			},
		},
	],
	rarity: "None",
	dexId: [546],
}

export default card
