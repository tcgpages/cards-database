import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "なにも ない ばしょに あった タマゴのなかから すがたを あらわし せかいを うみだしたと されている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "リーフリフレッシュ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員から、ダメージカウンターをそれぞれ3個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 675986 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675986,
				tcgplayer: 609390,
			},
		},
	],
	rarity: "None",
	dexId: [493],
}

export default card
