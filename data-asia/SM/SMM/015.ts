import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "マニューラGX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 200,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "シャドーコネクション" },
			effect: { ja: "自分の番に何回でも使える。自分の場のポケモンについている基本悪エネルギーを1個、自分の別のポケモンにつけ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 130,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
		{
			name: { ja: "よるのごうれいGX" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にあるたねポケモンを好きなだけ、ベンチに出す。そして山札を切る。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564678,
				tcgplayer: 596346,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [461],
}

export default card
