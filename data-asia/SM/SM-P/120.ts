import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "タイプ：ヌル" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "重い 制御マスクを つけており 本来の 能力を だせない。 特別な 力を 秘めている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アーマープレス" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "スラッシュクロー" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598197,
				cardmarket: 468999,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [772],
}

export default card
