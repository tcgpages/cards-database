import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "絶対に 脱出 不可能な すりばち状の 巣穴を つくって 獲物が 落ちてくるのを 待つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どろかけ" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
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
				cardmarket: 563871,
				tcgplayer: 603713,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563871,
				tcgplayer: 603713,
			},
		},
	],
	rarity: "Common",
	dexId: [328],
}

export default card
