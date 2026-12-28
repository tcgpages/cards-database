import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ナットレイ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "トゲで 岩盤に キズを つけると 触手の 先端を あてて 栄養を 吸収する。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッシード" },

	attacks: [
		{
			name: { ja: "トリプルスマッシュ" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "エナジースラップ" },
			damage: 100,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーをすべて、ベンチポケモン1匹につけ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568556 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [598],
}

export default card
