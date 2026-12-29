import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ザマゼンタ" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "いかなる 攻撃も 弾き返す 姿は 格闘王の盾 と 呼ばれ 恐れ 崇められた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きんぞくぶそう" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "アメイジングシールド" },
			damage: 180,
			cost: ["Lightning", "Fighting", "Metal"],
			effect: { ja: "次の相手の番、このポケモンは「ポケモンVMAX」からワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571991 },
		},
	],
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [889],
}

export default card
