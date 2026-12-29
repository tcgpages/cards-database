import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ガーメイル" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "夜中 活発に 飛び回り 眠っている ミツハニーの 巣から ミツを 奪って 逃げる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ミノおもい" },
			effect: { ja: "自分の「ミノマダム」にのっているダメカンを1個選び、自分の別のポケモンにのせ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562946,
				tcgplayer: 602888,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562946 },
		},
	],
	rarity: "Uncommon",
	dexId: [414],
}

export default card
