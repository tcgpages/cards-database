import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "シンボラーex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "メガプロテクター" },
			effect: { ja: "このポケモンは、相手の「メガシンカex」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワーサイクロン" },
			damage: 140,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735480 },
		},
	],
	regulationMark: "J",
	rarity: "Ultra Rare",
	dexId: [561],
}

export default card
