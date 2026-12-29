import { Card } from "../../../interfaces"
import Set from "../XY8b"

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
			name: { ja: "イオンプール" },
			cost: ["Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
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
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563400,
				tcgplayer: 604112,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563400 },
		},
	],
	rarity: "Common",
	dexId: [223],
}

export default card
