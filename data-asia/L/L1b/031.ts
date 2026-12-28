import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "ちいさくても おとなを ビリビリ させるほどの でんげきを はなてる。 ただし じぶんも おどろいてしまう。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "てんしのねがお" },
			effect: { ja: "このポケモンは、ねむりならワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "みんなであそぼ" },
			cost: [],
			effect: {
				ja: "おたがいのプレイヤーは、のぞむなら、山札のポケモンを好きなだけ選び、ベンチに出してよい。山札を見たプレイヤーは、山札を切る。このポケモンをねむりにする。［ベンチに出すのは自分から。］",
			},
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670024,
				tcgplayer: 608266,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670024,
				tcgplayer: 608337,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [172],
}

export default card
