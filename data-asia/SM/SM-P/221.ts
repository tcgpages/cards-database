import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "夕日を 浴び 特別な 進化を した ルガルガン。 もの静かだが 激しい 闘志を 秘めている。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },

	attacks: [
		{
			name: { ja: "デスローグ" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数×20ダメージ追加。" },
		},
		{
			name: { ja: "アクセルロック" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598298,
				cardmarket: 469664,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [745],
}

export default card
