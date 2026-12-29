import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "人の 言葉を 理解する 高い 知能を 持つ。 海の 上を 人を 乗せて 進むのが 好き。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おつかい" },
			cost: ["Water"],
			effect: { ja: "自分の山札からトレーナーズを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "みずしぶき" },
			damage: "80+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563242,
				tcgplayer: 605374,
			},
		},
	],
	rarity: "None",
	dexId: [131],
}

export default card
