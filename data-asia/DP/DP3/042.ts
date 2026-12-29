import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カラナクシ にしのうみ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "せいそくちにより ちがった かたちや いろを している。シンオウちほうでは 2しゅるいが かくにんされている。" },
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "どろかけ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "じこさいせい" },
			cost: ["Water"],
			effect: { ja: "自分の水エネルギーを1個トラッシュし、自分のダメージカウンターをすべてとる。" },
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
				cardmarket: 698810,
				tcgplayer: 605970,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698810,
				tcgplayer: 605970,
			},
		},
	],
	rarity: "Common",
	dexId: [422],
}

export default card
