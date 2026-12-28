import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "両手の 毒の 成分は それぞれ 違う 種類だが どっちを 刺されても 死にかける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ル・パフューム" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "しめあげる" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568977 },
		},
	],
	rarity: "None",
	dexId: [407],
}

export default card
