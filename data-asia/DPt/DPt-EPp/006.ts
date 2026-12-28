import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "ノズパス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "ピンチになると じりょくを つよめ まわりにある てつの かたまりを ひきよせて みをまもることも ある。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ひっぱる" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678477,
				tcgplayer: 609060,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678477,
				tcgplayer: 609060,
			},
		},
	],
	rarity: "None",
	dexId: [299],
}

export default card
