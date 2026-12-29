import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復し、自分のダメージカウンターを4個とる。その後、自分をねむりにする。" },
		},
		{
			name: { ja: "にどげり" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698416,
				tcgplayer: 606954,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698416,
				tcgplayer: 606954,
			},
		},
	],
	rarity: "Common",
	dexId: [427],
}

export default card
