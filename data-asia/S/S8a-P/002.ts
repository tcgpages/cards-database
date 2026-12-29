import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "花からうっとりする香りがただよい、戦う者の気持ちをなだめてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },
	level: "67",

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 60,
			cost: ["Grass", "Grass", "Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594618 },
		},
	],
	rarity: "Classic Collection",
	dexId: [3],

	abilities: [
		{
			type: "Pokemon Power",
			name: { ja: "エナジートランス" },
			effect: { ja: "フシギバナは自分の場にある「草」エネルギーを好きなだけ移動させることができる。「ねむり・マヒ・こんらん」状態の時には使えない。" },
		},
	],
}

export default card
