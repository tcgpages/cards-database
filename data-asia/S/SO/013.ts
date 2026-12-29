import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "エレザード" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "襟巻を 広げて 太陽光を 浴びると 大都会で 使われる 電気を １匹で 発電する。" },
	stage: "Stage1",
	evolveFrom: { ja: "エリキテル" },

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "エレキバレット" },
			damage: 60,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681840,
				tcgplayer: 594013,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [695],
}

export default card
