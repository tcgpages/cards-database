import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ四" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Basic",
	level: 52,

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "20+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 100,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 608778 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608778 },
		},
	],
	rarity: "None",
	dexId: [76],
	suffix: "SP",
}

export default card
