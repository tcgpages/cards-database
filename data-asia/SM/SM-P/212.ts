import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "メレシー" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "さほど 珍しいわけではないが キラキラと 輝く 宝石の 身体が 女性に 人気だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダイヤモンドゲート" },
			cost: ["Fighting"],
			effect: { ja: "自分の山札にあるサポートとスタジアムを1枚ずつ、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ガードプレス" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598289,
				cardmarket: 469604,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [703],
}

export default card
