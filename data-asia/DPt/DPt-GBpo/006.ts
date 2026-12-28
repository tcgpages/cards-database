import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "あてもなく うかぶ ようすから まよえる たましいの みちしるべ と つたえる むかしばなしも ある。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
		{
			name: { ja: "もってくる" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678434,
				tcgplayer: 608983,
			},
		},
	],
	rarity: "None",
	dexId: [425],
}

export default card
