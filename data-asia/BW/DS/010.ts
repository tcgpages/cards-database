import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "高い 知能を 持つ ポケモン。 腕を 折りたたんで 飛べば ジェット機を 追い越す スピードだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スカイブレード" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分のベンチに「ラティアス」がいるなら、20ダメージを追加。" },
		},
		{
			name: { ja: "スピードウイング" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569197,
				tcgplayer: 602832,
			},
		},
	],
	rarity: "None",
	dexId: [381],
}

export default card
