import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガGX" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 230,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "しんしゅつきぼつ" },
			effect: { ja: "自分の番に、自分の手札がこのカード1枚だけなら、1回使える。このカードをベンチに出す。その後、自分の山札を3枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "かすみぎり" },
			damage: 130,
			cost: ["Water", "Colorless"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果を計算しない。" },
		},
		{
			name: { ja: "ダークミストGX" },
			cost: ["Water"],
			effect: { ja: "相手のベンチポケモン1匹と、そのポケモンについているすべてのカードを、相手の手札にもどす。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596452 },
		},
	],
	regulationMark: "C",
	rarity: "Double rare",
	dexId: [658],
}

export default card
