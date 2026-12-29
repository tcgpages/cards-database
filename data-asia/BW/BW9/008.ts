import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アギルダー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "体が 乾燥すると 弱るので 粘膜で 覆って 守りつつ 毒液を 飛ばして 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョボマキ" },

	attacks: [
		{
			name: { ja: "いんねんリベンジ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分の場にいる「シュバルゴ」がきぜつしていたなら、相手のバトルポケモンについているエネルギーをすべて相手の手札にもどす。" },
		},
		{
			name: { ja: "シグナルビーム" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567520,
				tcgplayer: 602703,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567520,
				tcgplayer: 602703,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [617],
}

export default card
