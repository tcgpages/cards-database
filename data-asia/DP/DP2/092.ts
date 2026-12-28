import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "あまい ミツを てのひらに しみこませて いつも なめている。 ヒメグマによって あじが ちがう。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復し、自分のダメージカウンターを2個とる。その後、自分をねむりにする。" },
		},
		{
			name: { ja: "あまいてのひら" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手のダメージカウンターを1個とる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699086 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699086,
				tcgplayer: 605797,
			},
		},
	],
	rarity: "Common",
	dexId: [216],
}

export default card
