import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "カジリガメ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "首が 伸び縮みする。 離れた ところから 首を 一気に 伸ばし 鋭い キバで 敵を しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カムカメ" },

	attacks: [
		{
			name: { ja: "まんりきバイト" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるためのエネルギーの数×30ダメージ追加。" },
		},
		{
			name: { ja: "くらいつく" },
			damage: 130,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481824,
				tcgplayer: 594933,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [834],
}

export default card
