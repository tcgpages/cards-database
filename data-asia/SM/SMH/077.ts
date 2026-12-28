import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ダグトリオ" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "大地の 女神たちの 化身と 考えられ アローラ地方では とても 大切に されている。" },
	stage: "Stage1",
	evolveFrom: { ja: "アローラ ディグダ" },

	attacks: [
		{
			name: { ja: "ゴールドラッシュ" },
			damage: "30×",
			cost: [],
			effect: { ja: "自分の手札にある鋼エネルギーを好きなだけトラッシュし、その枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564955,
				tcgplayer: 599293,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [51],
}

export default card
