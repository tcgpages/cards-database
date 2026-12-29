import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ケーシィ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "まいにち 18じかん ねむる。 めざめている ときも すわったまま テレポートで いどうする。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "プレイサーチ" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札のカードを上から5枚見て、どれか1枚を手札に加える。その後、残りのカードをもどし、山札を切る。" },
		},
		{
			name: { ja: "ちょうしんか" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分の山札の「フーディン」を1枚、この「ケーシィ」の上にのせ、進化させる。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699054 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699054,
				tcgplayer: 605779,
			},
		},
	],
	rarity: "Common",
	dexId: [63],
}

export default card
