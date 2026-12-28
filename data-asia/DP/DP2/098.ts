import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "フカマル" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "どうくつの ちいさな よこあなを ねぐらにする。えものが ちかづくと すばやく とびだして つかまえる。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699092,
				tcgplayer: 605769,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699092,
				tcgplayer: 605769,
			},
		},
	],
	rarity: "Common",
	dexId: [443],
}

export default card
