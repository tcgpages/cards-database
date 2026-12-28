import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン四" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ロイヤルゲイン" },
			effect: { ja: "このポケモンに、手札から草エネルギーをつけるたび、このポケモンのダメージカウンターを1個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "リーフニードル" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の草エネルギーの数ぶんコインを投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{ type: "holo" },
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608763 },
		},
	],
	rarity: "None",
	dexId: [416],
	suffix: "SP",
}

export default card
