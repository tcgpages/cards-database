import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アメタマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "すいめんを すべるように あるく。 あたまの さきから あまい においを だして えものを さそう。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "ねむりにさそう" },
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。その後、新しく出てきたポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699005,
				tcgplayer: 605761,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699005,
				tcgplayer: 605761,
			},
		},
	],
	rarity: "Common",
	dexId: [283],
}

export default card
