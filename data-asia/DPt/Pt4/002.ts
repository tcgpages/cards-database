import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "すいとる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
		{
			name: { ja: "ねむりごな" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676135,
				tcgplayer: 607724,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676135,
				tcgplayer: 607724,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
