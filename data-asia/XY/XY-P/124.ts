import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "ひとたび 怒ると 大暴れ。 空を 飛びながら 地上の 野山を 炎で 焼き払う。" },
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "てしたをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを3枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "りゅうのはどう" },
			damage: 130,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602029,
				cardmarket: 553339,
			},
		},
	],
	rarity: "Promo",
	dexId: [373],
}

export default card
