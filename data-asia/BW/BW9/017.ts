import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "オニゴーリ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "空気中の 水分を 一瞬で 凍らせることで 獲物が 逃げられないように する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },

	attacks: [
		{
			name: { ja: "こなゆき" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "エネリフレクト" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567529,
				tcgplayer: 602731,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567529,
				tcgplayer: 602731,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [362],
}

export default card
