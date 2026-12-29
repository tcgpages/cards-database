import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "トゲデマル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "背中の 長い 毛は 導雷針。 落雷を 引き寄せ 雷を 浴びると 電気袋に 溜め込む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まるくなる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "ほうでん" },
			damage: "30×",
			cost: ["Lightning"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュし、その枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598079,
				cardmarket: 468364,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [777],
}

export default card
