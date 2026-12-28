import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "自分の 巣を 作るための 植物の クキを 一本 いつも 持って 歩いている。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "ネギでたたく" },
			damage: 50,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ネギでたたく」が使えない。" },
		},
		{
			name: { ja: "ナベでたたく" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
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
				cardmarket: 562522,
				tcgplayer: 606105,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [83],
}

export default card
