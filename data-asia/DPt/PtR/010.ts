import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "いつも みみさきを けづくろいして ていれを おこたらない きれいずき。 かろやかに とびはねて はしる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },
	level: 36,

	attacks: [
		{
			name: { ja: "とびげり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
		{
			name: { ja: "げんきいっぱい" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "この番に、自分が「ミミロル」から進化していたなら、自分のダメージカウンターをすべてとる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676426,
				tcgplayer: 607929,
			},
		},
	],
	rarity: "None",
	dexId: [428],
}

export default card
