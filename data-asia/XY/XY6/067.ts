import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ケンホロウ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "オスは 頭に 飾りを 持つ。 トレーナー 以外の 人には けっして 懐かない 性質。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハトーボー" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "フェザーダンス" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザのダメージは「+80」される。" },
		},
		{
			name: { ja: "ゴッドバード" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563676,
				tcgplayer: 603883,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563676,
				tcgplayer: 603883,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [521],
}

export default card
