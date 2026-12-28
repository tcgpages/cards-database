import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウGX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ボルテッカー" },
			damage: 150,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
		{
			name: { ja: "ブレイクテールGX" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンをマヒにする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598469,
				cardmarket: 471599,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [25],
}

export default card
