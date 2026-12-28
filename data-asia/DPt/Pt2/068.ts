import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "しんかのきざし" },
			cost: [],
			effect: { ja: "自分の山札から、「イーブイ」から進化する「進化カード」を2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "とびはねる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678148,
				tcgplayer: 607146,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678148 },
		},
	],
	rarity: "Common",
	dexId: [133],
}

export default card
