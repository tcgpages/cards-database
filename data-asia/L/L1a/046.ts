import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ドンファン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴマゾウ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669960 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669960 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [232],
	suffix: "Prime",
}

export default card
