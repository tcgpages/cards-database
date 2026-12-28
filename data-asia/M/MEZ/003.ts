import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "人々を 深い 眠りに 誘い 夢を 見せる 能力を 持つ。 新月の 夜に 活動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かげをまとう" },
			cost: ["Darkness"],
			effect: { ja: "自分の山札から「基本悪エネルギー」を2枚まで選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ダークカッター" },
			damage: 110,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709130 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [491],
}

export default card
