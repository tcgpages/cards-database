import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ホルード" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "大きな 耳は １トンを 超える 岩を 楽に 持ち上げる パワー。 工事現場で 大活躍する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホルビー" },

	attacks: [
		{
			name: { ja: "くだく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "じしん" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564034,
				tcgplayer: 603557,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564034 },
		},
	],
	rarity: "Uncommon",
	dexId: [660],
}

export default card
