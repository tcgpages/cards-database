import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ロストリンク" },
			effect: { ja: "このポケモンは、おたがいのロストゾーンのポケモンに書いてあるワザをすべて使える。［ワザに必要なエネルギーがついていないなら、使えない。］" },
		},
	],

	attacks: [
		{
			name: { ja: "よみおくり" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札のポケモンを1枚、ロストゾーンにおく。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668952,
				tcgplayer: 608637,
			},
		},
	],
	rarity: "Rare PRIME",
	dexId: [151],
	suffix: "Prime",
}

export default card
