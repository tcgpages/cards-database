import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "胴体は こどもたちの 巣穴。 いろんな フェロモンを だして こどもたちを 自由に 操る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミツハニー" },

	attacks: [
		{
			name: { ja: "しゅうけつしれい" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から「ミツハニー」を好きなだけ選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ダメージビート" },
			damage: "20×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568543,
				tcgplayer: 601607,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568543,
				tcgplayer: 601607,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [416],
}

export default card
