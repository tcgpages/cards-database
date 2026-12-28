import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "キャモメ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "海辺の 断崖絶壁に 巣を 作る。 上昇気流を 利用して 大空に 舞い上がる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563626,
				tcgplayer: 603890,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563626,
				tcgplayer: 603890,
			},
		},
	],
	rarity: "Common",
	dexId: [278],
}

export default card
