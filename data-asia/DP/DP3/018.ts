import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム くさきのミノ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "ミノムッチから しんかしたとき ミノが からだの いちぶに なった。 いっしょう ミノを ぬぐことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ くさきのミノ" },
	level: 36,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "くさきのミノ" },
			effect: { ja: "このポケモンに草エネルギーが2個以上ついているなら、このポケモンの最大HPは「40」大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "リーフハリケーン" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手の残りHPが、自分の残りHPより少ないなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698786,
				tcgplayer: 605999,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698786,
				tcgplayer: 605999,
			},
		},
	],
	rarity: "Rare",
	dexId: [413],
}

export default card
