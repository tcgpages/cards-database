import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "いちげきウーラオス" },
	illustrator: "danciao",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "一撃必殺が 信条。 相手の 懐に 飛びこみ 鍛えられた 拳を 叩きこむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダクマ" },

	attacks: [
		{
			name: { ja: "あんこくきょうだ" },
			damage: "120+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている悪エネルギーを1個選び、トラッシュする。その場合、140ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735214 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [892],
}

export default card
