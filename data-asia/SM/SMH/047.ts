import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ゴチルゼル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],

	description: { ja: "強力な サイコパワーの 影響で ゴチルゼルの 周囲の 空間が ねじれ 何万光年も 遠くの 星空が 映る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴチミル" },

	attacks: [
		{
			name: { ja: "トラクタービーム" },
			cost: ["Psychic"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンに30ダメージ。" },
		},
		{
			name: { ja: "リンクブラスト" },
			damage: "50+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンについているエネルギーの数が同じなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564925,
				tcgplayer: 599263,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [576],
}

export default card
