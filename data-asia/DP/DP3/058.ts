import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ベトベトン" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "からだから もうどくの たいえきが しみでている。その えきに ふれた くさきは あっというまに かれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベトベター" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "どくせいヘドロ" },
			effect: { ja: "それぞれの番の終わりに、草エネルギーがついている相手のバトルポケモンは、どくになる。すでにどくのポケモンには、このボディーははたらかない。" },
		},
	],

	attacks: [
		{
			name: { ja: "パニックようえき" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手をこんらんにする。次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698827,
				tcgplayer: 605942,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698827,
				tcgplayer: 605942,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [89],
}

export default card
