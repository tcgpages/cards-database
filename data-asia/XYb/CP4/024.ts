import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "テッポウオ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "吸盤の ように 変化した 背びれで マンタインに くっつき 食べ残しを 分けてもらっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワイルドリバー" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562703,
				tcgplayer: 605521,
			},
		},
	],
	rarity: "None",
	dexId: [223],
}

export default card
