import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ホエルオー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ホエルコ" },
	level: 41,

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復し、自分のダメージカウンターを4個とる。その後、自分をねむりにする。" },
		},
		{
			name: { ja: "おおなみ" },
			damage: 100,
			cost: ["Water", "Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分は「おおなみ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677570,
				tcgplayer: 607432,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677570 },
		},
	],
	rarity: "Rare",
	dexId: [321],
}

export default card
