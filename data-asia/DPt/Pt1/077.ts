import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "うたう" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "はしゃぐ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678677,
				tcgplayer: 607042,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678677,
				tcgplayer: 607042,
			},
		},
	],
	rarity: "Common",
	dexId: [333],
}

export default card
