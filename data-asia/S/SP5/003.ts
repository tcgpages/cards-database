import { Card } from "../../../interfaces"
import { localized as localSets } from "../SP5"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ゲッコウガV-UNION" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 300,
	types: ["Water"],
	stage: "V-UNION",

	abilities: [
		{
			type: "Ability",
			name: { ja: "しのびのからだ" },
			effect: { ja: "このポケモンは、相手が手札からグッズを出して使ったとき、その効果を受けない。" },
		},
		{
			type: "Ability",
			name: { ja: "げどくじゅつ" },
			effect: { ja: "このポケモンはどくにならない。" },
		},
		{
			type: "Ability",
			name: { ja: "さぐりあし" },
			effect: { ja: "自分の番に1回使える。相手の手札を見る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ユニオンゲイン" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから水エネルギーを2枚まで選び、このポケモンにつける。" },
		},
		{
			name: { ja: "アクアエッジ" },
			damage: 130,
			cost: ["Water"],
		},
		{
			name: { ja: "たつまきしゅりけん" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員に、それぞれ100ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "たきしばり" },
			damage: 180,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 574449,
				tcgplayer: 594218,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [658],
}

export default card
