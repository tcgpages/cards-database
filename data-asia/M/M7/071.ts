import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カクレオン" },
	illustrator: "TOMATO MARKET",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "体の 色を 変えて 景色に 溶けこみ 獲物に 忍び寄る。 お腹の 模様は 消せないのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "シンクロボディ" },
			effect: {
				ja: "このポケモンは、場にいるかぎりもとのタイプに加え、自分のベンチポケモン全員と同じタイプも持つ。（2種類以上のタイプのポケモンがいるなら、それぞれのタイプも持つ。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735236 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [352],
}

export default card
