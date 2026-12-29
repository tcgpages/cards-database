import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "でんきエネルギーを ためすぎて ぱんぱんに ふくらんだ マルマインが かぜに ながされてくることが ある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },
	level: 42,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エネシフト" },
			effect: {
				ja: "ワザによるダメージで、このポケモンの残りHPがなくなったとき、1回使える。このポケモンがきぜつしても、このカード1枚だけはトラッシュせず、エネルギーとして、自分のポケモンにつける。ポケモンについているかぎり、このカードは、特殊エネルギーとしてあつかわれ、すべてのタイプのエネルギー1個ぶんとしてはたらく。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "イオンブラスト" },
			damage: "40+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "のぞむなら、60ダメージを追加してよい。その場合、自分にも100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698815,
				tcgplayer: 605910,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698815,
				tcgplayer: 605910,
			},
		},
	],
	rarity: "Rare",
	dexId: [101],
}

export default card
