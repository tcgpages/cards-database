import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニョロモ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "スベスベした 黒い皮膚は 薄く 湿っている。 内臓の 一部が 透けて 渦巻状に みえる。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Water"],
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
				cardmarket: 562479,
				tcgplayer: 606147,
			},
		},
	],
	rarity: "Common",
	dexId: [60],
}

export default card
