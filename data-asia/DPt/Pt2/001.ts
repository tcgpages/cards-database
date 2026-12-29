import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "すくいのいと" },
			cost: [],
			effect: { ja: "自分のトラッシュの「ポケモン」を5枚まで選び、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。" },
		},
		{
			name: { ja: "ちくりとさす" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678081,
				tcgplayer: 607167,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678081,
				tcgplayer: 607167,
			},
		},
	],
	rarity: "Common",
	dexId: [13],
}

export default card
