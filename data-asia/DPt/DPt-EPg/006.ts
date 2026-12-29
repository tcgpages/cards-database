import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ムウマ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "まよなか ひとを おどろかせては こわがるこころを あつめて じぶんの エネルギーに している ポケモン。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "とりもどす" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュの「トレーナー」を1枚、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678503,
				tcgplayer: 609046,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678503,
				tcgplayer: 609046,
			},
		},
	],
	rarity: "None",
	dexId: [200],
}

export default card
