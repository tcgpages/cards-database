import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カラナクシ ひがしのうみ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "せいそくちにより ちがった かたちや いろを している。シンオウちほうでは 2しゅるいが かくにんされている。" },
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "カラさがし" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「カラナクシ」を2枚まで選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "うちみず" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698811,
				tcgplayer: 605971,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698811,
				tcgplayer: 605971,
			},
		},
	],
	rarity: "Common",
	dexId: [422],
}

export default card
