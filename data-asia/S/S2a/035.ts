import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "マシェード" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "点滅する 胞子の 光りで 獲物を おびき寄せて 眠らせる。 指先から 生気を 吸い取る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ネマシュ" },

	attacks: [
		{
			name: { ja: "またたくひかり" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けたポケモンは、ワザが使えない。" },
		},
		{
			name: { ja: "フォレストフィアー" },
			damage: "60+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "場に「ルミナスメイズの森」が出ているなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570308 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [756],
}

export default card
