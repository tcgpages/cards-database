import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オニドリル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "大きな 翼で １日中 飛び回る 体力の 持ち主。 鋭い クチバシで 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "オニスズメ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "マシンガンドリル" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを5回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "きゅうこうか" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602020,
				cardmarket: 553294,
			},
		},
	],
	rarity: "Promo",
	dexId: [22],
}

export default card
