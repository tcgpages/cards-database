import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	level: 59,

	attacks: [
		{
			name: { ja: "ひるがえす" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "はくうのいちげき" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージで相手をきぜつさせたなら、相手と相手についているすべてのカードはトラッシュにおかず、相手のロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690607,
				tcgplayer: 608158,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690607,
				tcgplayer: 608158,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [487],
}

export default card
