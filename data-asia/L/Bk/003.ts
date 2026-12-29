import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "ふんしゃした みずの いきおいに まけないように わざと たいじゅうを おもくしているのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "おしながす" },
			effect: { ja: "自分の番に何回でも使える。自分のベンチポケモンについている水エネルギーを1個、バトルポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロランチャー" },
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを2個手札にもどし、相手のポケモン1匹に、100ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669896,
				tcgplayer: 609424,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 609424 },
		},
	],
	rarity: "None",
	dexId: [9],
}

export default card
