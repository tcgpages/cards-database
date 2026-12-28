import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Fairy"],

	description: { ja: "指先から 出す 波動が 空気を 固めて 壁を 作る。 激しい 攻撃も 跳ね返す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "モミモミ" },
			cost: ["Fairy", "Colorless"],
			effect: { ja: "自分のベンチポケモンを1匹選び、HPを「60」回復する。" },
		},
		{
			name: { ja: "はたきこみ" },
			damage: "40+",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564414,
				tcgplayer: 606017,
			},
		},
	],
	rarity: "None",
	dexId: [122],
}

export default card
