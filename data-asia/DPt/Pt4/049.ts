import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "カブト" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "こうらの化石" },
	level: 33,

	attacks: [
		{
			name: { ja: "しんかそくせい" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「進化カード」を2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "スピードアタック" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676182,
				tcgplayer: 607689,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676182 },
		},
	],
	rarity: "Common",
	dexId: [140],
}

export default card
