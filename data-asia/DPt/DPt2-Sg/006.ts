import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ナマズン四" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "ねむりのはどう" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 608779 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608779 },
		},
	],
	rarity: "None",
	dexId: [340],
	suffix: "SP",
}

export default card
