import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "オーロット" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "ほかの 木々を 自在に 操る。 森を 荒らす 人間は 死ぬまで 森から 出られないようにするのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ボクレー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "もりののろい" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札からグッズを出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ウッドスラム" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564519,
				tcgplayer: 603107,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564519,
				tcgplayer: 603107,
			},
		},
	],
	rarity: "Rare",
	dexId: [709],
}

export default card
