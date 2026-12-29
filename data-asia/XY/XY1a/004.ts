import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ヤナップ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "元気の ない ポケモンに 頭の 葉っぱを 分け与える。 疲れを 取る 効果が あるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "やどりぎのタネ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564494,
				tcgplayer: 603082,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564494,
				tcgplayer: 603082,
			},
		},
	],
	rarity: "Common",
	dexId: [511],
}

export default card
