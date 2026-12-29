import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "カラサリス" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ケムッソ" },
	level: 10,

	attacks: [
		{
			name: { ja: "かくせい" },
			cost: [],
			effect: { ja: "自分の山札から、自分から進化する「進化カード」を1枚選び、自分の上にのせ、進化させる。その後、山札を切る。" },
		},
		{
			name: { ja: "ベタつくいと" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678584,
				tcgplayer: 607038,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678584,
				tcgplayer: 607038,
			},
		},
	],
	rarity: "Common",
	dexId: [266],
}

export default card
