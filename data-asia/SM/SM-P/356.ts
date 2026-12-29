import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アバゴーラGX" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 250,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "プロトーガ" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "こうみつどアーマー" },
			effect: { ja: "このポケモンのHPがまんたんの状態なら、このポケモンが相手のポケモンから受けるワザのダメージは「-90」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "だいちをくだく" },
			damage: 160,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ストーンエイジGX" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュにある「なぞの化石」から進化するポケモンを好きなだけ、ベンチに出す。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598433,
				cardmarket: 471414,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [565],
}

export default card
