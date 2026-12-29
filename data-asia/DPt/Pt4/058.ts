import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "なにも ない ばしょに あった タマゴのなかから すがたを あらわし せかいを うみだしたと されている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "グラウンドブレイク" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676191,
				tcgplayer: 607650,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676191 },
		},
	],
	rarity: "Holo Rare",
	dexId: [493],
}

export default card
