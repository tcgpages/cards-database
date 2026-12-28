import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "コロトック" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "コロボーシ" },
	level: 46,

	attacks: [
		{
			name: { ja: "ふくしゅうのメロディ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュの「コロボーシ」「コロトック」の数×20ダメージ。" },
		},
		{
			name: { ja: "むしのさざめき" },
			damage: "50+",
			cost: ["Grass", "Grass"],
			effect: { ja: "相手がねむりなら、30ダメージを追加。その後、相手のねむりを回復させる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678594,
				tcgplayer: 607073,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678594,
				tcgplayer: 607073,
			},
		},
	],
	rarity: "Rare",
	dexId: [402],
}

export default card
