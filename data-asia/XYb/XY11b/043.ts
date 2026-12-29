import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "サザンドラBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Dragon"],
	stage: "BREAK",
	evolveFrom: { ja: "サザンドラ" },

	attacks: [
		{
			name: { ja: "カラミティブラスト" },
			damage: 150,
			cost: ["Psychic", "Darkness", "Darkness", "Colorless"],
			effect: {
				ja: "このポケモンについているエネルギーを3個トラッシュし、相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ50ダメージ。[ベンチは弱点・抵抗力の計算をしない。]",
			},
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562602,
				tcgplayer: 603287,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562602 },
		},
	],
	rarity: "Double rare",
	dexId: [635],
}

export default card
