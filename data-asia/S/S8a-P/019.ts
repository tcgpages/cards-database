import { Card } from "../../../interfaces"
import Set from "../S8a-P"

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
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは、弱点・抵抗力を計算しない。］" },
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
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594636 },
		},
	],
	rarity: "Classic Collection",
	dexId: [232],
	suffix: "Prime",
}

export default card
