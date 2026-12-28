import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "うごきは のろいが しっぽを つかう つりが とくい。どんかんなので しっぽを かまれても いたくない。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復し、自分のダメージカウンターを3個とる。その後、自分をねむりにする。" },
		},
		{
			name: { ja: "ずっこけ" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "次の自分の番、自分はワザを使えない。" },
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
				cardmarket: 698672,
				tcgplayer: 606795,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698672,
				tcgplayer: 606795,
			},
		},
	],
	rarity: "Common",
	dexId: [79],
}

export default card
