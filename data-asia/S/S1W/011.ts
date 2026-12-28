import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "マルヤクデ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "発熱時の 体温は およそ ８００度。 体を 鞭のように しならせて 跳びかかってくるぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤクデ" },

	attacks: [
		{
			name: { ja: "つらなるほのお" },
			cost: ["Fire"],
			effect: { ja: "このポケモンについている炎エネルギーの数ぶん、相手の山札を上からトラッシュする。" },
		},
		{
			name: { ja: "やきこがす" },
			damage: 110,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568524 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [851],
}

export default card
