import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "マユルド" },
	illustrator: "Yukiko Baba",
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
			name: { ja: "どくのいと" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手をどくにする。" },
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
				cardmarket: 678586,
				tcgplayer: 607020,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678586,
				tcgplayer: 607020,
			},
		},
	],
	rarity: "Common",
	dexId: [268],
}

export default card
