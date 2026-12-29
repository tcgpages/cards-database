import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "幸せを 運ぶと いわれている。 傷ついた 人に タマゴを 分けてあげる 優しい ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ラッキーパンチ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札が7枚でないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564026,
				tcgplayer: 603553,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564026 },
		},
	],
	rarity: "Common",
	dexId: [113],
}

export default card
