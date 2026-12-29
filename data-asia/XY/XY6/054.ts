import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "尻尾で 地面を 掘って 迷路のような 巣穴を 作る。 羽で 少しだけ 飛べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほるほる" },
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563663,
				tcgplayer: 603821,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563663,
				tcgplayer: 603821,
			},
		},
	],
	rarity: "Common",
	dexId: [206],
}

export default card
