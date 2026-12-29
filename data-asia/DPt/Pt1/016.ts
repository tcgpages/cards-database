import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "やきなおし" },
			cost: [],
			effect: { ja: "自分の手札のエネルギーを2枚まで選び、トラッシュ。その後、トラッシュした枚数×2枚ぶんのカードを、自分の山札から引く。" },
		},
		{
			name: { ja: "あやしいひかり" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678598,
				tcgplayer: 607044,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678598,
				tcgplayer: 607044,
			},
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
