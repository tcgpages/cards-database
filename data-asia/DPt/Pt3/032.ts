import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヒンバス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],
	stage: "Basic",
	level: 5,

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 20,
			cost: [],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "カウントドロー" },
			cost: ["Water"],
			effect: { ja: "相手の場の「進化していないポケモン」の数ぶん、自分の山札からカードを引く。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677571,
				tcgplayer: 607398,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677571 },
		},
	],
	rarity: "Common",
	dexId: [349],
}

export default card
