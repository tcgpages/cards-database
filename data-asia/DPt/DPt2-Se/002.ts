import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロス四" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Basic",
	level: 51,

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: [],
			effect: { ja: "次の自分の番、自分が使う「メガホーン」のダメージは「100」になる。" },
		},
		{
			name: { ja: "メガホーン" },
			damage: 50,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608762 },
		},
	],
	rarity: "None",
	dexId: [214],
	suffix: "SP",
}

export default card
