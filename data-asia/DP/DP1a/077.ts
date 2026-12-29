import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "マニューラ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "さむい ちいきで くらす ポケモン。4、5ひきの グループは みごとな れんけいで えものを おいつめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },
	level: 37,

	attacks: [
		{
			name: { ja: "わるだくみ" },
			cost: ["Darkness"],
			effect: { ja: "自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "あくのはどう" },
			damage: "10×",
			cost: ["Darkness", "Darkness", "Darkness"],
			effect: { ja: "自分の場の悪エネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [461],
}

export default card
