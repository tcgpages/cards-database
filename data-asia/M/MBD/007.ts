import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "マホミル" },
	illustrator: "Taiga Kayama",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "甘い 香りを 取りこむほどに 体は 大きく 膨らむが エネルギーが 減ると しぼんでいく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドレインキッス" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660152 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [868],
}

export default card
