import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "オニゴーリ" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },
	level: 46,

	attacks: [
		{
			name: { ja: "ぶちこわす" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場に「スタジアム」があるなら、50ダメージを追加し、その「スタジアム」をトラッシュ。" },
		},
		{
			name: { ja: "ゆきなだれ" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676160,
				tcgplayer: 607680,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676160,
				tcgplayer: 607680,
			},
		},
	],
	rarity: "Rare",
	dexId: [362],
}

export default card
