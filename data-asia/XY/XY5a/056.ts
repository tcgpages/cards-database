import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "マッスグマ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "時速１００キロで 獲物に 襲いかかるが 真っ直ぐにしか 走れないので 失敗も 多い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ジグザグマ" },

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "とびだしアタック" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563890,
				tcgplayer: 603674,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563890 },
		},
	],
	rarity: "Common",
	dexId: [264],
}

export default card
